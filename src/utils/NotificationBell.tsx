import { useState, useEffect } from "react";
import { Bell } from "react-bootstrap-icons";
import {
  useGetNotificationQuery,
  useReadNotificationMutation,
} from "../services/requestAudioApi";
import { Spinner, Card, Badge, Button } from "react-bootstrap";
import { useSelector } from "react-redux";
import type { RootState } from "../store";
import { useNavigate } from "react-router-dom";
import {requestPermission} from '../App'
export default function NotificationBell() {
  const { data, isLoading, isError, refetch } = useGetNotificationQuery();

  const [open, setOpen] = useState(false);
  const [hasNew, setHasNew] = useState(false);
  const { user } = useSelector((state: RootState) => state.auth);
  const unreadCount = data?.filter((n: any) => !n.read).length ?? 0;
  const navigate = useNavigate();
  const [readNotification] = useReadNotificationMutation();

  const handleMarkAsRead = async (id: number) => {
    try {
      await readNotification({ id }).unwrap();
      refetch(); // refresh the list
    } catch (err) {
      console.error("Failed to mark notification as read", err);
    }
  };

  // Trigger attention animation if there are unread notifications
  useEffect(() => {
    if (unreadCount > 0) {
      setHasNew(true);
      const timer = setTimeout(() => setHasNew(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [unreadCount]);

  const toggleOpen = () => {
    requestPermission();
    setOpen(!open)};

  if (isError) return null;

  return (
    <div
      style={{ position: "fixed", bottom: "20px", right: "20px", zIndex: 1050 }}
    >
      <Button
        variant="danger"
        onClick={toggleOpen}
        style={{
          position: "relative",
          borderRadius: "50%",
          padding: "0.5rem 0.6rem",
          animation: hasNew ? "bounce 0.6s" : "none",
        }}
      >
        <Bell size={28} />

        <Badge
          bg={unreadCount > 0 ? "danger" : "secondary"}
          pill
          style={{
            position: "absolute",
            top: "-5px",
            right: "-5px",
            fontSize: "0.7rem",
          }}
        >
          {unreadCount}
        </Badge>
      </Button>

      {open && (
        <Card
          style={{
            width: "300px",
            maxHeight: "400px",
            overflowY: "auto",
            marginTop: "10px",
            animation: "slideDown 0.3s ease",
          }}
        >
          <Card.Header className="fw-bold">Notifications</Card.Header>
          <Card.Body className="p-2">
            {isLoading ? (
              <div className="text-center py-3">
                <Spinner animation="border" size="sm" />
              </div>
            ) : data && data.length > 0 ? (
              data.map((notification: any) => (
                <Card
                  key={notification.id}
                  className={`mb-2 ${!notification.read ? "bg-light" : ""}`}
                  style={{ cursor: "pointer" }}
                  onClick={() => {
                    handleMarkAsRead(notification.id);
                    user?.is_staff
                      ? navigate("requests")
                      : navigate("myrequest");
                  }}
                >
                  <Card.Body className="py-2 px-3">
                    <small>{notification.message}</small>
                    <div className="text-muted" style={{ fontSize: "0.7rem" }}>
                      {new Date(notification.created_at).toLocaleString()}
                    </div>
                  </Card.Body>
                </Card>
              ))
            ) : (
              <div className="text-center text-muted py-3">
                No notifications
              </div>
            )}
          </Card.Body>
        </Card>
      )}

      {/* Animations */}
      <style>
        {`
          @keyframes bounce {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-6px); }
          }

          @keyframes slideDown {
            0% { transform: translateY(-10px); opacity: 0; }
            100% { transform: translateY(0); opacity: 1; }
          }
        `}
      </style>
    </div>
  );
}
