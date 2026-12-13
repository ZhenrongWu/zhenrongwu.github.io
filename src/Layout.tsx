import { Outlet } from "react-router-dom";
import { Container } from "react-bootstrap";
import ScrollReset from "./components/ScrollReset";
import ScrollToTop from "./components/ScrollToTop";
import Navigation from "./components/Navigation";
import Footer from "./components/Footer";

const Layout = () => {
  return (
    <div className="layout-wrapper">
      <ScrollReset />
      <header className="fixed-top">
        <Navigation />
      </header>

      <main className="main-content">
        <Container fluid className="site-container">
          <Outlet />
        </Container>
      </main>

      <ScrollToTop />
      <Footer />
    </div>
  );
};

export default Layout;
