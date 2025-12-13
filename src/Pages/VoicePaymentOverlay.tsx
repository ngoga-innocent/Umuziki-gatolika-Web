import  { useState } from "react";
import {
  Form,
  Button,
  Spinner,
  InputGroup,
  Alert,
  Modal,
} from "react-bootstrap";
import axios from "axios";
import url from "../../url";
import { FaMobileAlt, FaLock } from "react-icons/fa";

interface Props {
  visible: boolean;
  amount: number;
  onSuccess: () => void;
  onClose: () => void;
}

export default function VoicePaymentOverlay({
  visible,
  amount,
  onSuccess,
  onClose,
}: Props) {
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const handlePayment = async (e: any) => {
    e.preventDefault();
    setMessage(null);

    if (phone.length < 9) {
      setMessage("Please enter a valid phone number");
      return;
    }

    try {
      setLoading(true);
      const token = localStorage.getItem("token");

      const res = await axios.post(
        `${url}/payments/`,
        { amount, phone_number: phone },
        {
          headers: { Authorization: `Token ${token}` },
        }
      );

      if (!res.data.reference_key) {
        setMessage("Payment initiation failed. Try again.");
        setLoading(false);
        return;
      }

      // Poll for payment result
      const intervalId = setInterval(async () => {
        const resp = await axios.post(`${url}/payments/checkpayment/`, {
          reference_key: res.data.reference_key,
        });

        if (resp.data.completed) {
          clearInterval(intervalId);
          setLoading(false);
          onSuccess(); // notify parent
        } else if (resp.data.failed) {
          clearInterval(intervalId);
          setLoading(false);
          setMessage("Payment failed. Try again.");
        }
      }, 4000);
    } catch (err) {
      console.error(err);
      setMessage("Payment request failed.");
      setLoading(false);
    }
  };

  return (
    <Modal show={visible} onHide={onClose} centered backdrop="static">
      <Modal.Header closeButton>
        <Modal.Title>Complete Payment</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        {message && <Alert variant="danger">{message}</Alert>}

        <Alert variant="info">
          You are about to pay <strong>{amount} RWF</strong> to submit your
          voice request.
        </Alert>

        <Form onSubmit={handlePayment}>
          <Form.Group>
            <Form.Label>Phone Number</Form.Label>
            <InputGroup>
              <InputGroup.Text>
                <FaMobileAlt />
              </InputGroup.Text>
              <Form.Control
                type="tel"
                placeholder="07xxxxxxxx"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </InputGroup>
          </Form.Group>

          <Button
            type="submit"
            className="w-100 mt-3"
            disabled={loading}
          >
            {loading ? <Spinner size="sm" /> : `Pay ${amount} RWF`}
          </Button>

          <div className="mt-3 text-center text-muted small">
            <FaLock /> Secure payment by Paypack
          </div>
        </Form>
      </Modal.Body>
    </Modal>
  );
}
