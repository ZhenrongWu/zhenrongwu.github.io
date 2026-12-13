import type { ReactNode } from "react";
import { Row, Col } from "react-bootstrap";
import { AiOutlineDownload } from "react-icons/ai";
import PageTitle from "../components/PageTitle";
import Seo from "../components/Seo";
import { resumes } from "../data/resumes";
import { seoFor } from "../data/routes";
import { useLocale, useMessages } from "../hooks/useLocale";

const ResumeSection = ({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) => (
  <section className="resume-section" aria-labelledby={id}>
    <h2 id={id} className="resume-title">
      {title}
    </h2>
    {children}
  </section>
);

const TimelineItem = ({ date, children }: { date: string; children: ReactNode }) => (
  <div className="timeline-item">
    <div className="timeline-dot"></div>
    <div className="timeline-date">{date}</div>
    <div className="timeline-content hover-card">{children}</div>
  </div>
);

const Resume = () => {
  const locale = useLocale();
  const { resume } = useMessages();
  const { personalInfo, workExperience, education, competitions, achievements } = resumes[locale];

  return (
    <div className="py-5">
      <Seo {...seoFor("/resume", locale)} />
      <div className="text-center mb-5 d-print-none">
        <PageTitle {...resume.title} />
        <p className="lead text-muted mb-4">{resume.lead}</p>
        <a
          href={resume.pdfUrl}
          download={resume.pdfFileName}
          className="btn btn-lavender download-button"
          aria-label={resume.downloadLabel}
        >
          <AiOutlineDownload aria-hidden="true" />
          <span>{resume.download}</span>
        </a>
      </div>
      <article className="resume">
        <header className="resume-header">
          <h2 className="heading-name">{personalInfo.name}</h2>
          <p className="heading-title">{personalInfo.title}</p>
          <ul className="heading-meta">
            <li>
              <a href={`mailto:${personalInfo.email}`} className="contact-link">
                {personalInfo.email}
              </a>
            </li>
            <li>{personalInfo.location}</li>
          </ul>
        </header>

        <Row className="gx-lg-5">
          <Col lg={6}>
            <ResumeSection id="work-experience" title={resume.work}>
              <div className="timeline">
                {workExperience.map((job) => (
                  <TimelineItem key={`${job.period} ${job.company}`} date={job.period}>
                    <h3>{job.position}</h3>
                    <h4>{job.company}</h4>
                    <ul>
                      {job.responsibilities.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </TimelineItem>
                ))}
              </div>
            </ResumeSection>
            <ResumeSection id="education" title={resume.education}>
              {education.map((item) => (
                <div key={item.institution} className="resume-item">
                  <h3>{item.institution}</h3>
                  <h4>{item.degree}</h4>
                  <p className="resume-date">{item.period}</p>
                </div>
              ))}
            </ResumeSection>
          </Col>

          <Col lg={6}>
            <ResumeSection id="competitions" title={resume.competitions}>
              <div className="timeline">
                {competitions.map((item) => (
                  <TimelineItem key={`${item.year} ${item.name}`} date={item.year}>
                    <h3>
                      {item.url ? (
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="competition-link"
                        >
                          {item.name}
                        </a>
                      ) : (
                        item.name
                      )}
                    </h3>
                    <h4>{item.result}</h4>
                    <p>{item.description}</p>
                  </TimelineItem>
                ))}
              </div>
            </ResumeSection>
          </Col>
        </Row>

        <ResumeSection id="achievements" title={resume.achievements}>
          <div className="achievement-grid">
            {achievements.map((item) => (
              <div key={item.title} className="achievement-card hover-card">
                <p className="timeline-date">{item.period}</p>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <ul>
                  {item.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </ResumeSection>
      </article>
    </div>
  );
};

export default Resume;
