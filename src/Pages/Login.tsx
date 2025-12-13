import React, { useState } from "react";
import { Container, Row, Col, Card, Form, Button, InputGroup } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { FaUser, FaLock, FaGoogle, FaFacebook } from "react-icons/fa";
import { motion } from "framer-motion";
import { useLoginMutation } from "../services/AuthApi";
import type { AppDispatch } from "../store";
import { useDispatch } from "react-redux";
import { setCredentials } from "../services/Slices/AuthSlice";
import { useTranslation } from "react-i18next";
import { Helmet } from "react-helmet-async";
const LoginPage: React.FC = () => {
  const { t } = useTranslation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [login, { isLoading }] = useLoginMutation();
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      const res = await login({ username: email, password }).unwrap();
      console.log(res)
      dispatch(setCredentials({ token: res.token, user: res.user }));
      navigate("/");
    } catch (err: any) {
      setError(t("invalidCredentials"));
    }
  };

  return (
    <>
    <Helmet>
      <title>{t("login")}</title>
      <link rel="canonical" href="https://umuzikigatolika.com/login" />
      <meta property="og:title" content="Popular Catholic Songs – Umuziki Gatolika" />
        <meta property="og:description" content="Discover Catholic songs and choirs from Rwanda." />
        <meta property="og:url" content="https://umuzikigatolika.com/login" />
      <meta
        name="description"
        content={t("loginDescription")}
      />
    </Helmet>
<Container fluid className="vh-100 overflow-hidden p-0">
      {/* Animated Gradient Background */}
      <div
        className="position-absolute w-100 h-100"
        style={{
          background: "linear-gradient(135deg, #8b700eff, #ae911bff, #fff5b1)",
          backgroundSize: "400% 400%",
          animation: "gradientMove 15s ease infinite",
          zIndex: -1,
        }}
      />

      <Row className="g-0 h-100">
        {/* Left Illustration Panel */}
        <Col md={6} className="d-none d-md-flex flex-column justify-content-center align-items-center p-5">
          <motion.div initial={{ x: -50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 1 }}>
            <h1 className="text-white fw-bold mb-3" style={{ textShadow: "1px 1px 5px rgba(0,0,0,0.3)" }}>
              {t("appName")}
            </h1>
            <p className="text-light fs-5">
              {t("loginDescription")}
            </p>
          </motion.div>
        </Col>

        {/* Right Login Form */}
        <Col md={6} className="d-flex justify-content-center align-items-center">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="w-100 px-4"
            style={{ maxWidth: "450px" }}
          >
            <Card className="bg-white bg-opacity-80 backdrop-blur rounded-4 shadow-lg p-4">
              <h3 className="text-center fw-bold mb-3 text-dark">{t("welcomeBack")}</h3>
              <p className="text-center text-muted mb-4">{t("signInAccount")}</p>
              {error && <p className="text-danger text-center">{error}</p>}

              <Form onSubmit={handleLogin}>
                <Form.Group className="mb-3">
                  <InputGroup className="shadow-sm rounded-pill overflow-hidden">
                    <InputGroup.Text className="bg-white border-0">
                      <FaUser className="text-warning" />
                    </InputGroup.Text>
                    <Form.Control
                      type="text"
                      placeholder={t("emailOrUsername")}
                      value={email}
                      className="border-0"
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      style={{ borderRadius: "50px" }}
                    />
                  </InputGroup>
                </Form.Group>

                <Form.Group className="mb-3">
                  <InputGroup className="shadow-sm rounded-pill overflow-hidden">
                    <InputGroup.Text className="bg-white border-0">
                      <FaLock className="text-warning" />
                    </InputGroup.Text>
                    <Form.Control
                      type="password"
                      placeholder={t("password")}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      style={{ borderRadius: "50px" }}
                    />
                  </InputGroup>
                </Form.Group>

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
                  {isLoading ? t("loggingIn") : t("login")}
                </Button>
              </Form>

              <div className="d-flex justify-content-center align-items-center my-3">
                <div className="border-top w-50"></div>
                <span className="mx-2 text-muted small">{t("orContinueWith")}</span>
                <div className="border-top w-50"></div>
              </div>

              <div className="d-flex gap-3">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  className="btn w-50 d-flex align-items-center justify-content-center rounded-pill shadow"
                  style={{ backgroundColor: "#db4437", color: "#fff" }}
                >
                  <FaGoogle className="me-2" />
                  Google
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  className="btn w-50 d-flex align-items-center justify-content-center rounded-pill shadow"
                  style={{ backgroundColor: "#1877F2", color: "#fff" }}
                >
                  <FaFacebook className="me-2" />
                  Facebook
                </motion.button>
              </div>

              <p className="text-center mt-3 text-muted">
                {t("noAccount")}?{" "}
                <Link to="/signup" className="fw-bold text-warning">
                  {t("signUp")}
                </Link>
              </p>
            </Card>
          </motion.div>
        </Col>
      </Row>

      {/* Gradient Animation Keyframes */}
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

export default LoginPage;
