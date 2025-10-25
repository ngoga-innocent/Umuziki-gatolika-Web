import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import { useTranslation } from "react-i18next";
import Hero from "../../assets/hero.png";
import { FaMusic, FaHeadphones } from "react-icons/fa";

const HeroSection: React.FC = () => {
  const { t } = useTranslation();

  return (
    <section
      className="hero-section how-to-download-section py-md-5 position-relative overflow-hidden"
      style={{
        transition: "background-color 0.3s ease, color 0.3s ease",
      }}
    >
      <Container>
        <Row className="align-items-center d-flex flex-column-reverse flex-lg-row">
          {/* Text Content */}
          <Col lg={6} className="mb-4 mb-lg-0 text-center text-lg-start">
            <h1 className="display-4 fw-bold mb-3">{t("hero_title")}</h1>
            <p className="lead mb-4">{t("hero_subtitle")}</p>
            <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center justify-content-lg-start">
              <Button href="/umuzikiGatolika.apk" className="btn-light text-white fw-semibold" size="lg">
                {t("download_app")}
              </Button>
              <Button href="/sheets" className="btn-warning text-white fw-semibold" size="lg">
                {t("explore_songs")}
              </Button>
            </div>
          </Col>

          {/* Image */}
          <Col lg={6} className="position-relative">
            <img
              src={Hero}
              alt="Umuziki Gatolika App"
              className="img-fluid rounded img-responsive-shadow"
            />
            {/* Floating icons */}
            <FaMusic
              className="position-absolute"
              style={{
                top: "10%",
                left: "15%",
                fontSize: "2rem",
                color: "#f5c542",
                animation: "float 4s ease-in-out infinite",
              }}
            />
            <FaHeadphones
              className="position-absolute"
              style={{
                bottom: "15%",
                right: "10%",
                fontSize: "2.5rem",
                color: "#f5c542",
                animation: "float 6s ease-in-out infinite",
              }}
            />
          </Col>
        </Row>
      </Container>

      <style>
        {`
          @keyframes float {
            0% { transform: translateY(0px); }
            50% { transform: translateY(-15px); }
            100% { transform: translateY(0px); }
          }
        `}
      </style>
    </section>
  );
};

export default HeroSection;
