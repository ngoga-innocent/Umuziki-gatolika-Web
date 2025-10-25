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
  Spinner,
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
  const [key, setKey] = useState<string>("events");
  const [showModal, setShowModal] = useState(false);
  const [uploadType, setUploadType] = useState<string>("");

  const { data: events, isLoading: eventLoading } = useGetEventsQuery();
  const { data: trendingSongs, isLoading: trendingLoading } =
    useGetTrendingSongsQuery();
  const navigate = useNavigate();
  const [youtubeData, setYoutubeData] = useState<
    { link: string; title: string; thumbnail: string }[]
  >([]);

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

  // Fetch YouTube metadata (title + thumbnail) safely outside the map
  useEffect(() => {
    if (trendingSongs?.trending?.length > 0) {
      const fetchData = async () => {
        const results: { link: string; title: string; thumbnail: string }[] =
          [];

        for (const song of trendingSongs.trending) {
          const videoIdMatch = song.link.match(
            /(?:youtube\.com\/(?:[^\/\n\s]+\/\S+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
          );
          const videoId = videoIdMatch ? videoIdMatch[1] : null;

          if (videoId) {
            try {
              const res = await fetch(
                `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${videoId}&format=json`
              );
              const data = await res.json();
              results.push({
                link: song.link,
                title: data.title,
                thumbnail: `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`,
              });
            } catch {
              results.push({
                link: song.link,
                title: "Unknown Video",
                thumbnail: "https://via.placeholder.com/600x400?text=Video",
              });
            }
          }
        }

        setYoutubeData(results);
      };

      fetchData();
    }
  }, [trendingSongs]);

  return (
    <>
      <Helmet>
        <title>Uploads Dashboard - Umuziki Gatolika</title>
        <link rel="canonical" href="https://umuzikigatolika.com/upload" />
        <meta
          name="description"
          content="Upload and manage your events, trending songs, and music sheets on Umuziki Gatolika. Join our community of Catholic music enthusiasts today!"
        />
      </Helmet>
      <div>
        <Container fluid className="py-5 px-lg-5">
          {/* HEADER */}
          <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
            <h4
              className="fw-bold m-0 text-warning"
              style={{ fontSize: "1.2rem" }}
            >
              Uploads Dashboard
            </h4>

            <Dropdown align="end">
              <Dropdown.Toggle
                variant="warning"
                className="fw-semibold rounded-pill px-4 d-flex align-items-center"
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
            {/* MAIN CONTENT */}
            <Col lg={8} className="mb-5">
              <Tabs
                id="upload-tabs"
                activeKey={key}
                onSelect={(k) => setKey(k || "events")}
                className="mb-4 modern-tabs"
                fill
              >
                <Tab eventKey="events" title="🎉 Events & 🎵 Trending Songs">
                  {/* EVENTS CAROUSEL */}
                  <section className="mb-5">
                    <h4 className="fw-bold text-warning mb-3">
                      Upcoming Events
                    </h4>

                    {eventLoading ? (
                      <div className="text-center py-5">
                        <Spinner animation="border" variant="warning" />
                      </div>
                    ) : (
                      <Carousel
                        variant="dark"
                        interval={5000}
                        indicators={false}
                        className="shadow-lg rounded-4 overflow-hidden"
                      >
                        {events?.events?.map((event: any) => (
                          <Carousel.Item key={event.id}>
                            <Image
                              src={event.thumbnail}
                              alt={event.title}
                              className="d-block w-100"
                              style={{
                                height: "350px",
                                objectFit: "cover",
                                borderRadius: "20px",
                              }}
                            />
                            <Carousel.Caption
                              className="bg-dark bg-opacity-50 rounded-4 p-3"
                              style={{ bottom: "30px" }}
                            >
                              <h5 className="text-warning fw-bold">
                                {event.title}
                              </h5>
                              <p className="small mb-1">
                                <CalendarEvent className="me-2" />
                                {new Date(
                                  event.date
                                ).toLocaleDateString()} — {event.location}
                              </p>
                            </Carousel.Caption>
                          </Carousel.Item>
                        ))}
                      </Carousel>
                    )}
                  </section>

                  {/* TRENDING SONGS */}
                  <section>
                    <h4 className="fw-bold text-warning mb-3">
                      Trending Songs
                    </h4>

                    {trendingLoading ? (
                      <div className="text-center py-5">
                        <Spinner animation="border" variant="warning" />
                      </div>
                    ) : (
                      <Row className="g-4">
                        {youtubeData.map((song, index) => (
                          <Col key={index} md={6}>
                            <Card
                              className="shadow-lg border-0 rounded-4 overflow-hidden h-100 position-relative"
                              style={{ cursor: "pointer" }}
                              onClick={() => window.open(song.link, "_blank")}
                            >
                              <div className="position-relative">
                                <Image
                                  src={song.thumbnail}
                                  alt={song.title}
                                  fluid
                                  style={{
                                    height: "200px",
                                    width: "100%",
                                    objectFit: "cover",
                                    filter: "brightness(85%)",
                                  }}
                                />
                                <div className="position-absolute top-50 start-50 translate-middle text-center">
                                  <PlayCircle size={60} color="white" />
                                </div>
                              </div>
                              <Card.Body>
                                <Card.Title className="fw-bold mb-1">
                                  {song.title}
                                </Card.Title>
                                <small className="text-muted">
                                  Watch on YouTube
                                </small>
                              </Card.Body>
                            </Card>
                          </Col>
                        ))}
                      </Row>
                    )}
                  </section>
                </Tab>
              </Tabs>
            </Col>

            {/* SIDEBAR */}
            <Col lg={4}>
              <Card className="shadow-lg border-0 rounded-4 p-4 mb-4">
                <Card.Title className="fw-bold text-warning">
                  Recent Uploads
                </Card.Title>
                <ul className="list-unstyled mt-3 small">
                  <li>🎶 Ave Maria - Kigali Choir</li>
                  <li>🎉 Youth Mass Event</li>
                  <li>📜 Gloria Sheet Uploaded</li>
                </ul>
              </Card>

              <Card className="shadow-lg border-0 rounded-4 p-4">
                <Card.Title className="fw-bold text-warning">Tips</Card.Title>
                <p className="text-muted small mt-3">
                  Make sure to provide valid YouTube links — titles and
                  thumbnails will be automatically fetched for you.
                </p>
              </Card>
            </Col>
          </Row>

          {/* UPLOAD MODAL */}
          <Modal show={showModal} onHide={handleCloseModal} centered size="lg">
            <Modal.Header closeButton>
              <Modal.Title className="fw-bold text-warning">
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
