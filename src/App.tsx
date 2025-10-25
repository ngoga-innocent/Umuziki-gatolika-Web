import {
  BrowserRouter as Router,
  Routes,
  Route,
  
} from "react-router-dom";
import Navbar from "./components/Navbar";
import HomePage from "./Pages/HomePage";
import MusicSheets from "./Pages/MusicSheets";
import LoginPage from "./Pages/Login";
import SignupPage from "./Pages/Signup";
import UploadPage from "./Pages/UploadPage";
import CommunityPage from "./Pages/Community";
import ProtectedRoute from "./components/ProtectedRoute";
import { useContext, useEffect } from "react";
// import PaymentOverlay from "./components/Payment";
import ProfilePage from "./Pages/Profile";
import SettingsPage from "./Pages/Setting";
import axios from "axios";
import url from "../url";
import { AppContext } from "./utils/AppContext";
// import { header } from "framer-motion/client";

function AppContent() {
  // const [showPayment, setShowPayment] = useState(false);
  // const [paymentLoading, setPaymentLoading] = useState(false);
  // const [hasPaid, setHasPaid] = useState<boolean | null>(null);
  // const location = useLocation();
  const { theme } = useContext(AppContext);
  // ✅ Check payment from API once on mount
  useEffect(() => {
    const fetchPaymentStatus = async () => {
      const token = localStorage.getItem("token");
      // console.log(token);

      if (!token) {
        // setHasPaid(false);
        return;
      }
      // setPaymentLoading(true);
      try {
        const res = await axios.get(`${url}/payments/checkdevicepaid`, {
          headers: {
            Authorization: `Token ${token}`,
          },
        });
        // console.log("Payment status response:", res.data);
        const paidStatus = res.data.paid === true || res.data.paid === "true";
        // setHasPaid(paidStatus);
        localStorage.setItem("hasPaid", paidStatus ? "true" : "false");
        // setPaymentLoading(false);
      } catch (error) {
        console.error("Payment check failed:", error);
        // setHasPaid(false);
        // setPaymentLoading(false);
      }
    };
    fetchPaymentStatus();
  }, []);
  useEffect(() => {
    document.body.setAttribute("data-theme", theme);
  }, [theme]);

  // ✅ Watch route changes
  // useEffect(() => {
  //   if (hasPaid === null) return; // still loading
  //   const onSheetsPage = location.pathname === "/sheets";
  //   const paid = localStorage.getItem("hasPaid") === "true";
  //   setShowPayment(onSheetsPage && !paid);
  // }, [location.pathname, hasPaid]);

  

  return (
    <>
      <Navbar />

      <div
        className="main-content"
        // style={{
        //   filter: localStorage.g ? "blur(6px)" : "none",
        //   pointerEvents: showPayment ? "none" : "auto",
        //   opacity: showPayment ? 0.5 : 1,
        //   transition: "all 0.3s ease",
        //   minHeight: "calc(100vh - 80px)",
        // }}
      >
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/upload" element={<UploadPage />} />
          <Route path="/community" element={<CommunityPage />} />
          <Route path="/sheets" element={<MusicSheets />} />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <ProfilePage />
              </ProtectedRoute>
            }
          />
        </Routes>
      </div>

      {/* {showPayment && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            zIndex: 9999,
          }}
        >
          <PaymentOverlay
            isLoading={paymentLoading}
            visible={showPayment}
            onPay={handlePayment}
          />
        </div>
      )} */}
    </>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
