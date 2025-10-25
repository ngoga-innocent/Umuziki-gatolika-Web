import React, { useEffect, useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Badge,
  Spinner,
  Button,
  Modal,
  Form,
} from "react-bootstrap";
import { motion } from "framer-motion";
import {
  FaCheckCircle,
  FaCrown,
  FaMapMarkerAlt,
  FaMusic,
  FaPhone,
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
}

export default function CommunityPage() {
  const [musicians, setMusicians] = useState<Musician[]>([]);
  const [skillOptions, setSkills] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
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
    fetch(`${url}/musician`)
      .then((res) => res.json())
      .then((data) => setMusicians(data?.musician || []))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));

    fetch(`${url}/musician/musical_skills`)
      .then((res) => res.json())
      .then((data) => setSkills(data?.skills || []))
      .catch((err) => console.error(err));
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
        location.reload(); // reload to include the new musician
      } else {
        alert(data.detail || "Failed to join the community. Try again.");
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong. Please try again.");
    }
  };

  if (loading)
    return (
      <div className="text-center py-5">
        <Spinner animation="border" />
        <p>Loading Musicians...</p>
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
          background: "linear-gradient(135deg, #f8f9fa 0%, #fff8e1 100%)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <FaMusic
          className="floating-icon"
          style={{ top: "15%", left: "10%" }}
        />
        <FaMusic
          className="floating-icon"
          style={{ top: "60%", right: "12%" }}
        />

        <Container className="py-5">
          <motion.h2
            className="text-center mb-4 fw-bold"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            🎶 Meet Our Talented Musicians
          </motion.h2>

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
              Join the Musician
            </Button>
          </div>

          <Row xs={1} sm={2} md={3} className="g-4">
            {musicians.length > 0 ? (
              musicians.map((musician, index) => (
                <Col key={musician.id}>
                  <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card
                      className="shadow-lg rounded-4 border-0 position-relative card-hover"
                      style={{
                        overflow: "hidden",
                        background: "rgba(255,255,255,0.85)",
                        backdropFilter: "blur(8px)",
                        cursor: "pointer",
                      }}
                      onClick={() => {
                        setSelectedMusician(musician);
                        setShowDetailModal(true);
                      }}
                    >
                      {musician.recommended && (
                        <FaCrown
                          className="position-absolute text-warning"
                          style={{
                            top: "10px",
                            right: "15px",
                            fontSize: "1.5rem",
                          }}
                          title="Recommended Musician"
                        />
                      )}

                      <Card.Img
                        variant="top"
                        src={musician.user_data?.profile || MusicianImage}
                        style={{
                          height: "200px",
                          objectFit: "cover",
                          borderTopLeftRadius: "1rem",
                          borderTopRightRadius: "1rem",
                        }}
                      />

                      <Card.Body>
                        <Card.Title className="d-flex align-items-center gap-2">
                          {musician.user_data.first_name}{" "}
                          {musician.user_data.last_name} (
                          {musician.user_data.username})
                          {musician.verified && (
                            <FaCheckCircle
                              className="text-primary"
                              title="Verified"
                            />
                          )}
                        </Card.Title>

                        <div className="mb-2">
                          {musician.skills_data.map((skill, index) => (
                            <Badge
                              key={index}
                              bg="light"
                              text="dark"
                              className="me-2 mb-2 p-2 rounded-pill shadow-sm"
                            >
                              {skill.name}
                            </Badge>
                          ))}
                        </div>

                        <Card.Text
                          style={{
                            fontSize: "0.9rem",
                            color: "#555",
                            minHeight: "60px",
                          }}
                        >
                          {musician.description.slice(0, 100)}...
                        </Card.Text>

                        <div className="text-muted small d-flex align-items-center gap-2">
                          <FaMapMarkerAlt /> {musician.location}
                        </div>
                      </Card.Body>
                    </Card>
                  </motion.div>
                </Col>
              ))
            ) : (
              <p>No musicians found. Be the first to join!</p>
            )}
          </Row>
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
          onHide={() => setShowDetailModal(false)}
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
                <img
                  src={selectedMusician.user_data.profile || MusicianImage}
                  alt="musician"
                  style={{
                    width: "200px",
                    height: "200px",
                    objectFit: "cover",
                    borderRadius: "1rem",
                  }}
                />
                <div>
                  <h5>Username: {selectedMusician.user_data.username}</h5>
                  <h6>Location: {selectedMusician.location}</h6>
                  <h6>
                    Phone: <FaPhone /> {selectedMusician.phone_number}
                  </h6>
                  <h6>Verified: {selectedMusician.verified ? "Yes" : "No"}</h6>
                  <h6>Skills:</h6>
                  <div className="mb-2">
                    {selectedMusician.skills_data.map((skill, index) => (
                      <Badge
                        key={index}
                        bg="light"
                        text="dark"
                        className="me-2 mb-2 p-2 rounded-pill shadow-sm"
                      >
                        {skill.name}
                      </Badge>
                    ))}
                  </div>
                  <p>{selectedMusician.description}</p>
                </div>
              </div>
            )}
          </Modal.Body>
          <Modal.Footer>
            <Button
              variant="secondary"
              onClick={() => setShowDetailModal(false)}
            >
              Close
            </Button>
          </Modal.Footer>
        </Modal>

        <style>{`
        .card-hover { transition: all 0.3s ease; }
        .card-hover:hover { transform: translateY(-8px) scale(1.02); box-shadow: 0 12px 25px rgba(0,0,0,0.1); }
        .floating-icon { position: absolute; font-size: 4rem; color: rgba(255, 215, 0, 0.2); animation: float 6s ease-in-out infinite; }
        @keyframes float { 0%,100%{ transform: translateY(0px); } 50%{ transform: translateY(-15px); } }
      `}</style>
        <Footer />
      </div>
    </>
  );
}
