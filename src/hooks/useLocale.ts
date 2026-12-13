import { useLocation } from "react-router-dom";
import { localeOfPath, type Locale } from "../data/locale";
import { MESSAGES, type Messages } from "../data/messages";

export const useLocale = (): Locale => localeOfPath(useLocation().pathname);

export const useMessages = (): Messages => MESSAGES[useLocale()];
