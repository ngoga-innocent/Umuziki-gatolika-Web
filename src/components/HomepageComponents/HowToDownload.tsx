import { Container, Row, Col, Button } from "react-bootstrap";
import { useTranslation } from "react-i18next";
import DownloadImg from "../../assets/iphone.png"; // placeholder image

const HowToDownloadSection = () => {
  const { t } = useTranslation();

  return (
    <section className="py-5 how-to-download-section">
      <Container>
        <Row className="align-items-center">
          <Col xs={12} lg={6} className="mb-4 mb-lg-0 text-center">
            <img
              src={DownloadImg}
              alt={t("downloadAlt")}
              className="img-fluid rounded img-responsive-shadow"
            />
          </Col>

          <Col xs={12} lg={6}>
            <h2 className="fw-bold text-primary mb-3">{t("downloadTitle")}</h2>
            <p className="text-secondary mb-4">{t("downloadDesc")}</p>
            <div className="d-flex gap-2 flex-wrap">
              <Button href="https://apps.apple.com/rw/app/umuziki-gatolika/id6744272158" target="_blank" className="btn-global btn-outline-global btn-global-md">
                {t("appStore")}
              </Button>
              <Button href="/umuzikiGatolika.apk" className="btn-global btn-outline-global btn-global-md">
                {t("playStore")}
              </Button>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default HowToDownloadSection;
