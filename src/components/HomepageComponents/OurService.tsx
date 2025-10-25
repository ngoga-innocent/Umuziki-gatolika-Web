import { Container, Row, Col, Card } from "react-bootstrap";
import { useTranslation } from "react-i18next";
import { FaMusic, FaUsers, FaCalendarAlt, FaChartLine } from "react-icons/fa";
import {useNavigate} from "react-router-dom";
const OurServicesSection = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const services = [
    { icon: <FaMusic />, title: t("discover"), description: t("discoverDesc"), link: '/sheets' },
    { icon: <FaUsers />, title: t("join"), description: t("joinDesc"), link: '/community' },
    { icon: <FaCalendarAlt />, title: t("events"), description: t("eventsDesc"), link: '/upload' },
    { icon: <FaChartLine />, title: t("trending"), description: t("trendingDesc"), link: '/upload' },
  ];

  return (
    <section className="py-5 our-services-section">
      <Container>
        <h2 className="fw-bold text-center text-primary mb-5">{t("servicesTitle")}</h2>
        <Row className="g-4">
          {services.map((service, idx) => (
            <Col xs={12} md={6} onClick={() => navigate(service.link)} lg={3} key={idx}>
              <Card className="h-100 border-0 shadow-sm hover-scale">
                <Card.Body className="text-center">
                  <div className="fs-2 text-warning mb-3">{service.icon}</div>
                  <Card.Title className="fw-bold">{service.title}</Card.Title>
                  <Card.Text className="text-secondary">{service.description}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default OurServicesSection;
