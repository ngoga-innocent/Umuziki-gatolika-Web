import React, { useState } from "react";
import {
  Card,
  Button,
  Spinner,
  Form,
  Badge,
  Alert,
  Row,
  Col,
  OverlayTrigger,
  Tooltip,
} from "react-bootstrap";
import { ToastContainer, toast } from "react-toastify";
import {
  useGetStaffRequestsQuery,
  useUpdateStaffRequestMutation,
  useGetWalletHistoryQuery,
  useGetWalletQuery,
} from "../../services/requestAudioApi";

import type { VoiceRequest } from "../../Pages/types/voice";
import Footer from "../../components/HomepageComponents/Footer";

export default function StaffDashboard() {
  const { data, isLoading, error, refetch } = useGetStaffRequestsQuery();
  const [updateRequest, { isLoading: updating }] =
    useUpdateStaffRequestMutation();

  const [audioFiles, setAudioFiles] = useState<{ [key: number]: File | null }>(
    {}
  );
  const { data: wallet, isLoading: walletLoading } = useGetWalletQuery();
  const [updatingrequest, setUpdatingRequest] = useState<number>();
  const { data: history, isLoading: historyLoading } =
    useGetWalletHistoryQuery();

  const [showHistory, setShowHistory] = useState(false);

  const [statuses, setStatuses] = useState<{ [key: number]: string }>({});
  const [filter, setFilter] = useState<string>("all");
  const [search, setSearch] = useState("");

  const handleFileChange = (e: React.ChangeEvent<any>, id: number) => {
    if (e.target.files?.[0]) {
      setAudioFiles({ ...audioFiles, [id]: e.target.files[0] });
    }
  };
  const handleCardClick = (req: any) => {
    if (req.sheet_file) {
      window.open(req.sheet_file, "_blank");
    } else {
      alert("No sheet file available for this request.");
    }
  };
  const handleStatusChange = (
    e: React.ChangeEvent<HTMLSelectElement>,
    id: number
  ) => {
    setStatuses({ ...statuses, [id]: e.target.value });
  };

  const handleUpdate = async (id: number) => {
    const formData = new FormData();
    if (audioFiles[id]) formData.append("audio_file", audioFiles[id]);
    if (statuses[id]) formData.append("status", statuses[id]);

    try {
      const result = await updateRequest({ id, data: formData }).unwrap();

      toast.success(result?.detail || "Request updated successfully!");
      refetch();
    } catch (err: any) {
      console.log("Update Error:", err);

      let errorMessage = "An unexpected error occurred.";

      // RTK Query error parsing
      if (err?.data?.error){
        errorMessage = err.data.error;
      }
      else if (err?.data?.detail) {
        errorMessage = err.data.detail;
      } else if (typeof err?.data === "string") {
        errorMessage = err.data;
      } else if (err?.error) {
        errorMessage = err.error;
      } else if (err?.status === 500) {
        errorMessage = "Server error. Please try again.";
      }
      else if(err?.data?.non_field_errors){
        errorMessage=err?.data?.non_field_errors[0]
      }

      toast.error(errorMessage);
    }
  };

  const borderColor = (status: string) =>
    status === "completed"
      ? "#28a745"
      : status === "claimed"
      ? "#0dcaf0"
      : status === "pending"
      ? "orange"
      : "#6c757d";

  // FILTER LOGIC
  const filteredData =
    data
      ?.filter((i: VoiceRequest) =>
        filter === "all" ? true : i.status === filter
      )
      ?.filter((i: VoiceRequest) =>
        i.song_title?.toLowerCase().includes(search?.toLowerCase())
      ) || [];
      console.log("request data",filteredData)
  if (isLoading)
    return (
      <div className="text-center mt-5">
        <Spinner animation="border" />
      </div>
    );

  if (error) return <Alert variant="danger">Failed to load staff tasks.</Alert>;
  
  return (
    <div
      className=""
      style={{ backgroundColor: "#f4f5f7", minHeight: "100vh" }}
    >
      <ToastContainer position="top-right" />
      <div className="container py-5">
        {/* WALLET SECTION */}
        <Card
          className="shadow-sm mb-4"
          style={{
            borderRadius: "18px",
            overflow: "hidden",
            background: "linear-gradient(135deg, #0d6efd, #6610f2)",
            color: "white",
          }}
        >
          <Card.Body>
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <h4 className="fw-bold mb-1">Your Wallet</h4>
                <p className="opacity-75 mb-2">Earnings from completed tasks</p>

                {walletLoading ? (
                  <Spinner animation="border" size="sm" />
                ) : (
                  <h2 className="fw-bold">{wallet?.amount || 0} RWF</h2>
                )}
              </div>

              {/* View History Button */}
              <Button
                variant="light"
                onClick={() => setShowHistory(!showHistory)}
                style={{
                  borderRadius: "25px",
                  fontWeight: "600",
                  padding: "10px 20px",
                }}
              >
                {showHistory ? "Hide History" : "View History"}
              </Button>
            </div>
          </Card.Body>
        </Card>
        {showHistory && (
          <Card className="shadow-sm mb-4" style={{ borderRadius: "15px" }}>
            <Card.Body>
              <h5 className="fw-bold mb-3">📄 Transaction History</h5>

              {historyLoading ? (
                <div className="text-center">
                  <Spinner animation="border" />
                </div>
              ) : history?.length === 0 ? (
                <Alert variant="secondary">No wallet activity yet.</Alert>
              ) : (
                <div className="wallet-history-list">
                  {history &&
                    history.length > 0 &&
                    history.map((item: any) => (
                      <div
                        key={item.id}
                        className="d-flex justify-content-between align-items-center p-2 mb-2"
                        style={{
                          background: "#f8f9fa",
                          borderRadius: "10px",
                          borderLeft: "5px solid #0d6efd",
                        }}
                      >
                        <div>
                          <strong>{item.action}</strong>
                          <div className="small text-muted">
                            {new Date(item.created_at).toLocaleString()}
                          </div>
                        </div>

                        <span
                          style={{
                            fontWeight: "bold",
                            color: item.amount > 0 ? "#28a745" : "#dc3545",
                          }}
                        >
                          {item.amount > 0 ? "+" : ""}
                          {item.amount} RWF
                        </span>
                      </div>
                    ))}
                </div>
              )}
            </Card.Body>
          </Card>
        )}

        <h3 className="fw-bold mb-4">🎙 Staff Voice Task Manager</h3>

        {/* FILTER BAR */}
        {/* FILTER UI */}
        <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
          {/* Pills Filter */}
          <div className="d-flex gap-2 flex-wrap">
            {[
              { key: "all", label: "All" },
              { key: "pending", label: "Pending" },
              { key: "claimed", label: "Claimed" },
              { key: "completed", label: "Completed" },
              { key: "cancelled", label: "Cancelled" },
            ].map((f) => (
              <div
                key={f.key}
                onClick={() => setFilter(f.key)}
                style={{
                  padding: "8px 18px",
                  borderRadius: "25px",
                  cursor: "pointer",
                  fontWeight: 500,
                  backgroundColor: filter === f.key ? "#0d6efd" : "#e9ecef",
                  color: filter === f.key ? "white" : "#495057",
                  transition: "0.25s",
                }}
              >
                {f.label}
              </div>
            ))}
          </div>

          {/* Search bar */}
          <Form.Control
            style={{ width: "260px" }}
            type="text"
            placeholder="Search song title..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
          {(filteredData && filteredData.length == 0) && <Alert variant="info"> No task Yet available</Alert>}
        <Row className="g-4">
          {filteredData.map((req: VoiceRequest) => {
            const locked =
              req.status === "completed" || req.status === "cancelled";
            const selectedStatus = statuses[req.id] || req.status;

            const attemptingToComplete =
              selectedStatus === "completed" && !audioFiles[req.id];

            return (
              <Col key={req.id} xs={12} sm={6} lg={4}>
                <Card
                  className="shadow-sm"
                  style={{
                    borderRadius: "15px",
                    overflow: "hidden",
                    borderLeft: `8px solid ${borderColor(req.status)}`,
                  }}
                >
                  <div
                    style={{
                      background: "linear-gradient(45deg, #6f42c1, #3b82f6)",
                      padding: "18px",
                      color: "white",
                    }}
                  >
                    <h5 className="fw-bold mb-0">{req.song_title}</h5>
                    <small>Composer: {req.composer || "Unknown"}</small>
                    <div className="mt-3 d-flex justify-content-between align-items-center">
                      {req.sheet_file ? (
                        <span
                          onClick={() => handleCardClick(req)}
                          className="text-info font-bold hover:cursor-pointer"
                        >
                          Click card to view sheet
                        </span>
                      ) : (
                        <span className="text-muted small">No Sheet</span>
                      )}

                      <small className="text-muted">
                        {new Date(req.created_at).toLocaleString()}
                      </small>
                    </div>
                  </div>

                  <Card.Body>
                    <div className="mb-2">
                      <Badge
                        bg={
                          req.status === "pending"
                            ? "warning"
                            : req.status === "claimed"
                            ? "info"
                            : req.status === "completed"
                            ? "success"
                            : "secondary"
                        }
                      >
                        {req.status.toUpperCase()}
                      </Badge>
                    </div>

                    <p className="mb-1">
                      <strong>Style:</strong> {req.voice_style}
                    </p>
                    <p className="mb-2">
                      <strong>Price:</strong> {(req.amount * 60) / 100} RWF
                    </p>

                    {locked && (
                      <Alert variant="secondary">
                        This task is <strong>{req.status}</strong> and locked.
                      </Alert>
                    )}

                    {/* STATUS SELECT */}
                    <Form.Group className="mb-3">
                      <Form.Label>Status</Form.Label>
                      <Form.Select
                        disabled={locked}
                        value={selectedStatus}
                        onChange={(e) => handleStatusChange(e, req.id)}
                      >
                        <option value="pending">Pending</option>
                        <option value="claimed">Claimed</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                      </Form.Select>
                    </Form.Group>

                    {/* AUDIO UPLOAD */}
                    <Form.Group className="mb-3">
                      <Form.Label>Upload Audio</Form.Label>
                      <Form.Control
                        type="file"
                        accept="audio/*"
                        disabled={locked}
                        onChange={(e) => handleFileChange(e, req.id)}
                      />
                    </Form.Group>

                    {/* SUBMIT BUTTON */}
                    <OverlayTrigger
                      placement="top"
                      overlay={
                        attemptingToComplete ? (
                          <Tooltip>Upload audio before completing</Tooltip>
                        ) : (
                          <></>
                        )
                      }
                    >
                      <span className="d-block">
                        <Button
                          className="w-100"
                          disabled={locked || updating || attemptingToComplete}
                          onClick={() => {
                            setUpdatingRequest(req.id);
                            handleUpdate(req.id);
                          }}
                        >
                          {updating && updatingrequest== req.id ? (
                            <Spinner size="sm" animation="border" />
                          ) : (
                            "Save Changes"
                          )}
                        </Button>
                      </span>
                    </OverlayTrigger>
                  </Card.Body>
                </Card>
              </Col>
            );
          })}
        </Row>
      </div>
      <Footer />
    </div>
  );
}
