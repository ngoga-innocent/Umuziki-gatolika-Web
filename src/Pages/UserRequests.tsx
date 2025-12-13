import { useContext, useEffect } from "react";
import { Card, Badge, Spinner, Alert, Row, Col } from "react-bootstrap";
import { useGetMyAudioRequestsQuery } from "../services/requestAudioApi";
import { AppContext } from "../utils/AppContext";
import { Helmet } from "react-helmet-async";

export default function MyVoiceRequests() {
  const { theme } = useContext(AppContext);
  const { data, isLoading, error, refetch } = useGetMyAudioRequestsQuery();

  useEffect(() => {
    document.body.setAttribute("data-theme", theme);
  }, [theme]);

  const getStatusVariant = (status: string) => {
    switch (status) {
      case "pending":
        return { bg: "#fff3cd", shadow: "shadow-sm" }; // light yellow
      case "claimed":
        return { bg: "#d1ecf1", shadow: "shadow-sm" }; // light blue
      case "completed":
        return { bg: "#05691cff", shadow: "shadow" }; // light green
      case "cancelled":
        return { bg: "#d84955ff", shadow: "shadow-sm" }; // light red
      default:
        return {
          bg: theme === "dark" ? "#2c2c2c" : "#e2e3e5",
          shadow: "shadow-sm",
        };
    }
  };

  // const handleCardClick = (req: any) => {
  //   if (req.sheet_file) {
  //     window.open(req.sheet_file, "_blank");
  //   } else {
  //     alert("No sheet file available for this request.");
  //   }
  // };
  // const handleCardClick = (req: any) => {
  //   if (req.status === "completed" && req.audio_file) {
  //     // Open audio in a new tab for download/play
  //     window.open(req.audio_file, "_blank");
  //   } else if (req.sheet_file) {
  //     window.open(req.sheet_file, "_blank");
  //   } else {
  //     alert("No sheet or audio file available for this request.");
  //   }
  // };

  return (
    <div
      className="p-3"
      style={{
        minHeight: "100vh",
        backgroundColor: theme === "dark" ? "#121212" : "#f8f9fa",
      }}
    >
      <Helmet>
        <title>My Voice Requests - Umuziki Gatolika</title>
        <meta
          name="description"
          content="Track your submitted voice requests on Umuziki Gatolika"
        />
      </Helmet>

      <h3 className="mb-4 text-center text-md-start">My Voice Requests</h3>

      {isLoading ? (
        <div className="text-center py-5">
          <Spinner
            animation="border"
            variant={theme === "dark" ? "light" : "secondary"}
          />
          <p className="mt-2">Loading your requests...</p>
        </div>
      ) : error ? (
        <Alert variant="danger">
          Something went wrong while fetching your requests.
          <span
            className="text-primary ms-2"
            style={{ cursor: "pointer" }}
            onClick={() => refetch()}
          >
            Retry
          </span>
        </Alert>
      ) : data && data.length > 0 ? (
        <Row className="g-4">
          {data.map((req: any) => {
            const { bg } = getStatusVariant(req.status);

            return (
              <Col xs={12} md={6} lg={4} key={req.id}>
                <Card
                  className="h-100 shadow-lg border-0"
                  style={{
                    backgroundColor: bg,
                    borderRadius: "1rem",
                    cursor: "pointer",
                    transition: "transform 0.2s, box-shadow 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLDivElement).style.transform =
                      "scale(1.03)";
                    (e.currentTarget as HTMLDivElement).style.boxShadow =
                      "0 8px 20px rgba(0,0,0,0.2)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLDivElement).style.transform =
                      "scale(1)";
                    (e.currentTarget as HTMLDivElement).style.boxShadow =
                      "0 4px 12px rgba(0,0,0,0.1)";
                  }}
                >
                  <Card.Body className="d-flex flex-column justify-content-between">
                    {/* Top Section */}
                    <div>
                      <Card.Title className="fw-bold fs-5">
                        {req.song_title}
                      </Card.Title>
                      <Card.Subtitle className="mb-2 text-muted fst-italic">
                        {req.composer || "Unknown Composer"}
                      </Card.Subtitle>

                      <div className="mb-2 d-flex flex-wrap gap-1">
                        <Badge bg="secondary">{req.voice_style} Voice</Badge>
                        <Badge
                          bg={
                            req.status === "pending"
                              ? "warning"
                              : req.status === "claimed"
                              ? "info"
                              : req.status === "completed"
                              ? "success"
                              : "danger"
                          }
                        >
                          {req.status.toUpperCase()}
                        </Badge>
                      </div>

                      {/* Audio Player */}
                      {req.status === "completed" && req.audio_file && (
                        <audio
                          controls
                          style={{ width: "100%", marginTop: "0.5rem" }}
                        >
                          <source src={req.audio_file} type="audio/mpeg" />
                          Your browser does not support the audio element.
                        </audio>
                      )}
                    </div>

                    {/* Bottom Section */}
                    <div className="mt-3 d-flex justify-content-between align-items-center flex-wrap gap-2">
                      {req.sheet_file ? (
                        <span
                          className="text-primary fw-medium"
                          style={{ cursor: "pointer" }}
                          onClick={() => window.open(req.sheet_file, "_blank")}
                        >
                          📄 View Sheet
                        </span>
                      ) : (
                        <span className="text-muted small">No Sheet</span>
                      )}

                      {req.status === "completed" && req.audio_file && (
                        <a
                          href={req.audio_file}
                          download
                          className="btn btn-sm btn-outline-success"
                        >
                          🎵 Download Audio
                        </a>
                      )}

                      <small className="text-muted ms-auto">
                        {new Date(req.created_at).toLocaleString()}
                      </small>
                    </div>

                    {/* Price */}
                    <div className="mt-2 text-end">
                      <strong>Price:</strong> {req.price} RWF
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            );
          })}
        </Row>
      ) : (
        <Alert variant="info" className="text-center">
          You have not submitted any voice requests yet.
        </Alert>
      )}
    </div>
  );
}
