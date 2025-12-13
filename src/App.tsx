import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import HomePage from "./Pages/HomePage";
import MusicSheets from "./Pages/MusicSheets";
import LoginPage from "./Pages/Login";
import SignupPage from "./Pages/Signup";
import UploadPage from "./Pages/UploadPage";
import CommunityPage from "./Pages/Community";
import ProtectedRoute from "./components/ProtectedRoute";
import { useContext, useEffect, useState } from "react";
// import PaymentOverlay from "./components/Payment";
import ProfilePage from "./Pages/Profile";
import SettingsPage from "./Pages/Setting";
import axios from "axios";
import url from "../url";
import { AppContext } from "./utils/AppContext";
import ProcessAudio from "./Pages/ProcessAudio";
import RequestAudio from "./Pages/RequestAudio";
import MyVoiceRequests from "./Pages/UserRequests";
import StaffDashboard from "./Pages/Staff/Dashboard";
import AdminRoute from "./utils/AdminRoute";
// import { ToastContainer } from "react-toastify";
// import { header } from "framer-motion/client";
import { messaging, getToken } from "./utils/firebase";
import PermissionModal from "./utils/NotPermissionModal";
import { toast } from "react-toastify";

// const requestPermission = async () => {
//   try {
//     const token = await getToken(messaging, { vapidKey: "BFacwjaMeI2oQ8FC_mUnPnF8vxASMdfWjdQBTQW0ADHgnQAPlocNdpDNJNdeA17QCJ-s4usIpwc0G-8_0X8aqss" });
//     console.log("FCM Token:", token);

//     // Send token to Django backend to save it
//     // await fetch('/api/save-fcm-token/', {
//     //   method: 'POST',
//     //   headers: { 'Content-Type': 'application/json' },
//     //   body: JSON.stringify({ token }),
//     // });
//   } catch (err) {
//     console.error('Permission denied or token error', err);
//   }
// };
// import { messaging, getToken } from './firebase'; // your firebase setup

export const requestPermission = async (): Promise<
  "granted" | "denied" | "default" | "error"
> => {
  try {
    const permission = await Notification.requestPermission();
    console.log("permissions", permission);
    const logintoken = localStorage.getItem("token");
    if (permission !== "granted") {
      return permission;
    }

    const token = await getToken(messaging, {
      vapidKey:
        "BFacwjaMeI2oQ8FC_mUnPnF8vxASMdfWjdQBTQW0ADHgnQAPlocNdpDNJNdeA17QCJ-s4usIpwc0G-8_0X8aqss",
    });

    if (token) {
      await fetch(`${url}/notification/save-fcm-token/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Token ${logintoken}`,
        },
        body: JSON.stringify({ token }),
      });
    }

    return "granted";
  } catch (error) {
    console.error("Permission error:", error);
    
    
    return "error";
  }
};

function AppContent() {
  // const [showPayment, setShowPayment] = useState(false);
  // const [paymentLoading, setPaymentLoading] = useState(false);
  // const [hasPaid, setHasPaid] = useState<boolean | null>(null);
  // const location = useLocation();

  const [showPermissionModal, setShowPermissionModal] = useState(false);

  useEffect(() => {
    // Check if user already granted
    console.log(Notification.permission);
    if (Notification.permission !== "granted") {
      setShowPermissionModal(true);
    }
  }, []);
  const handleAllow = async () => {
    const result = await requestPermission();
    console.log("results", result);
    if (result === "granted") {
      setShowPermissionModal(false);
    }
    else{
      toast.error("Permission Denied please check your browser settings and Try again")
      setShowPermissionModal(false)
    }
  };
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
      <PermissionModal visible={showPermissionModal} onAllow={handleAllow} />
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
          <Route
            path="/upload"
            element={
              <ProtectedRoute>
                <UploadPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/community"
            element={
              <ProtectedRoute>
                <CommunityPage />
              </ProtectedRoute>
            }
          />
          <Route path="/sheets" element={<MusicSheets />} />
          <Route
            path="/request_audio"
            element={
              <ProtectedRoute>
                <RequestAudio />
              </ProtectedRoute>
            }
          />
          <Route
            path="/myrequest"
            element={
              <ProtectedRoute>
                <MyVoiceRequests />
              </ProtectedRoute>
            }
          />
          <Route
            path="/requests"
            element={
              <AdminRoute>
                <StaffDashboard />
              </AdminRoute>
            }
          />
          <Route path="/get_audio" element={<ProcessAudio />} />
          <Route path="/*" element={<HomePage />} />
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
