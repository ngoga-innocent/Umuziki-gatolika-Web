import React, { useState } from "react";
import { Form, Button, Row, Col, Image, Alert, Spinner } from "react-bootstrap";
import { useUploadEventMutation } from "../../services/uploadApi";

export default function EventUploadForm() {
  const [preview, setPreview] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [thumbnail, setThumbnail] = useState<File | null>(null);

  const [uploadEvent, { isLoading, isSuccess, isError }] =
    useUploadEventMutation();

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setThumbnail(e.target.files[0]);
      setPreview(URL.createObjectURL(e.target.files[0]));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!thumbnail) return alert("Please select a file!");

    // Max size 10MB
    const MAX_SIZE = 10 * 1024 * 1024;
    if (thumbnail.size > MAX_SIZE) {
      return alert("File too large! Maximum allowed size is 10 MB.");
    }

    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("location", location);
    formData.append("date", date);
    formData.append("thumbnail", thumbnail);

    await uploadEvent(formData);
  };

  return (
    <Form onSubmit={handleSubmit}>
      {isSuccess && (
        <Alert variant="success">✅ Event uploaded successfully!</Alert>
      )}
      {isError && <Alert variant="danger">❌ Upload failed. Try again.</Alert>}

      <Row className="mb-3">
        <Col md={6}>
          <Form.Group>
            <Form.Label>Event Title</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter event title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group>
            <Form.Label>Location</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter event location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
          </Form.Group>
        </Col>
      </Row>

      <Form.Group className="mb-3">
        <Form.Label>Description</Form.Label>
        <Form.Control
          as="textarea"
          rows={3}
          placeholder="Describe your event..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </Form.Group>

      <Row className="mb-3">
        <Col md={6}>
          <Form.Group>
            <Form.Label>Date</Form.Label>
            <Form.Control
              type="datetime-local"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group>
            <Form.Label>Thumbnail</Form.Label>
            <Form.Control
              type="file"
              accept="image/*"
              onChange={handleImageChange}
            />
          </Form.Group>
        </Col>
      </Row>

      {preview && (
        <div className="text-center mb-3">
          <Image
            src={preview}
            thumbnail
            style={{ maxHeight: 180, objectFit: "cover" }}
          />
        </div>
      )}

      <div className="text-center">
        <Button
          variant="warning"
          type="submit"
          className="px-5 rounded-pill text-white fw-bold"
          disabled={isLoading}
        >
          {isLoading ? (
            <Spinner animation="border" size="sm" />
          ) : (
            "Upload Event"
          )}
        </Button>
      </div>
    </Form>
  );
}
