import { Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import TypingEffect from "../components/TypingEffect";
import Seo from "../components/Seo";
import { localePath } from "../data/locale";
import { seoFor } from "../data/routes";
import { useLocale, useMessages } from "../hooks/useLocale";
import LazyImage from "../components/LazyImage";
import avatarImg from "../assets/images/avatar.webp";

const Home = () => {
  const locale = useLocale();
  const { home } = useMessages();

  return (
    <div className="home-section">
      <Seo {...seoFor("/", locale)} />
      <Row className="align-items-center gy-4 gx-lg-5">
        <Col lg={6} className="order-2 order-lg-1 text-center text-lg-start">
          <h1 className="fw-bold mb-3">
            {home.greeting.plain}
            <span className="text-lavender">{home.greeting.accent}</span>
          </h1>
          <h2 className="h4 text-lavender-dark mb-4">
            <span className="visually-hidden">{home.titlesLabel}</span>
            <TypingEffect sequence={home.titles} />
          </h2>
          <p className="mb-4 home-paragraph">
            {home.intro.before}
            <span className="text-lavender">{home.intro.accent}</span>
            {home.intro.after}
          </p>
          <Link to={localePath(locale, "/portfolio")} className="btn btn-lavender">
            {home.viewPortfolio}
          </Link>
        </Col>

        <Col lg={6} className="order-1 order-lg-2">
          <div className="home-image-wrapper">
            <LazyImage
              src={avatarImg}
              alt={home.photoAlt}
              width={640}
              height={512}
              eager
              className="img-fluid"
            />
          </div>
        </Col>
      </Row>
    </div>
  );
};

export default Home;
