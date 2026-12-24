import { Row, Col } from "react-bootstrap";
import { FaQuoteLeft } from "react-icons/fa";
import PageTitle from "../components/PageTitle";
import Seo from "../components/Seo";
import { skills, tools, hobbies, type IconItem } from "../data/about";
import { seoFor } from "../data/routes";
import { useLocale, useMessages } from "../hooks/useLocale";
import { yearsOfExperience } from "../utils/yearsOfExperience";

const SkillSection = ({ title, items }: { title: string; items: IconItem[] }) => (
  <section className="about-section">
    <h2 className="h3 about-section-title">{title}</h2>
    <Row className="g-2 g-sm-3">
      {items.map((item) => (
        <Col xs={4} sm={3} lg={2} key={item.name}>
          <div className="skill-card hover-card" style={{ backgroundColor: `${item.color}10` }}>
            <div className="skill-card-icon" style={{ color: item.color }} aria-hidden="true">
              <item.icon />
            </div>
            <p>{item.name}</p>
          </div>
        </Col>
      ))}
    </Row>
  </section>
);

const About = () => {
  const locale = useLocale();
  const { about } = useMessages();
  const { experience } = about;

  return (
    <div className="py-5">
      <Seo {...seoFor("/about", locale)} />
      <div className="text-center">
        <PageTitle {...about.title} />
      </div>

      <section className="about-intro">
        <h2 className="h4 mb-3">{about.introTitle}</h2>
        <p className="lead mb-3">{about.intro}</p>
        <p className="text-muted mb-0">
          {experience.beforeYears}{" "}
          <span className="badge bg-lavender">{experience.years(yearsOfExperience())}</span>{" "}
          {experience.betweenYears} <span className="badge bg-lavender">{experience.teaching}</span>{" "}
          {experience.afterTeaching}
        </p>
      </section>

      <SkillSection title={about.skills} items={skills} />
      <SkillSection title={about.tools} items={tools} />

      <section className="about-section">
        <h2 className="h3 about-section-title">{about.hobbiesTitle}</h2>
        <Row className="g-2 g-sm-3">
          {hobbies.map(({ id, icon: Icon, color }) => (
            <Col xs={4} key={id}>
              <div className="hobby-card hover-card">
                <div className="hobby-card-icon" style={{ color }} aria-hidden="true">
                  <Icon />
                </div>
                <h3 className="h5 mb-0">{about.hobbies[id]}</h3>
              </div>
            </Col>
          ))}
        </Row>
      </section>

      <div className="about-quote">
        <FaQuoteLeft className="text-lavender fs-1 mb-3" aria-hidden="true" />
        <p className="lead fst-italic mb-2">{about.quote}</p>
        <p className="fst-italic text-muted mb-0">— Zhenrong Wu</p>
      </div>
    </div>
  );
};

export default About;
