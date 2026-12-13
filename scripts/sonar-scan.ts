import { randomBytes } from "node:crypto";
import { setTimeout as sleep } from "node:timers/promises";
import { scan } from "@sonar/scan";
import { isDirectRun } from "./project.ts";

const SERVER_URL = "http://127.0.0.1:9000";
const PROJECT_KEY = "portfolio";
const INITIAL_LOGIN = "admin";
const POLL_MS = 2000;
const START_TIMEOUT_MS = 5 * 60 * 1000;
const REPORT_TIMEOUT_MS = 5 * 60 * 1000;
const PAGE_SIZE = 500;
const METRICS = "ncloc,coverage,duplicated_lines_density,cognitive_complexity";

type Finding = {
  rule?: string;
  ruleKey?: string;
  component: string;
  line?: number;
  message: string;
};
type Measure = { metric: string; value: string };

export type SonarApi = <T>(path: string, body?: Record<string, string>) => Promise<T>;

export const createApi =
  (password: string): SonarApi =>
  async (path, body) => {
    const response = await fetch(`${SERVER_URL}/api/${path}`, {
      method: body ? "POST" : "GET",
      headers: {
        Authorization: `Basic ${Buffer.from(`${INITIAL_LOGIN}:${password}`).toString("base64")}`,
      },
      body: body && new URLSearchParams(body),
    });
    if (!response.ok) throw new Error(`SonarQube ${path} 回應 ${response.status}`);
    const text = await response.text();
    return text ? JSON.parse(text) : undefined;
  };

async function waitUntil(
  check: () => Promise<boolean>,
  timeoutMs: number,
  failure: string
): Promise<void> {
  const deadline = Date.now() + timeoutMs;
  while (!(await check())) {
    if (Date.now() > deadline) throw new Error(failure);
    await sleep(POLL_MS);
  }
}

const isServerUp = async (): Promise<boolean> => {
  try {
    const response = await fetch(`${SERVER_URL}/api/system/status`);
    return ((await response.json()) as { status: string }).status === "UP";
  } catch {
    return false;
  }
};

async function signIn(): Promise<SonarApi> {
  const password = `Aa1!${randomBytes(16).toString("hex")}`;
  await createApi(INITIAL_LOGIN)("users/change_password", {
    login: INITIAL_LOGIN,
    previousPassword: INITIAL_LOGIN,
    password,
  });
  return createApi(password);
}

export async function isReportReady(api: SonarApi): Promise<boolean> {
  const { queue, current } = await api<{ queue: unknown[]; current?: { status: string } }>(
    `ce/component?component=${PROJECT_KEY}`
  );
  if (queue.length > 0 || !current) return false;
  if (current.status !== "SUCCESS") throw new Error(`SonarQube 分析失敗：${current.status}`);
  return true;
}

const describe = ({ rule, ruleKey, component, line, message }: Finding): string => {
  const file = component.slice(component.indexOf(":") + 1);
  return `${file}${line ? `:${line}` : ""} ${message}（${rule ?? ruleKey}）`;
};

export async function findProblems(api: SonarApi): Promise<string[]> {
  const { issues, paging } = await api<{ issues: Finding[]; paging: { total: number } }>(
    `issues/search?components=${PROJECT_KEY}&resolved=false&ps=${PAGE_SIZE}`
  );
  const { hotspots } = await api<{ hotspots: Finding[] }>(
    `hotspots/search?project=${PROJECT_KEY}&status=TO_REVIEW&ps=${PAGE_SIZE}`
  );
  const problems = [...issues, ...hotspots].map(describe);
  const hidden = paging.total - issues.length;
  return hidden > 0 ? [...problems, `另有 ${hidden} 個問題未列出`] : problems;
}

if (isDirectRun(import.meta.url)) {
  await waitUntil(isServerUp, START_TIMEOUT_MS, "SonarQube 沒有在時限內啟動");
  const api = await signIn();
  const { token } = await api<{ token: string }>("user_tokens/generate", {
    name: "scan",
    type: "GLOBAL_ANALYSIS_TOKEN",
  });
  await scan({ serverUrl: SERVER_URL, token });
  await waitUntil(() => isReportReady(api), REPORT_TIMEOUT_MS, "SonarQube 沒有在時限內完成分析");

  const { component } = await api<{ component: { measures: Measure[] } }>(
    `measures/component?component=${PROJECT_KEY}&metricKeys=${METRICS}`
  );
  for (const { metric, value } of component.measures) console.log(`${metric}: ${value}`);

  const problems = await findProblems(api);
  if (problems.length > 0) {
    console.error(`✗ SonarQube 找到 ${problems.length} 個問題\n${problems.join("\n")}`);
    process.exitCode = 1;
  } else {
    console.log("✓ SonarQube 沒有找到問題");
  }
}
