// src/pages/CommunityPage.tsx
import React, { useEffect, useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Badge,
  
  Button,
  Modal,
  Form,
  Image,
  Alert,
} from "react-bootstrap";
import { motion } from "framer-motion";
import {
  
  FaCrown,
  FaMapMarkerAlt,
  FaMusic,
  FaPhone,
  FaGlobe,
  FaEnvelopeOpenText,
} from "react-icons/fa";
import url from "../../url";
import MusicianImage from "../assets/musician.jpg";
import Footer from "../components/HomepageComponents/Footer";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";

interface MusicSkill {
  id: string;
  name: string;
}

interface Musician {
  id: string;
  user_data: {
    username: string;
    profile?: string;
    first_name: string;
    last_name: string;
  };
  skills: MusicSkill[];
  skills_data: MusicSkill[];
  description: string;
  recommended: boolean;
  location: string;
  phone_number: string;
  verified: boolean;
  joined_at: string;
  youtube_url?: string | null; // optional
  website?: string | null;
  email?: string | null;
}

export default function CommunityPage() {
  const [musicians, setMusicians] = useState<Musician[]>([]);
  const [skillOptions, setSkills] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingGrid, setLoadingGrid] = useState(true);
  const navigate = useNavigate();
  // Modal states
  const [showJoinModal, setShowJoinModal] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [selectedMusician, setSelectedMusician] = useState<Musician | null>(
    null
  );

  const [formData, setFormData] = useState({
    username: "",
    phone_number: "",
    location: "",
    description: "",
    skills: [] as string[],
  });

  useEffect(() => {
    let mounted = true;

    async function load() {
      setLoadingGrid(true);
      try {
        const [musRes, skillsRes] = await Promise.all([
          fetch(`${url}/musician`),
          fetch(`${url}/musician/musical_skills`),
        ]);
        const musJson = await musRes.json().catch(() => ({}));
        const skillsJson = await skillsRes.json().catch(() => ({}));

        if (!mounted) return;
        setMusicians(musJson?.musician || []);
        setSkills(skillsJson?.skills || []);
      } catch (err) {
        console.error("Failed to load community:", err);
      } finally {
        if (mounted) {
          setLoading(false);
          setLoadingGrid(false);
        }
      }
    }

    load();
    return () => {
      mounted = false;
    };
  }, []);

  const handleFormChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | any>
  ) => {
    const { name, value, type, checked } = e.target;
    if (type === "checkbox") {
      setFormData((prev) => {
        const skills = checked
          ? [...prev.skills, value]
          : prev.skills.filter((skill) => skill !== value);
        return { ...prev, skills };
      });
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        alert("You must be logged in to join the community.");
        navigate("/login");
        return;
      }
      const response = await fetch(`${url}/musician/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Token ${token}`,
        },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      if (response.ok) {
        alert("You have successfully joined the community!");
        setShowJoinModal(false);
        setFormData({
          username: "",
          phone_number: "",
          location: "",
          description: "",
          skills: [],
        });
        // refresh list gracefully
        setLoadingGrid(true);
        const res = await fetch(`${url}/musician`);
        const json = await res.json();
        setMusicians(json?.musician || []);
        setLoadingGrid(false);
      } else {
        alert(data.detail || "Failed to join the community. Try again.");
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong. Please try again.");
    }
  };

  // small helper to extract Youtube ID from common urls
  const extractYouTubeId = (urlStr?: string | null) => {
    if (!urlStr) return null;
    try {
      const u = new URL(urlStr);
      if (u.hostname.includes("youtube.com")) {
        return u.searchParams.get("v");
      } else if (u.hostname.includes("youtu.be")) {
        return u.pathname.slice(1);
      }
    } catch {
      return null;
    }
    return null;
  };

  // ---- Subcomponents (inline) ----
  const SkeletonCard: React.FC = () => (
    <div className="skeleton-card" aria-hidden />
  );

  // const VideoSkeleton: React.FC = () => (
  //   <div className="skeleton-video" aria-hidden />
  // );

  // When loading show skeletons
  if (loadingGrid)
    return (
      <div
        style={{
          minHeight: "70vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "5rem 1rem",
          background: "linear-gradient(135deg, #f7f8fc 0%, #fff4d7 100%)",
        }}
      >
        <div style={{ width: "100%", maxWidth: 1200 }}>
          <div className="mb-4 text-center">
            <motion.h2
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="fw-bold"
            >
              🎶 Meet Our Talented Musicians
            </motion.h2>
            <p className="text-muted">Loading community…</p>
          </div>

          {loading && <Row xs={1} sm={2} md={3} className="g-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <Col key={i}>
                <SkeletonCard />
              </Col>
            ))}
          </Row>}
        </div>
      </div>
    );

  return (
    <>
      <Helmet>
        <title>Community - Umuziki Gatolika</title>
        <link rel="canonical" href="https://umuzikigatolika.com/community" />
        <meta
          name="description"
          content="Join the Umuziki Gatolika community of talented musicians. Explore profiles, skills, and connect with fellow artists."
        />
      </Helmet>

      <div
        className="community-page"
        style={{
          minHeight: "100vh",
          background: "linear-gradient(135deg, #f7f8fc 0%, #fff4d7 100%)",
          position: "relative",
          overflow: "hidden",
          paddingBottom: "4rem",
        }}
      >
        {/* decorative blobs */}
        <div className="gradient-blob blob1" aria-hidden />
        <div className="gradient-blob blob2" aria-hidden />
        {/* music icons */}
        <FaMusic className="floating-icon" style={{ top: "10%", left: "6%" }} />
        <FaMusic className="floating-icon" style={{ bottom: "8%", right: "8%" }} />

        <Container className="py-5">
          <motion.h2
            className="text-center mb-1 fw-bold"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
          >
            🎶 Meet Our Talented Musicians
          </motion.h2>
          <p className="text-center text-muted mb-4">
            Connect with verified musicians, explore skills, and collaborate.
          </p>

          <div className="text-center mb-4">
            <Button
              variant="warning"
              size="lg"
              onClick={() => {
                if (!localStorage.getItem("token")) {
                  alert("Please log in to join the community.");
                  navigate("/login");
                  return;
                } else setShowJoinModal(true);
              }}
            >
              Join the Musicians
            </Button>
          </div>

          {musicians.length === 0 ? (
            <Alert variant="info" className="text-center">
              No musicians found. Be the first to join!
            </Alert>
          ) : (
            <Row xs={1} sm={2} md={3} className="g-4">
              {musicians.map((musician, index) => {
                const ytId = extractYouTubeId(musician.youtube_url);
                return (
                  <Col key={musician.id}>
                    <motion.div
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.06 }}
                    >
                      <Card
                        className="shadow-xl rounded-4 border-0 glass-card card-hover overflow-hidden"
                        style={{
                          cursor: "pointer",
                          minHeight: 360,
                          display: "flex",
                          flexDirection: "column",
                          justifyContent: "space-between",
                        }}
                        onClick={() => {
                          setSelectedMusician(musician);
                          setShowDetailModal(true);
                        }}
                        aria-label={`Open details for ${musician.user_data.first_name} ${musician.user_data.last_name}`}
                      >
                        {/* recommended badge */}
                        {musician.recommended && (
                          <FaCrown
                            className="position-absolute text-warning crown-icon"
                            title="Recommended Musician"
                          />
                        )}

                        <div style={{ position: "relative" }}>
                          <Card.Img
                            variant="top"
                            src={musician.user_data?.profile || MusicianImage}
                            alt={`${musician.user_data.first_name} ${musician.user_data.last_name}`}
                            style={{
                              height: "200px",
                              objectFit: "cover",
                              borderTopLeftRadius: "1rem",
                              borderTopRightRadius: "1rem",
                            }}
                          />
                          {/* small overlay with name */}
                          <div className="overlay-top-left">
                            <div className="avatar-mini">
                              <Image
                                src={musician.user_data?.profile || MusicianImage}
                                roundedCircle
                                fluid
                                style={{ width: 38, height: 38, objectFit: "cover" }}
                              />
                            </div>
                            <div style={{ marginLeft: 10 }}>
                              <div className="fw-bold small">
                                {musician.user_data.first_name}{" "}
                                {musician.user_data.last_name}
                              </div>
                              <div className="text-muted small">@{musician.user_data.username}</div>
                            </div>
                          </div>
                        </div>

                        <Card.Body className="d-flex flex-column" style={{ flex: 1 }}>
                          <div>
                            <div className="mb-2 d-flex flex-wrap gap-2">
                              {musician.skills_data.slice(0, 4).map((skill, i) => (
                                <span className="skill-chip" key={i}>
                                  🎵 {skill.name}
                                </span>
                              ))}

                              {musician.skills_data.length > 4 && (
                                <Badge pill bg="light" text="dark" className="more-skills">
                                  +{musician.skills_data.length - 4}
                                </Badge>
                              )}
                            </div>

                            <Card.Text
                              style={{
                                fontSize: "0.95rem",
                                color: "#333",
                                minHeight: "56px",
                              }}
                            >
                              {musician.description?.slice(0, 140) || "No description"}
                              {musician.description && musician.description.length > 140 ? "..." : ""}
                            </Card.Text>
                          </div>

                          <div className="mt-3 d-flex align-items-center justify-content-between">
                            <div className="text-muted small d-flex align-items-center gap-2">
                              <FaMapMarkerAlt /> {musician.location || "Unknown"}
                            </div>

                            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                              {musician.verified && (
                                <Badge bg="primary" className="me-1">Verified</Badge>
                              )}
                              <Button
                                size="sm"
                                variant="outline-primary"
                                onClick={(e: any) => {
                                  e.stopPropagation();
                                  setSelectedMusician(musician);
                                  setShowDetailModal(true);
                                }}
                              >
                                View
                              </Button>
                            </div>
                          </div>
                        </Card.Body>

                        <Card.Footer className="d-flex justify-content-between align-items-center">
                          <small className="text-muted">Joined: {new Date(musician.joined_at).toLocaleDateString()}</small>
                          <div className="d-flex gap-2 align-items-center">
                            {musician.website && (
                              <a href={musician.website} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}>
                                <FaGlobe title="Website" />
                              </a>
                            )}
                            {musician.email && (
                              <a href={`mailto:${musician.email}`} onClick={(e) => e.stopPropagation()}>
                                <FaEnvelopeOpenText title="Email" />
                              </a>
                            )}
                            {ytId && (
                              <Button
                                size="sm"
                                variant="outline-danger"
                                onClick={(e: any) => {
                                  e.stopPropagation();
                                  // open detail modal which includes YouTube player
                                  setSelectedMusician(musician);
                                  setShowDetailModal(true);
                                }}
                              >
                                ▶ Video
                              </Button>
                            )}
                          </div>
                        </Card.Footer>
                      </Card>
                    </motion.div>
                  </Col>
                );
              })}
            </Row>
          )}
        </Container>

        {/* Join Modal */}
        <Modal
          show={showJoinModal}
          onHide={() => setShowJoinModal(false)}
          centered
        >
          <Modal.Header closeButton>
            <Modal.Title>Join the Musician Community</Modal.Title>
          </Modal.Header>
          <Form onSubmit={handleSubmit}>
            <Modal.Body>
              <Form.Group className="mb-3">
                <Form.Label>Username</Form.Label>
                <Form.Control
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleFormChange}
                  required
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Phone Number</Form.Label>
                <Form.Control
                  type="text"
                  name="phone_number"
                  value={formData.phone_number}
                  onChange={handleFormChange}
                  required
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Location</Form.Label>
                <Form.Control
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleFormChange}
                  required
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Description</Form.Label>
                <Form.Control
                  as="textarea"
                  name="description"
                  rows={3}
                  value={formData.description}
                  onChange={handleFormChange}
                  required
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Skills</Form.Label>
                <div className="d-flex flex-wrap gap-2">
                  {skillOptions.map((skill) => (
                    <Form.Check
                      key={skill.id}
                      inline
                      label={skill.name}
                      value={skill.id}
                      type="checkbox"
                      checked={formData.skills.includes(skill.id)}
                      onChange={handleFormChange}
                    />
                  ))}
                </div>
              </Form.Group>
            </Modal.Body>
            <Modal.Footer>
              <Button
                variant="secondary"
                onClick={() => setShowJoinModal(false)}
              >
                Cancel
              </Button>
              <Button variant="warning" type="submit">
                Join
              </Button>
            </Modal.Footer>
          </Form>
        </Modal>

        {/* Musician Detail Modal */}
        <Modal
          show={showDetailModal}
          onHide={() => {
            setShowDetailModal(false);
            setSelectedMusician(null);
          }}
          centered
          size="lg"
        >
          <Modal.Header closeButton>
            <Modal.Title>
              {selectedMusician?.user_data.first_name}{" "}
              {selectedMusician?.user_data.last_name}
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {selectedMusician && (
              <div className="d-flex flex-column flex-md-row gap-3">
                <div style={{ minWidth: 220 }}>
                  <Image
                    src={selectedMusician.user_data.profile || MusicianImage}
                    alt="musician"
                    style={{
                      width: "220px",
                      height: "220px",
                      objectFit: "cover",
                      borderRadius: "1rem",
                    }}
                  />
                  <div className="mt-3">
                    <div className="d-flex gap-2 align-items-center">
                      {selectedMusician.verified && (
                        <Badge bg="primary">Verified</Badge>
                      )}
                      <Badge bg="light" text="dark">
                        {selectedMusician.location || "Unknown"}
                      </Badge>
                    </div>
                    <div className="mt-2 small text-muted">
                      Joined: {new Date(selectedMusician.joined_at).toLocaleDateString()}
                    </div>
                    <div className="mt-2">
                      <strong>Phone:</strong> <FaPhone /> {selectedMusician.phone_number || "N/A"}
                    </div>
                  </div>
                </div>

                <div style={{ flex: 1 }}>
                  <h5 className="mb-2">@{selectedMusician.user_data.username}</h5>
                  <p style={{ color: "#333" }}>{selectedMusician.description}</p>

                  <div className="mb-3">
                    {selectedMusician.skills_data.map((skill, i) => (
                      <span key={i} className="skill-chip-lg">
                        🎵 {skill.name}
                      </span>
                    ))}
                  </div>

                  {/* YouTube player (if available) */}
                  {selectedMusician.youtube_url ? (
                    <YouTubePlayer url={selectedMusician.youtube_url} />
                  ) : (
                    <div className="text-muted">No video available</div>
                  )}
                </div>
              </div>
            )}
          </Modal.Body>
          <Modal.Footer>
            <Button
              variant="secondary"
              onClick={() => {
                setShowDetailModal(false);
                setSelectedMusician(null);
              }}
            >
              Close
            </Button>
          </Modal.Footer>
        </Modal>

        <Footer />

        {/* Styles */}
        <style>{`
          /* blobs */
          .gradient-blob { position: absolute; width: 420px; height: 420px; border-radius: 50%; filter: blur(140px); opacity: 0.35; z-index: 0; pointer-events: none; }
          .blob1 { background: linear-gradient(135deg,#ffd27f,#ffefc2); top: 2%; left: -6%; transform: rotate(15deg); }
          .blob2 { background: linear-gradient(135deg,#ffdede,#fff0d6); bottom: 2%; right: -8%; transform: rotate(-10deg); }

          .floating-icon { position: absolute; font-size: 3.6rem; color: rgba(255, 215, 0, 0.18); z-index: 0; pointer-events: none; }

          /* glass card */
          .glass-card { transition: transform .35s ease, box-shadow .35s ease; z-index: 1; background: rgba(255,255,255,0.75) !important; backdrop-filter: blur(8px); border: 1px solid rgba(255,255,255,0.5); }
          .card-hover:hover { transform: translateY(-10px) scale(1.02); box-shadow: 0 22px 45px rgba(15,20,35,0.12); }
          .shadow-xl { box-shadow: 0 12px 30px rgba(8,20,40,0.08); }

          /* crown */
          .crown-icon { top: 12px; right: 16px; font-size: 1.4rem; z-index: 3; }

          /* overlay mini */
          .overlay-top-left { position: absolute; left: 12px; top: 12px; display: flex; align-items: center; gap: 8px; background: rgba(255,255,255,0.7); padding: 6px 10px; border-radius: 999px; box-shadow: 0 6px 18px rgba(0,0,0,0.06); z-index: 2; }
          .avatar-mini { width: 38px; height: 38px; border-radius: 999px; overflow: hidden; flex-shrink: 0; }

          /* skills chips */
          .skill-chip { background: #fff; padding: 6px 12px; border-radius: 999px; font-size: 0.82rem; margin: 2px; display: inline-block; box-shadow: 0 4px 14px rgba(9,30,63,0.04); }
          .skill-chip-lg { background: #fff; padding: 8px 14px; border-radius: 999px; font-size: 0.9rem; margin: 4px; display: inline-block; box-shadow: 0 6px 20px rgba(9,30,63,0.04); }

          .more-skills { font-size: 0.75rem; padding: 6px 10px; margin-left: 6px; }

          /* skeletons */
          .skeleton-card {
            height: 360px;
            border-radius: 1rem;
            background: linear-gradient(90deg,#eee 25%, #f7f7f7 37%, #eee 63%);
            background-size: 400% 100%;
            animation: shimmer 1.4s linear infinite;
          }
          .skeleton-video {
            width: 100%;
            height: 260px;
            border-radius: 1rem;
            background: linear-gradient(90deg,#ddd 25%, #eee 37%, #ddd 63%);
            background-size: 400% 100%;
            animation: shimmer 1.4s linear infinite;
          }
          @keyframes shimmer {
            0% { background-position: -400% 0; }
            100% { background-position: 400% 0; }
          }

          /* responsive tweaks */
          @media (max-width: 768px) {
            .gradient-blob { display: none; }
            .overlay-top-left { left: 8px; top: 8px; padding: 4px 8px; }
          }
        `}</style>
      </div>
    </>
  );
}

// YouTube player component with loading skeleton
function YouTubePlayer({ url }: { url: string }) {
  const [loading, setLoading] = useState(true);
  const videoId = (() => {
    try {
      const u = new URL(url);
      if (u.hostname.includes("youtube.com")) return u.searchParams.get("v");
      if (u.hostname.includes("youtu.be")) return u.pathname.slice(1);
    } catch {
      return null;
    }
    return null;
  })();

  if (!videoId) return <div className="text-muted">Invalid video URL</div>;

  return (
    <div style={{ width: "100%", marginTop: 6 }}>
      {loading && <div style={{ marginBottom: 8 }}><div className="skeleton-video" /></div>}
      <div style={{ position: "relative", paddingTop: "56.25%" }}>
        <iframe
          title="musician-video"
          src={`https://www.youtube.com/embed/${videoId}?rel=0`}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            border: 0,
            borderRadius: 8,
          }}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          onLoad={() => setLoading(false)}
        />
      </div>
    </div>
  );
}
