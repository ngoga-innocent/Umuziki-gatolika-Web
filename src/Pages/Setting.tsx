import React, { useState, useEffect, useContext } from "react";
import { Container, Row, Col, Card, Form, Button } from "react-bootstrap";
import { motion } from "framer-motion";
import {
  FaMoon,
  FaLanguage,
  FaBell,
  FaUserCog,
  FaSave,
  FaCheckCircle,
} from "react-icons/fa";
import { useTranslation } from "react-i18next";
import { AppContext } from "../utils/AppContext";
import { Helmet } from "react-helmet-async";

const SettingsPage: React.FC = () => {
  const { theme, setTheme, language, setLanguage } = useContext(AppContext);
  const { t } = useTranslation();

  const [notifications, setNotifications] = useState<boolean>(true);
  const [saving, setSaving] = useState<boolean>(false);

  // Load notification preference
  useEffect(() => {
    const storedNotif = localStorage.getItem("notifications");
    if (storedNotif) setNotifications(storedNotif === "true");
  }, []);

  const handleSave = () => {
    setSaving(true);
    localStorage.setItem("notifications", notifications.toString());
    setTimeout(() => setSaving(false), 1200);
  };

  const darkMode = theme === "dark";

  return (
    <>
    <Helmet>
        <title>{t("settings")}</title>
        <meta name="description" content="User settings page" />
        <link rel="canonical" href="https://umuzikigatolika.com/settings" />
        
    </Helmet>
      <Container
        className={`py-5 ${
          darkMode ? "bg-dark text-white" : "bg-light text-dark"
        }`}
      >
        <motion.h2
          className="fw-bold text-center mb-5"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
        >
          {t("settings")}
        </motion.h2>

        <Row className="justify-content-center g-4">
          {/* Theme Section */}
          <Col md={6} lg={5}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card
                className={`shadow-sm border-0 ${
                  darkMode ? "bg-dark text-white" : "bg-white"
                }`}
              >
                <Card.Body className="d-flex align-items-center justify-content-between">
                  <div>
                    <h5>
                      <FaMoon className="me-2 text-warning" />
                      {t("theme")}
                    </h5>
                    <p className="text-muted small mb-0">{t("switchTheme")}</p>
                  </div>
                  <Form.Check
                    type="switch"
                    id="dark-mode-switch"
                    checked={darkMode}
                    onChange={(e) =>
                      setTheme(e.target.checked ? "dark" : "light")
                    }
                  />
                </Card.Body>
              </Card>
            </motion.div>
          </Col>

          {/* Language Section */}
          <Col md={6} lg={5}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Card
                className={`shadow-sm border-0 ${
                  darkMode ? "bg-dark text-white" : "bg-white"
                }`}
              >
                <Card.Body className="d-flex align-items-center justify-content-between">
                  <div>
                    <h5>
                      <FaLanguage className="me-2 text-warning" />
                      {t("language")}
                    </h5>
                    <p className="text-muted small mb-0">
                      {t("chooseLanguage")}
                    </p>
                  </div>
                  <Form.Select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="w-50"
                  >
                    <option value="en">English 🇬🇧</option>
                    <option value="rw">Kinyarwanda 🇷🇼</option>
                    <option value="fr">Français 🇫🇷</option>
                  </Form.Select>
                </Card.Body>
              </Card>
            </motion.div>
          </Col>

          {/* Notifications */}
          <Col md={6} lg={5}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card
                className={`shadow-sm border-0 ${
                  darkMode ? "bg-dark text-white" : "bg-white"
                }`}
              >
                <Card.Body className="d-flex align-items-center justify-content-between">
                  <div>
                    <h5>
                      <FaBell className="me-2 text-warning" />
                      {t("notifications")}
                    </h5>
                    <p className="text-muted small mb-0">
                      {t("receiveUpdates")}
                    </p>
                  </div>
                  <Form.Check
                    type="switch"
                    id="notif-switch"
                    checked={notifications}
                    onChange={(e) => setNotifications(e.target.checked)}
                  />
                </Card.Body>
              </Card>
            </motion.div>
          </Col>

          {/* Account Section */}
          <Col md={6} lg={5}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card
                className={`shadow-sm border-0 ${
                  darkMode ? "bg-dark text-white" : "bg-white"
                }`}
              >
                <Card.Body>
                  <h5>
                    <FaUserCog className="me-2 text-warning" />
                    {t("account")}
                  </h5>
                  <Form.Group className="mt-3">
                    <Form.Label>Email</Form.Label>
                    <Form.Control
                      type="email"
                      placeholder="example@email.com"
                      disabled
                    />
                  </Form.Group>
                  <Form.Group className="mt-3">
                    <Form.Label>Password</Form.Label>
                    <Form.Control type="password" placeholder="••••••••" />
                  </Form.Group>
                </Card.Body>
              </Card>
            </motion.div>
          </Col>
        </Row>

        {/* Save Button */}
        <div className="text-center mt-5">
          <motion.div whileTap={{ scale: 0.95 }}>
            <Button
              variant="warning"
              className="text-white px-5 py-2 fw-semibold shadow-lg"
              onClick={handleSave}
              disabled={saving}
            >
              {saving ? t("saving") : t("saveChanges")}{" "}
              <FaSave className="ms-2" />
            </Button>
          </motion.div>

          {saving && (
            <motion.div
              className="mt-3 text-success d-flex justify-content-center align-items-center gap-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <FaCheckCircle />
              <span>{t("saved")}</span>
            </motion.div>
          )}
        </div>
      </Container>
    </>
  );
};

export default SettingsPage;
