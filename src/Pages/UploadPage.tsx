import { useState, useEffect } from "react";
import {
  Container,
  Tabs,
  Tab,
  Card,
  Row,
  Col,
  Image,
  Dropdown,
  Modal,
  Carousel,
  
  Placeholder,
} from "react-bootstrap";
import EventUploadForm from "../components/UploadPageComponents/EventUploadForm";
import TrendingSongForm from "../components/UploadPageComponents/TrendingSongForm";
import MusicSheetForm from "../components/UploadPageComponents/MusicSheetForm";
import { PlayCircle, PlusLg, CalendarEvent } from "react-bootstrap-icons";
import Footer from "../components/HomepageComponents/Footer";
import {
  useGetEventsQuery,
  useGetTrendingSongsQuery,
} from "../services/uploadApi";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";

export default function UploadPage() {
  const [key, setKey] = useState("events");
  const [showModal, setShowModal] = useState(false);
  const [uploadType, setUploadType] = useState("");
  const [youtubeData, setYoutubeData] = useState([]);

  const navigate = useNavigate();
  const { data: events, isLoading: eventLoading } = useGetEventsQuery();
  const { data: trendingSongs, isLoading: trendingLoading } =
    useGetTrendingSongsQuery();

  const handleOpenModal = (type: string) => {
    if (!localStorage.getItem("token")) {
      alert("Please log in to upload content.");
      navigate("/login");
      return;
    }
    setUploadType(type);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setUploadType("");
  };

  /** --- Fetch YouTube Preview --- */
  useEffect(() => {
    if (trendingSongs?.trending?.length) {
      const fetchMeta = async () => {
        const results: any = [];

        for (const item of trendingSongs.trending) {
          const idMatch = item.link.match(
            /(?:v=|youtu\.be\/)([A-Za-z0-9_-]{11})/
          );
          const videoId = idMatch ? idMatch[1] : null;

          if (!videoId) continue;

          try {
            const res = await fetch(
              `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${videoId}&format=json`
            );
            const meta = await res.json();

            results.push({
              link: item.link,
              title: meta?.title || "Unknown Title",
              thumbnail: `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`,
            });
          } catch {
            results.push({
              link: item.link,
              title: "Unknown Title",
              thumbnail: "https://via.placeholder.com/400x250?text=Unavailable",
            });
          }
        }
        setYoutubeData(results);
      };
      fetchMeta();
    } else {
      setYoutubeData([]);
    }
  }, [trendingSongs]);

  const renderEventCarousel = () => {
    if (eventLoading) {
      return (
        <Placeholder as={Carousel} animation="glow" className="mb-4">
          <Placeholder style={{ height: "360px" }} />
        </Placeholder>
      );
    }

    if (!events?.events?.length) {
      return <p className="text-muted">No upcoming events at the moment.</p>;
    }

    return (
      <Carousel
        variant="dark"
        controls={true}
        interval={4000}
        className="rounded-4 shadow-sm overflow-hidden"
      >
        {events.events.map((event: any) => (
          <Carousel.Item key={event.id}>
            <Image
              src={event.thumbnail}
              alt={event.title}
              className="d-block w-100"
              style={{ height: "360px", objectFit: "cover" }}
            />
            <Carousel.Caption className="bg-dark bg-opacity-50 rounded-3 p-3">
              <h5 className="text-warning fw-bold">{event.title}</h5>
              <small className="text-light">
                <CalendarEvent className="me-2" />
                {new Date(event.date).toLocaleDateString()} — {event.location}
              </small>
            </Carousel.Caption>
          </Carousel.Item>
        ))}
      </Carousel>
    );
  };

  const renderTrendingSongs = () => {
    if (trendingLoading) {
      return (
        <Row className="g-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Col md={6} key={i}>
              <Placeholder as={Card} animation="glow" className="h-100">
                <Placeholder style={{ height: "210px" }} />
                <Card.Body>
                  <Placeholder xs={6} />
                  <Placeholder xs={4} />
                </Card.Body>
              </Placeholder>
            </Col>
          ))}
        </Row>
      );
    }

    if (!youtubeData.length) {
      return <p className="text-muted">No trending songs at the moment.</p>;
    }

    return (
      <Row className="g-4">
        {youtubeData.map((song: any, i: number) => (
          <Col md={6} key={i}>
            <Card
              className="shadow-sm border-0 rounded-4 overflow-hidden h-100"
              style={{ cursor: "pointer" }}
              onClick={() => window.open(song.link, "_blank")}
            >
              <div className="position-relative">
                <Image
                  src={song.thumbnail}
                  alt={song.title}
                  fluid
                  style={{ height: "210px", width: "100%", objectFit: "cover" }}
                />
                <PlayCircle
                  size={50}
                  className="position-absolute top-50 start-50 translate-middle text-white"
                />
              </div>

              <Card.Body>
                <Card.Title className="fw-bold fs-6">{song.title}</Card.Title>
                <small className="text-muted">Tap to watch on YouTube</small>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    );
  };

  return (
    <>
      <Helmet>
        <title>Uploads Dashboard - Umuziki Gatolika</title>
      </Helmet>

      <div style={{ background: "#fafafa" }}>
        <Container fluid className="py-5 px-lg-5">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h3 className="fw-bold text-secondary m-0">Uploads Dashboard</h3>

            <Dropdown align="end">
              <Dropdown.Toggle
                variant="dark"
                className="fw-semibold rounded-pill px-4 shadow-sm"
              >
                <PlusLg className="me-2" />
                Upload
              </Dropdown.Toggle>

              <Dropdown.Menu>
                <Dropdown.Item onClick={() => handleOpenModal("event")}>
                  Upload Event
                </Dropdown.Item>
                <Dropdown.Item onClick={() => handleOpenModal("song")}>
                  Upload Trending Song
                </Dropdown.Item>
                <Dropdown.Item onClick={() => handleOpenModal("sheet")}>
                  Upload Music Sheet
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
          </div>

          <Row>
            <Col lg={8} className="mb-5">
              <Tabs
                activeKey={key}
                onSelect={(k) => setKey(k || "events")}
                className="modern-tabs mb-4"
                fill
              >
                <Tab eventKey="events" title="Events & Trending Songs">
                  <section className="mb-5">
                    <h5 className="fw-bold text-secondary mb-3">Upcoming Events</h5>
                    {renderEventCarousel()}
                  </section>

                  <section>
                    <h5 className="fw-bold text-secondary mb-3">Trending Songs</h5>
                    {renderTrendingSongs()}
                  </section>
                </Tab>
              </Tabs>
            </Col>

            <Col lg={4}>
              <Card className="shadow-sm border-0 rounded-4 p-4 mb-4">
                <Card.Title className="fw-bold text-secondary">Recent Uploads</Card.Title>
                <ul className="list-unstyled mt-3 small text-muted">
                  <li>🎶 Ave Maria - Kigali Choir</li>
                  <li>🎉 Youth Mass Event</li>
                  <li>📜 Gloria Sheet Uploaded</li>
                </ul>
              </Card>

              <Card className="shadow-sm border-0 rounded-4 p-4">
                <Card.Title className="fw-bold text-secondary">Tips</Card.Title>
                <p className="text-muted small mt-3">
                  Use valid YouTube links — title and thumbnail are fetched automatically.
                </p>
              </Card>
            </Col>
          </Row>

          <Modal show={showModal} onHide={handleCloseModal} centered size="lg">
            <Modal.Header closeButton>
              <Modal.Title className="fw-bold text-secondary">
                {uploadType === "event"
                  ? "Upload Event"
                  : uploadType === "song"
                  ? "Upload Trending Song"
                  : "Upload Music Sheet"}
              </Modal.Title>
            </Modal.Header>

            <Modal.Body>
              {uploadType === "event" && <EventUploadForm />}
              {uploadType === "song" && <TrendingSongForm />}
              {uploadType === "sheet" && <MusicSheetForm />}
            </Modal.Body>
          </Modal>
        </Container>

        <Footer />
      </div>
    </>
  );
}
