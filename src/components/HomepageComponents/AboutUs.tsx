import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import { useTranslation } from "react-i18next";
import AboutImg from "../../assets/nokia.png";

const AboutUsSection: React.FC = () => {
  const { t } = useTranslation();

  return (
    <section
      className="py-5 about-section"
      style={{
        transition: "background-color 0.3s ease, color 0.3s ease",
      }}
    >
      <Container>
        <Row className="align-items-center">
          <Col xs={12} lg={6} className="text-center mb-4 mb-lg-0">
            <img
              src={AboutImg}
              alt={t("about_title")}
              className="img-fluid rounded img-responsive-shadow"
            />
          </Col>

          <Col xs={12} lg={6}>
            <h2 className="fw-bold text-primary mb-3">{t("about_title")}</h2>
            <p className="text-secondary mb-4">{t("about_text")}</p>
            <Button className="btn-global btn-primary-global btn-global-md">
              {t("learn_more")}
            </Button>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default AboutUsSection;
