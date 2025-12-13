import React, { useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Form,
  Button,
  InputGroup,
  Image,
} from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { FaUser, FaLock, FaPhone, FaImage } from "react-icons/fa";
import { motion } from "framer-motion";
import { useRegisterMutation } from "../services/AuthApi";
import { useTranslation } from "react-i18next";
import { Helmet } from "react-helmet-async";
const SignupPage = () => {
  const { t } = useTranslation();
  const [form, setForm] = useState({
    username: "",
    password: "",
    phone_number: "",
    musician: false,
    profile: null as File | null,
  });
  const [preview, setPreview] = useState<string | null>(null);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const [register, { isLoading }] = useRegisterMutation();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked, files } = e.target;
    if (type === "checkbox") setForm({ ...form, [name]: checked });
    else if (type === "file" && files) {
      setForm({ ...form, profile: files[0] });
      setPreview(URL.createObjectURL(files[0]));
    } else setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      const formData = new FormData();
      formData.append("username", form.username);
      formData.append("password", form.password);
      formData.append("phone_number", form.phone_number);
      formData.append("musician", String(form.musician));
      if (form.profile) formData.append("profile", form.profile);

      await register(formData).unwrap();
      navigate("/login");
    } catch (err: any) {
      console.error(err.data);
      setError(err.data.error || t("registrationFailed"));
    }
  };

  return (
    <>
      <Helmet>
        <title>Sign Up - Umuziki Gatolika</title>
        <link rel="canonical" href="https://umuzikigatolika.com/signup" />
        <meta property="og:title" content="Sign Up - Umuziki Gatolika" />
        <meta property="og:description" content="Join Umuziki Gatolika today! Create an account to explore and share Catholic music with our vibrant community." />
        <meta property="og:url" content="https://umuzikigatolika.com/signup" />
        <meta
          name="description"
          content="Join Umuziki Gatolika today! Create an account to explore and share Catholic music with our vibrant community."
        />
      </Helmet>
      <Container fluid className="vh-100 overflow-hidden p-0">
        {/* Animated Gradient Background */}
        <div
          className="position-absolute w-100 h-100"
          style={{
            background:
              "linear-gradient(135deg, #8b700eff, #ae911bff, #fff5b1)",
            animation: "gradientMove 15s ease infinite",
            zIndex: -1,
          }}
        />

        <Row className="g-0 h-100">
          {/* Left Info Panel */}
          <Col
            md={6}
            className="d-none d-md-flex flex-column justify-content-center align-items-center p-5"
          >
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 1 }}
            >
              <h1
                className="text-white fw-bold mb-3"
                style={{ textShadow: "1px 1px 5px rgba(0,0,0,0.3)" }}
              >
                {t("joinApp")}
              </h1>
              <p className="text-light fs-5">{t("signupDescription")}</p>
            </motion.div>
          </Col>

          {/* Right Signup Form */}
          <Col
            md={6}
            className="d-flex justify-content-center align-items-center"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="w-100 px-4"
              style={{ maxWidth: "500px" }}
            >
              <Card className="bg-white bg-opacity-80 backdrop-blur rounded-4 shadow-lg p-4">
                <h3 className="text-center fw-bold mb-3 text-dark">
                  {t("createAccount")}
                </h3>
                <p className="text-center text-muted mb-4">
                  {t("joinCommunity")}
                </p>

                {error && <p className="text-danger text-center">{error}</p>}

                <Form onSubmit={handleSubmit} encType="multipart/form-data">
                  {/* Username */}
                  <Form.Group className="mb-3">
                    <InputGroup className="shadow-sm rounded-pill overflow-hidden">
                      <InputGroup.Text className="bg-white border-0">
                        <FaUser className="text-warning" />
                      </InputGroup.Text>
                      <Form.Control
                        type="text"
                        name="username"
                        placeholder={t("username")}
                        value={form.username}
                        onChange={handleChange}
                        required
                        className="border-0"
                        style={{ borderRadius: "50px" }}
                      />
                    </InputGroup>
                  </Form.Group>

                  {/* Password */}
                  <Form.Group className="mb-3">
                    <InputGroup className="shadow-sm rounded-pill overflow-hidden">
                      <InputGroup.Text className="bg-white border-0">
                        <FaLock className="text-warning" />
                      </InputGroup.Text>
                      <Form.Control
                        type="password"
                        name="password"
                        placeholder={t("password")}
                        value={form.password}
                        onChange={handleChange}
                        required
                        className="border-0"
                        style={{ borderRadius: "50px" }}
                      />
                    </InputGroup>
                  </Form.Group>

                  {/* Phone */}
                  <Form.Group className="mb-3">
                    <InputGroup className="shadow-sm rounded-pill overflow-hidden">
                      <InputGroup.Text className="bg-white border-0">
                        <FaPhone className="text-warning" />
                      </InputGroup.Text>
                      <Form.Control
                        type="tel"
                        name="phone_number"
                        placeholder={t("phoneNumber")}
                        value={form.phone_number}
                        onChange={handleChange}
                        required
                        className="border-0"
                        style={{ borderRadius: "50px" }}
                      />
                    </InputGroup>
                  </Form.Group>

                  {/* Musician checkbox */}
                  <Form.Group className="mb-3">
                    <Form.Check
                      type="checkbox"
                      name="musician"
                      label={t("iAmMusician")}
                      checked={form.musician}
                      onChange={handleChange}
                      className="text-muted"
                    />
                  </Form.Group>

                  {/* Profile Picture */}
                  <Form.Group className="mb-4">
                    <Form.Label className="fw-semibold small text-muted">
                      {t("profilePicture")}
                    </Form.Label>
                    <InputGroup className="shadow-sm rounded-pill overflow-hidden">
                      <InputGroup.Text className="bg-white border-0">
                        <FaImage className="text-warning" />
                      </InputGroup.Text>
                      <Form.Control
                        type="file"
                        accept="image/*"
                        name="profile"
                        onChange={handleChange}
                        className="border-0"
                      />
                    </InputGroup>
                    {preview && (
                      <div className="text-center mt-3">
                        <Image
                          src={preview}
                          roundedCircle
                          width={80}
                          height={80}
                          className="shadow-sm border"
                        />
                      </div>
                    )}
                  </Form.Group>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    className="w-100 py-2 rounded-pill fw-bold shadow"
                    style={{
                      background: "#f4c10f",
                      border: "none",
                      color: "#1a1a1a",
                      fontSize: "1rem",
                    }}
                    disabled={isLoading}
                  >
                    {isLoading ? t("creatingAccount") : t("signUp")}
                  </Button>
                </Form>

                <p className="text-center mt-3 text-muted">
                  {t("alreadyAccount")}{" "}
                  <Link to="/login" className="fw-bold text-warning">
                    {t("login")}
                  </Link>
                </p>
              </Card>
            </motion.div>
          </Col>
        </Row>

        {/* Gradient Animation */}
        <style>{`
        @keyframes gradientMove {
          0% {background-position:0% 50%;}
          50% {background-position:100% 50%;}
          100% {background-position:0% 50%;}
        }
      `}</style>
      </Container>
    </>
  );
};

export default SignupPage;
