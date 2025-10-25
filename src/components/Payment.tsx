import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Form, Button, InputGroup, Row, Col, Spinner } from "react-bootstrap";
import axios from "axios";
import url from "../../url";
import {
  FaLock,
  FaMobileAlt,
  FaCheckCircle,
  FaMusic,
  FaMoneyBillWave,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";

interface PaymentOverlayProps {
  visible: boolean;
}

const PaymentOverlay: React.FC<PaymentOverlayProps> = ({ visible }) => {
  const [amount, setAmount] = useState<number>(100);
  const [phone, setPhone] = useState<string>("");
  const [paymentLoading, setPaymentLoading] = useState<boolean>(false);
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.trim().length < 9) {
      alert("Please enter a valid phone number.");
      return;
    }
    handlePayment(amount, phone);
  };

  const handleCancel = () => {
    navigate("/");
  };

  const handlePayment = async (amount: number, phone: string) => {
    setPaymentLoading(true);
    try {
      const token = localStorage.getItem("token");
      const result = await axios.post(
        `${url}/payments/`,
        { amount, phone_number: phone },
        {
          headers: { Authorization: `Token ${token}` },
        }
      );

      if (!result.data.reference_key) {
        alert("Payment initiation failed. Please try again.");
        setPaymentLoading(false);
        return;
      }

      const intervalId = setInterval(async () => {
        const res = await axios.post(`${url}/payments/checkpayment/`, {
          reference_key: result.data.reference_key,
        });

        if (res.data.completed) {
          clearInterval(intervalId);
          localStorage.setItem("hasPaid", "true");
          alert("✅ Payment successful! You can now access all music sheets.");
          setPaymentLoading(false);
          window.location.reload();
        } else if (res.data.failed) {
          clearInterval(intervalId);
          alert("❌ Payment failed. Please try again.");
          setPaymentLoading(false);
        }
      }, 5000);
    } catch (error) {
      console.error("Payment initiation error:", error);
      alert("❌ Payment request failed. Please try again.");
      setPaymentLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[9999] d-flex align-items-center justify-content-center p-3 payment-overlay"
          style={{
            background:
              "linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(255,242,200,0.9) 100%)",
            backdropFilter: "blur(12px)",
            height: "100vh",
            width: "100vw",
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          <motion.div
            className="bg-white bg-opacity-90 rounded-4 shadow-lg overflow-hidden w-100"
            style={{ maxWidth: "850px" }}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Row className="g-0">
              {/* Left Illustration */}
              <Col
                md={6}
                className="d-none d-md-flex flex-column justify-content-center align-items-center text-center text-dark p-5"
                style={{
                  background:
                    "linear-gradient(135deg, #fef8dc 0%, #ffefb0 50%, #ffe77a 100%)",
                }}
              >
                <FaMusic size={60} className="text-warning mb-3" />
                <h2 className="fw-bold text-dark mb-3">
                  Support Catholic Music
                </h2>
                <p className="text-muted mb-4 px-3">
                  Join the faithful in spreading harmony and praise. Your small
                  support helps grow Catholic choirs across Rwanda and beyond.
                </p>
                <div className="text-center">
                  <FaLock className="text-warning" />{" "}
                  <span className="small text-muted">
                    Payments secured by <strong>Paypack Rwanda</strong>
                  </span>
                </div>
              </Col>

              {/* Right Form */}
              <Col xs={12} md={6} className="bg-white p-4 p-md-5">
                <div className="text-center mb-4">
                  <FaLock size={40} className="text-warning mb-2" />
                  <h4 className="fw-bold">Unlock Full Access</h4>
                  <p className="text-muted small mb-0">
                    Make a one-time payment to continue enjoying Umuziki
                    Gatorika.
                  </p>
                </div>

                <Form onSubmit={handleSubmit}>
                  <Form.Group className="mb-3 text-start">
                    <Form.Label className="fw-semibold">
                      Choose Amount{" "}
                      <FaMoneyBillWave className="text-success ms-1" />
                    </Form.Label>
                    <div className="d-flex gap-2 justify-content-between">
                      {[100, 200, 500].map((value) => (
                        <Button
                          key={value}
                          variant={
                            amount === value ? "warning" : "outline-warning"
                          }
                          className="flex-fill rounded-3 fw-semibold"
                          onClick={() => setAmount(value)}
                        >
                          {value} RWF
                        </Button>
                      ))}
                    </div>
                  </Form.Group>

                  <Form.Group className="mb-4 text-start">
                    <Form.Label className="fw-semibold">Phone Number</Form.Label>
                    <InputGroup>
                      <InputGroup.Text>
                        <FaMobileAlt />
                      </InputGroup.Text>
                      <Form.Control
                        type="tel"
                        placeholder="e.g. 0781234567"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        required
                      />
                    </InputGroup>
                  </Form.Group>

                  <Button
                    disabled={!amount || !phone || paymentLoading}
                    type="submit"
                    variant="warning"
                    className="w-100 fw-bold text-dark py-2 rounded-3 shadow-sm"
                  >
                    {paymentLoading ? (
                      <>
                        <Spinner size="sm" />
                        <span className="ms-2">Processing...</span>
                      </>
                    ) : (
                      `Pay ${amount} RWF`
                    )}
                  </Button>

                  <Button
                    type="button"
                    variant="outline-secondary"
                    className="w-100 fw-semibold mt-3 rounded-3"
                    onClick={handleCancel}
                  >
                    Cancel & Go Back
                  </Button>

                  <div className="mt-4 text-muted small d-flex justify-content-center align-items-center gap-2">
                    <FaCheckCircle className="text-success" />
                    <span>Secure payment powered by Paypack Rwanda</span>
                  </div>
                </Form>
              </Col>
            </Row>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PaymentOverlay;
