import React, { useState } from "react";
import { Form, Button, Alert, Spinner } from "react-bootstrap";
import { useUploadTrendingSongMutation } from "../../services/uploadApi";

export default function TrendingSongForm() {
  const [link, setLink] = useState("");
  const [thumbnail, setThumbnail] = useState<File | null>(null);
  const [uploadTrendingSong, { isLoading, isSuccess, isError }] = useUploadTrendingSongMutation();

  const handleThumbnailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setThumbnail(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!link) return alert("Please enter a YouTube link");

    try {
      await uploadTrendingSong({ link, thumbnail }).unwrap();
      setLink("");
      setThumbnail(null);
    } catch (err) {
      console.error("Upload failed:", err);
    }
  };

  return (
    <Form onSubmit={handleSubmit} className="p-4 bg-light rounded shadow-sm">
      <h4 className="mb-3 text-center">Add Trending Song</h4>

      {isSuccess && <Alert variant="success">✅ Trending song added successfully!</Alert>}
      {isError && <Alert variant="danger">❌ Upload failed. Try again.</Alert>}

      <Form.Group className="mb-3">
        <Form.Label>YouTube Link</Form.Label>
        <Form.Control
          type="url"
          placeholder="Enter YouTube video link"
          value={link}
          onChange={(e) => setLink(e.target.value)}
          required
        />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Thumbnail (optional)</Form.Label>
        <Form.Control type="file" accept="image/*" onChange={handleThumbnailChange} />
      </Form.Group>

      <div className="text-center">
        <Button variant="warning" type="submit" className="px-5 rounded-pill text-white fw-bold" disabled={isLoading}>
          {isLoading ? <Spinner animation="border" size="sm" /> : "Add Trending Song"}
        </Button>
      </div>
    </Form>
  );
}
