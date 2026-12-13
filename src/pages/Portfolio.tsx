import { useState, useRef, useEffect, type KeyboardEvent, type MouseEvent } from "react";
import { Row, Col, Card } from "react-bootstrap";
import { motion } from "framer-motion";
import PageTitle from "../components/PageTitle";
import Seo from "../components/Seo";
import { seoFor } from "../data/routes";
import LazyImage from "../components/LazyImage";
import { projectsByLocale } from "../data/localizedProjects";
import type { Project } from "../data/projects";
import { useLocale, useMessages } from "../hooks/useLocale";

const STAGGER_SECONDS = 0.08;
const MAX_STAGGER_SECONDS = 0.4;

const ProjectCard = ({ project, index }: { project: Project; index: number }) => {
  const { portfolio } = useMessages();
  const [isFlipped, setIsFlipped] = useState(false);
  const frontCardRef = useRef<HTMLDivElement>(null);
  const backButtonRef = useRef<HTMLButtonElement>(null);
  const focusedFlipRef = useRef(isFlipped);

  useEffect(() => {
    if (focusedFlipRef.current === isFlipped) return;
    focusedFlipRef.current = isFlipped;
    const target = isFlipped ? backButtonRef.current : frontCardRef.current;
    target?.focus({ preventScroll: true });
  }, [isFlipped]);

  const flipToBack = () => setIsFlipped(true);
  const flipToFront = () => setIsFlipped(false);
  const handleFrontKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      flipToBack();
    }
  };
  const handleBackClick = (event: MouseEvent<HTMLElement>) => {
    const isLink = (event.target as Element).closest("a") !== null;
    const isSelectingText = window.getSelection()?.toString() !== "";
    if (!isLink && !isSelectingText) flipToFront();
  };
  const handleBackKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      flipToFront();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, delay: Math.min(index * STAGGER_SECONDS, MAX_STAGGER_SECONDS) }}
      className="project-card-wrapper"
    >
      <motion.div
        className="project-card-container"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.5, type: "spring", damping: 15 }}
      >
        <div className="project-card-face" aria-hidden={isFlipped} inert={isFlipped || undefined}>
          <div className="project-card-border hover-card">
            <Card
              ref={frontCardRef}
              className="project-card-card"
              role="button"
              tabIndex={0}
              aria-expanded={isFlipped}
              aria-label={portfolio.viewDetailsOf(project.title)}
              onClick={flipToBack}
              onKeyDown={handleFrontKeyDown}
            >
              <LazyImage
                src={project.image.src}
                alt={project.title}
                width={project.image.width}
                height={project.image.height}
                wrapperClassName="project-card-img-container"
              />
              <Card.Body className="project-card-body">
                <Card.Title className="fw-bold mb-1">{project.title}</Card.Title>
                <Card.Text className="text-muted small mb-0">{project.category}</Card.Text>
                <span className="btn btn-sm btn-outline-lavender project-card-button mt-auto">
                  {portfolio.viewDetails}
                </span>
              </Card.Body>
            </Card>
          </div>
        </div>
        <div
          className="project-card-face project-card-face-back"
          aria-hidden={!isFlipped}
          inert={!isFlipped || undefined}
        >
          <div className="project-card-border hover-card">
            <Card
              className="project-card-card project-card-card-back"
              onClick={handleBackClick}
              onKeyDown={handleBackKeyDown}
            >
              <Card.Body className="project-card-body">
                <h2 className="h5 text-lavender fw-bold mb-1">{project.title}</h2>
                <p className="text-muted small mb-0">{project.category}</p>

                <div className="card-back-content">
                  <p className="project-card-description">{project.description}</p>
                  <h3 className="h6 mb-2 fw-bold text-lavender">{portfolio.technologies}</h3>
                  <div className="project-card-tags">
                    {project.tags.map((tag) => (
                      <span key={tag} className="project-card-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <p className="text-muted small mb-2">{portfolio.completedOn(project.date)}</p>
                <div className="d-flex justify-content-center gap-2">
                  {project.url && (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-sm btn-lavender project-card-button"
                    >
                      {portfolio.visit}
                    </a>
                  )}
                  <button
                    ref={backButtonRef}
                    type="button"
                    className="btn btn-sm btn-outline-lavender project-card-button"
                    aria-label={portfolio.backOf(project.title)}
                    onClick={(event) => {
                      event.stopPropagation();
                      flipToFront();
                    }}
                  >
                    {portfolio.back}
                  </button>
                </div>
              </Card.Body>
            </Card>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const Portfolio = () => {
  const locale = useLocale();
  const { portfolio } = useMessages();

  return (
    <div className="py-5">
      <Seo {...seoFor("/portfolio", locale)} />
      <div className="text-center mb-5">
        <PageTitle {...portfolio.title} />
        <p className="lead text-muted mb-0">{portfolio.lead}</p>
      </div>
      <Row className="g-4">
        {projectsByLocale[locale].map((project, index) => (
          <Col lg={4} md={6} key={project.id}>
            <ProjectCard project={project} index={index} />
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default Portfolio;
