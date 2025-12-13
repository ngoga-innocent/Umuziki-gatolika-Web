import React, { useState, useContext } from "react";
import {
  Navbar as RBNavbar,
  Nav,
  Container,
  Image,
  Dropdown,
  Button,
  Offcanvas,
} from "react-bootstrap";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  FaHome,
  FaCloudUploadAlt,
  FaUsers,
  FaMusic,
  FaBars,
  FaMoon,
  FaSun,
 
  FaFileAudio,
 
  
  FaRegGrinSquintTears,
} from "react-icons/fa";
import { useTranslation } from "react-i18next";
import { logout } from "../services/Slices/AuthSlice";
import type { RootState, AppDispatch } from "../store";
import { AppContext } from "../utils/AppContext";
import NotificationBell from "../utils/NotificationBell";

const Navbar: React.FC = () => {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const auth = useSelector((state: RootState) => state.auth);
  const { theme, setTheme } = useContext(AppContext);
  const [showSidebar, setShowSidebar] = useState(false);

  const navItems = [
  { name: t("home"), path: "/", icon: <FaHome /> },
  { name: t("sheets"), path: "/sheets", icon: <FaMusic /> },

  auth?.user?.is_staff
    ? { name: t("requests"), path: "/requests", icon: <FaRegGrinSquintTears /> }
    : { name: t("requestAudio"), path: "/request_audio", icon: <FaFileAudio /> },

  { name: t("upload"), path: "/upload", icon: <FaCloudUploadAlt /> },
  { name: t("community"), path: "/community", icon: <FaUsers /> },
];


  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <>
      {/* ======= Desktop Navbar ======= */}
      <RBNavbar
        expand="lg"
        className="shadow-sm py-3 d-none d-lg-flex"
        fixed="top"
        bg={theme === "dark" ? "dark" : "light"}
        data-bs-theme={theme}
      >
        <Container className="justify-content-between align-items-center">
          <RBNavbar.Brand as={Link} to="/" className="fw-bold fs-4 text-warning">
            {t("appName")}
          </RBNavbar.Brand>

          <Nav className="align-items-center">
            {navItems.map((item) => (
              <Nav.Link
                as={Link}
                key={item.name}
                to={item.path}
                className={`mx-2 fw-medium ${
                  location.pathname === item.path ? "text-warning fw-semibold" : ""
                }`}
              >
                {item.name}
              </Nav.Link>
            ))}

            {/* Language Selector */}
            <Dropdown align="end" className="mx-2">
              <Dropdown.Toggle
                variant={theme === "dark" ? "secondary" : "light"}
                className="border-0"
              >
                🌐 {i18n.language.toUpperCase()}
              </Dropdown.Toggle>
              <Dropdown.Menu>
                {["en", "rw", "fr"].map((lang) => (
                  <Dropdown.Item
                    key={lang}
                    onClick={() => i18n.changeLanguage(lang)}
                  >
                    {lang.toUpperCase()}
                  </Dropdown.Item>
                ))}
              </Dropdown.Menu>
            </Dropdown>

            {/* Theme toggle */}
            <Button
              variant="outline-secondary"
              className="mx-2"
              onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            >
              {theme === "light" ? <FaMoon /> : <FaSun />}
            </Button>
              <NotificationBell />
            {/* Auth */}
            {auth.token ? (
              <Dropdown align="end">
                <Dropdown.Toggle
                  variant="light"
                  id="dropdown-user"
                  className="d-flex align-items-center border-0 bg-transparent"
                >
                  <Image
                    src={auth.user?.profile || "/default-avatar.png"}
                    roundedCircle
                    width={35}
                    height={35}
                    className="me-2"
                  />
                  <span>{auth.user?.username}</span>
                </Dropdown.Toggle>
                <Dropdown.Menu>
                  <Dropdown.Item as={Link} to="/profile">
                    {t("profile")}
                  </Dropdown.Item>
                  <Dropdown.Item as={Link} to="/myrequest">
                    {t("AudioRequests")}
                  </Dropdown.Item>
                  <Dropdown.Item as={Link} to="/settings">
                    {t("settings")}
                  </Dropdown.Item>
                  <Dropdown.Divider />
                  <Dropdown.Item onClick={handleLogout}>
                    {t("logout")}
                  </Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            ) : (
              <>
                <Nav.Link
                  as={Link}
                  to="/login"
                  className="btn btn-outline-primary me-2"
                >
                  {t("login")}
                </Nav.Link>
                <Nav.Link
                  as={Link}
                  to="/signup"
                  className="btn btn-primary text-white"
                >
                  {t("signup")}
                </Nav.Link>
              </>
            )}
          </Nav>
        </Container>
      </RBNavbar>

      {/* ======= Mobile Top Bar ======= */}
      <div
        className="d-lg-none d-flex flex-row justify-content-between align-items-center px-3 py-2 shadow-sm fixed-top"
        style={{
          background: theme === "dark" ? "var(--bg-dark)" : "var(--bg-light)",
          color: theme === "dark" ? "#fff" : "#121212",
          zIndex: 1100,
        }}
      >
        {/* Left: Menu */}
        <Button
          variant="link"
          className="p-0 text-reset"
          onClick={() => setShowSidebar(true)}
        >
          <FaBars size={22} />
        </Button>
         <NotificationBell />
        {/* Center: Brand */}
        <Link
          to="/"
          className="fw-bold text-warning text-decoration-none "
        >
          {t("appName")}
        </Link>

        {/* Right: Auth */}
        {auth.token ? (
          <Dropdown align="end">
            <Dropdown.Toggle
              variant="link"
              className="p-0 border-0 text-reset d-flex align-items-center"
            >
              <Image
                src={auth.user?.profile || "/default-avatar.png"}
                roundedCircle
                width={32}
                height={32}
              />
            </Dropdown.Toggle>
            <Dropdown.Menu>
              <Dropdown.Item as={Link} to="/profile">
                {t("profile")}
              </Dropdown.Item>
              <Dropdown.Item as={Link} to="/myrequest">
                    {t("AudioRequests")}
                  </Dropdown.Item>
              <Dropdown.Item as={Link} to="/settings">
                {t("settings")}
              </Dropdown.Item>
              <Dropdown.Divider />
              <Dropdown.Item onClick={handleLogout}>{t("logout")}</Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>
        ) : (
          <div className="d-flex">
            <Link
              to="/login"
              className="btn btn-sm btn-outline-primary me-2 px-3"
            >
              {t("login")}
            </Link>
            <Link to="/signup" className="btn btn-sm btn-primary px-3">
              {t("signup")}
            </Link>
          </div>
        )}
      </div>

      {/* ======= Mobile Bottom Tabs ======= */}
      <div
        className="d-lg-none fixed-bottom shadow-lg d-flex justify-content-around align-items-center py-2"
        style={{
          background: theme === "dark" ? "var(--bg-dark)" : "var(--bg-light)",
          borderTop: "1px solid rgba(0,0,0,0.1)",
          zIndex: 1099,
        }}
      >
        {navItems.map((item) => {
          const active = location.pathname === item.path;
          return (
            <Link
              key={item.name}
              to={item.path}
              className={`text-center text-decoration-none ${
                active ? "text-warning" : "text-muted"
              }`}
              style={{ flex: 1 }}
            >
              <div style={{ fontSize: "1.3rem" }}>{item.icon}</div>
              <small style={{ fontSize: "0.8rem" }}>{item.name}</small>
            </Link>
          );
        })}
      </div>

      {/* ======= Mobile Sidebar Overlay ======= */}
      <Offcanvas
        show={showSidebar}
        onHide={() => setShowSidebar(false)}
        placement="start"
        className={`custom-offcanvas text-${theme === "dark" ? "light" : "dark"} bg-${theme === "dark" ? "dark" : "light"}`}
        backdrop={true}
        scroll={false}
      >
        <Offcanvas.Header closeButton>
          <Offcanvas.Title>{t("settings")}</Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>
          <div className="mb-4">
            <h6>{t("theme")}</h6>
            <Button
              variant="outline-secondary"
              onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            >
              {theme === "light" ? (
                <>
                  <FaMoon className="me-2" /> {t("darkMode")}
                </>
              ) : (
                <>
                  <FaSun className="me-2" /> {t("lightMode")}
                </>
              )}
            </Button>
          </div>

          <div>
            <h6>{t("language")}</h6>
            {["en", "rw", "fr"].map((lang) => (
              <Button
                key={lang}
                variant="outline-primary"
                size="sm"
                className="me-2 mb-2"
                onClick={() => i18n.changeLanguage(lang)}
              >
                {lang.toUpperCase()}
              </Button>
            ))}
          </div>
        </Offcanvas.Body>
      </Offcanvas>

      {/* Custom Sidebar Overlay Fix */}
      <style>{`
        .custom-offcanvas.offcanvas {
          position: fixed !important;
          top: 0;
          left: 0;
          bottom: 0;
          z-index: 2000 !important;
          width: 280px;
          background: var(--bg-color);
          color: var(--text-color);
          box-shadow: 4px 0 16px rgba(0,0,0,0.4);
          transition: transform 0.3s ease-in-out;
        }

        .offcanvas-backdrop.show {
          opacity: 0.9 !important;
          background-color: rgba(0,0,0,0.5) !important;
          z-index: 1999 !important;
        }

        body.offcanvas-open {
          overflow: hidden;
        }
      `}</style>
    </>
  );
};

export default Navbar;
