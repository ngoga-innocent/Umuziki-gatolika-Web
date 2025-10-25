import React, { useState, useEffect, useContext } from "react";
import { motion } from "framer-motion";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Modal,
  Form,
  Spinner,
} from "react-bootstrap";
import {
  FaUserCircle,
  FaCrown,
  FaEnvelope,
  FaPhone,
  FaMusic,
  FaSignOutAlt,
  FaEdit,
} from "react-icons/fa";
import axios from "axios";
import Footer from "../components/HomepageComponents/Footer";
import { AppContext } from "../utils/AppContext";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../store";
import { logout } from "../services/Slices/AuthSlice";
import url from "../../url";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
interface UserProfile {
  first_name?: string;
  last_name?: string;
  name?: string;
  email: string;
  phone_number: string;
  profile?: any;
  membership: "Free" | "Premium";
  joined: string;
}

const ProfilePage: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { theme } = useContext(AppContext);

  const [user, setUser] = useState<UserProfile | null>(null);
  const [formData, setFormData] = useState<UserProfile | null>(null);
  const [showEdit, setShowEdit] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();
  // Fetch user profile
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`${url}/account/getProfile`, {
          headers: {
            Authorization: `Token ${localStorage.getItem("token")}`,
          },
        });
        setUser(response.data.user);
        setFormData(response.data.user);
      } catch (error) {
        console.error("Error fetching profile:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  // Handlers
  const handleEdit = () => setShowEdit(true);
  const handleClose = () => setShowEdit(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (formData) setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    console.log(formData);

    if (!formData) return;
    setSaving(true);

    try {
      const dataToSend = new FormData();

      // Only append profile if it's a File
      if (formData.profile instanceof File) {
        dataToSend.append("profile", formData.profile);
      }

      // Append other fields
      dataToSend.append("first_name", formData.first_name || "");
      dataToSend.append("last_name", formData.last_name || "");
      dataToSend.append("email", formData.email || "");
      dataToSend.append("phone_number", formData.phone_number || "");

      await axios.put(`${url}/account/profile`, dataToSend, {
        headers: {
          Authorization: `Token ${localStorage.getItem("token")}`,
          "Content-Type": "multipart/form-data",
        },
      });
      location.reload();
      // Refetch or update local state
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = async () => {
    await dispatch(logout()); // wait for logout to finish
    navigate("/login"); // then redirect
  };

  // Theme-based colors
  const isDark = theme === "dark";
  const bgColor = isDark ? "#121212" : "#fafafa";
  const cardBg = isDark ? "#1f1f1f" : "#ffffff";
  const textColor = isDark ? "#f1f1f1" : "#222";
  const mutedColor = isDark ? "#bbb" : "#555";

  return (
    <>
      <Helmet>
        <title>Profile - Umuziki Gatolika</title>
        <link rel="canonical" href="https://umuzikigatolika.com/profile" />
        <meta
          name="description"
          content="View and edit your profile on Umuziki Gatolika. Manage your personal information, membership status, and account settings."
        />
      </Helmet>
      <motion.div
        className="min-vh-100"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        style={{ backgroundColor: bgColor, color: textColor }}
      >
        {/* HEADER */}
        <div
          className="w-100 py-5 text-center text-white"
          style={{
            background:
              "linear-gradient(135deg, #111827 0%, #2d2d2d 50%, #3a3a3a 100%)",
          }}
        >
          <motion.div
            initial={{ y: -10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            {user?.profile ? (
              <img
                src={user.profile}
                alt="Profile"
                className="rounded-circle mb-3"
                style={{ width: 100, height: 100, objectFit: "cover" }}
              />
            ) : (
              <FaUserCircle size={100} className="mb-3 text-gold" />
            )}
            <h2 className="fw-bold text-white">
              {user?.name ||
                `${user?.first_name || ""} ${user?.last_name || ""}` ||
                "Loading..."}
            </h2>
            {user && (
              <p className="text-light mb-0">
                {user.email || user.phone_number || ""}
              </p>
            )}
          </motion.div>
        </div>

        {/* PROFILE CONTENT */}
        <Container className="py-5">
          {loading ? (
            <div className="text-center py-5">
              <Spinner animation="border" variant="warning" />
            </div>
          ) : (
            <Row className="justify-content-center">
              <Col md={8} lg={6}>
                <motion.div
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  <Card
                    className="border-0 shadow-sm rounded-4"
                    style={{ backgroundColor: cardBg, color: textColor }}
                  >
                    <Card.Body className="p-4">
                      {user?.membership === "Premium" && (
                        <div className="d-inline-flex align-items-center gap-2 px-3 py-2 mb-3 rounded-pill bg-gold text-dark fw-semibold">
                          <FaCrown />
                          Premium Member
                        </div>
                      )}

                      <div className="d-flex align-items-center mb-3">
                        <FaEnvelope className="text-gold me-3" />
                        <div className="d-flex flex-row align-items-center gap-2 justify-content-between w-100">
                          <h6
                            className="mb-0 small"
                            style={{ color: mutedColor }}
                          >
                            Email
                          </h6>
                          <p className="mb-0 small">
                            {user?.email || "No Email"}
                          </p>
                        </div>
                      </div>

                      <div className="d-flex align-items-center mb-3">
                        <FaPhone className="text-gold me-3" />
                        <div className="d-flex flex-row align-items-center gap-2 justify-content-between w-100">
                          <h6
                            className="mb-0 small"
                            style={{ color: mutedColor }}
                          >
                            Phone
                          </h6>
                          <p className="mb-0 small">
                            {user?.phone_number || "N/A"}
                          </p>
                        </div>
                      </div>

                      <div className="d-flex align-items-center mb-3">
                        <FaMusic className="text-gold me-3" />
                        <div>
                          <h6
                            className="mb-0 small"
                            style={{ color: mutedColor }}
                          >
                            Membership
                          </h6>
                          <p className="mb-0 fw-semibold">{user?.membership}</p>
                        </div>
                      </div>

                      <hr className="my-4" style={{ opacity: 0.2 }} />

                      <div className="d-flex justify-content-between flex-wrap gap-2">
                        <Button
                          variant={isDark ? "outline-light" : "outline-dark"}
                          className="rounded-3 fw-semibold"
                          onClick={handleEdit}
                        >
                          <FaEdit className="me-2" /> Edit Profile
                        </Button>

                        <Button
                          variant="outline-secondary"
                          className="rounded-3 fw-semibold"
                        >
                          <FaCrown className="me-2" /> Payment History
                        </Button>

                        <Button
                          variant="danger"
                          className="rounded-3 fw-semibold text-white"
                          onClick={handleLogout}
                        >
                          <FaSignOutAlt className="me-2" /> Logout
                        </Button>
                      </div>
                    </Card.Body>
                  </Card>
                </motion.div>
              </Col>
            </Row>
          )}
        </Container>

        {/* EDIT MODAL */}
        <Modal show={showEdit} onHide={handleClose} centered>
          <Modal.Header closeButton className="border-0">
            <Modal.Title className="fw-semibold text-dark">
              Edit Profile
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {formData && (
              <Form>
                {/* Profile Image Upload */}
                <Form.Group className="mb-3 text-center">
                  {formData.profile ? (
                    <img
                      src={formData.profile}
                      alt="Profile"
                      className="rounded-circle mb-2"
                      style={{ width: 100, height: 100, objectFit: "cover" }}
                    />
                  ) : (
                    <FaUserCircle size={100} className="text-gold mb-2" />
                  )}
                  <div>
                    <Form.Label
                      htmlFor="profileImage"
                      className="btn btn-outline-secondary btn-sm"
                    >
                      Change Photo
                    </Form.Label>
                    <Form.Control
                      type="file"
                      id="profileImage"
                      accept="image/*"
                      onChange={async (e) => {
                        const target = e.target as HTMLInputElement;
                        if (target.files && target.files[0]) {
                          const file = target.files[0];
                          const uploadData = new FormData();
                          uploadData.append("profile", file);
                          try {
                            setSaving(true);
                            await axios.put(
                              `${url}/account/profile`,
                              uploadData,
                              {
                                headers: {
                                  Authorization: `Token ${localStorage.getItem(
                                    "token"
                                  )}`,
                                  "Content-Type": "multipart/form-data",
                                },
                              }
                            );
                          } catch (err) {
                            console.error("Image upload failed", err);
                          } finally {
                            setSaving(false);
                          }
                        }
                      }}
                      style={{ display: "none" }}
                    />
                  </div>
                </Form.Group>

                {/* Form Fields */}
                <Form.Group className="mb-3">
                  <Form.Label>First Name</Form.Label>
                  <Form.Control
                    name="first_name"
                    type="text"
                    value={formData.first_name || ""}
                    onChange={handleChange}
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Last Name</Form.Label>
                  <Form.Control
                    name="last_name"
                    type="text"
                    value={formData.last_name || ""}
                    onChange={handleChange}
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Email Address</Form.Label>
                  <Form.Control
                    name="email"
                    type="email"
                    value={formData.email || ""}
                    onChange={handleChange}
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Phone Number</Form.Label>
                  <Form.Control
                    name="phone_number"
                    type="text"
                    value={formData.phone_number || ""}
                    onChange={handleChange}
                  />
                </Form.Group>
              </Form>
            )}
          </Modal.Body>
          <Modal.Footer className="border-0">
            <Button variant="secondary" onClick={handleClose}>
              Cancel
            </Button>
            <Button
              variant="dark"
              disabled={saving}
              style={{ backgroundColor: "#d4af37", border: "none" }}
              onClick={handleSave}
            >
              {saving ? (
                <Spinner size="sm" animation="border" />
              ) : (
                "Save Changes"
              )}
            </Button>
          </Modal.Footer>
        </Modal>

        {/* CUSTOM STYLE */}
        <style>
          {`
          .text-gold {
            color: #d4af37 !important;
          }
          .bg-gold {
            background-color: #fceec0 !important;
          }
          .btn-outline-dark:hover,
          .btn-outline-light:hover {
            background-color: #d4af37;
            border-color: #d4af37;
            color: #fff !important;
          }
        `}
        </style>

        <Footer />
      </motion.div>
    </>
  );
};

export default ProfilePage;
