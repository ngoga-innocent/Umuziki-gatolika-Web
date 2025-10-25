import { Container, Row, Col, Button } from "react-bootstrap";
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";
import { useTranslation } from "react-i18next";

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer
      className="bg-dark text-light pt-5 pb-3 position-fixed-bottom"
      style={{ borderTop: "5px solid var(--primary-color)" }}
    >
      <Container>
        <Row className="mb-4">
          {/* Logo & Description */}
          <Col xs={12} lg={4} className="mb-4 mb-lg-0">
            <h3 className="fw-bold text-warning">{t("footer.title")}</h3>
            <p className="text-secondary">{t("footer.description")}</p>

            <div className="d-flex gap-3 mt-3">
              <a href="#" className="text-light fs-5">
                <FaFacebookF />
              </a>
              <a href="#" className="text-light fs-5">
                <FaInstagram />
              </a>
              <a href="#" className="text-light fs-5">
                <FaTwitter />
              </a>
              <a href="#" className="text-light fs-5">
                <FaYoutube />
              </a>
            </div>
          </Col>

          {/* Quick Links */}
          <Col xs={12} sm={6} lg={2} className="mb-4 mb-sm-0">
            <h5 className="fw-bold mb-3">{t("footer.quickLinks")}</h5>
            <ul className="list-unstyled">
              <li>
                <a href="/" className="text-secondary text-decoration-none">
                  {t("footer.home")}
                </a>
              </li>
              <li>
                <a
                  href="/upload"
                  className="text-secondary text-decoration-none"
                >
                  {t("footer.upload")}
                </a>
              </li>
              <li>
                <a
                  href="/events"
                  className="text-secondary text-decoration-none"
                >
                  {t("footer.events")}
                </a>
              </li>
              <li>
                <a
                  href="/community"
                  className="text-secondary text-decoration-none"
                >
                  {t("footer.community")}
                </a>
              </li>
            </ul>
          </Col>

          {/* Explore */}
          <Col xs={12} sm={6} lg={3} className="mb-4 mb-sm-0">
            <h5 className="fw-bold mb-3">{t("footer.explore")}</h5>
            <ul className="list-unstyled">
              <li>
                <a
                  href="/events"
                  className="text-secondary text-decoration-none"
                >
                  {t("footer.trending")}
                </a>
              </li>
              <li>
                <a
                  href="/events"
                  className="text-secondary text-decoration-none"
                >
                  {t("footer.massEvents")}
                </a>
              </li>
              <li>
                <a
                  href="/community"
                  className="text-secondary text-decoration-none"
                >
                  {t("footer.musiciansCommunity")}
                </a>
              </li>
              <li>
                <a
                  href="/events"
                  className="text-secondary text-decoration-none"
                >
                  {t("footer.news")}
                </a>
              </li>
            </ul>
          </Col>

          {/* Newsletter / App Download */}
          <Col xs={12} lg={3}>
            <h5 className="fw-bold mb-3">{t("footer.stayUpdated")}</h5>
            <p className="text-secondary mb-2">{t("footer.newsletter")}</p>

            <div className="d-flex gap-2">
              <Button
                href="/umuzikiGatolika.apk"
                className="btn-global btn-outline-global btn-global-sm"
              >
                {t("footer.android")}
              </Button>
              <Button href="https://apps.apple.com/rw/app/umuziki-gatolika/id6744272158" target="_blank" className="btn-global btn-outline-global btn-global-sm">
                {t("footer.ios")}
              </Button>
            </div>
          </Col>
        </Row>

        {/* Bottom Footer */}
        <Row>
          <Col className="text-center text-secondary small">
            &copy; {new Date().getFullYear()} {t("footer.title")}.{" "}
            {t("footer.rights")}
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
