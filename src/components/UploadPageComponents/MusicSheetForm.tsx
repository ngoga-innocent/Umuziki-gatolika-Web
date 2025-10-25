import React, { useState } from "react";
import { Form, Button, Spinner, Alert, Row, Col } from "react-bootstrap";
import {
  useGetSongCategoriesQuery,
  useGetSongTypesQuery,
  useUploadDocumentMutation,
} from "../../services/uploadApi";

const MusicSheetForm: React.FC = () => {
  const { data: categories = [], isLoading: loadingCategories } =
    useGetSongCategoriesQuery();
  const { data: types = [], isLoading: loadingTypes } = useGetSongTypesQuery();
  const [uploadDocument, { isLoading, isSuccess, isError }] =
    useUploadDocumentMutation();

  const [name, setName] = useState("");
  const [composer, setComposer] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [file, setFile] = useState<File | null>(null);
  console.log(categories, types);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!file || !selectedCategory || !selectedType || !name || !composer) {
      alert("Please fill all fields!");
      return;
    }

    const formData = new FormData();
    formData.append("name", name);
    formData.append("composer", composer);
    formData.append("part", selectedCategory);
    formData.append("category", selectedType);
    formData.append("document", file);

    try {
      const res = await uploadDocument(formData).unwrap(); // ✅ unwrap ensures proper error handling
      console.log("Upload response:", res);
      alert("Uploaded successfully!");
    } catch (err) {
      console.error("Upload failed:", err);
      alert("Upload failed, check console for details.");
    }
  };

  return (
    <Form onSubmit={handleSubmit} className="p-4 bg-light rounded shadow-sm">
      <h4 className="mb-3 text-center text-dark fw-bold">Upload Music Sheet</h4>

      {isSuccess && <Alert variant="success">✅ Uploaded successfully!</Alert>}
      {isError && <Alert variant="danger">❌ Upload failed. Try again.</Alert>}

      <Row>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>Song Name</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter song title"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </Form.Group>
        </Col>

        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>Composer</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter composer name"
              value={composer}
              onChange={(e) => setComposer(e.target.value)}
              required
            />
          </Form.Group>
        </Col>
      </Row>

      <Row>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>Song Category</Form.Label>
            <Form.Select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              disabled={loadingCategories}
              required
            >
              <option value="">Select Category</option>
              {categories?.categories?.map((cat: any) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </Form.Select>
          </Form.Group>
        </Col>

        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>Song Season / Type</Form.Label>
            <Form.Select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              disabled={loadingTypes}
              required
            >
              <option value="">Select Type</option>
              {types?.types?.map((type: any) => (
                <option key={type.id} value={type.id}>
                  {type.name} — {type.season}
                </option>
              ))}
            </Form.Select>
          </Form.Group>
        </Col>
      </Row>

      <Form.Group className="mb-4">
        <Form.Label>Upload PDF File</Form.Label>
        <Form.Control
          type="file"
          accept=".pdf"
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setFile(e.target.files?.[0] || null)
          }
          required
        />
        {file && (
          <small className="text-muted d-block mt-1">
            Selected: {file.name} ({(file.size / 1024).toFixed(1)} KB)
          </small>
        )}
      </Form.Group>

      <div className="text-center">
        <Button
          size="lg"
          type="submit"
          variant="warning"
          disabled={isLoading}
          className="px-4 text-dark fw-bold"
          style={{ backgroundColor: "#FFD700", border: "none" }}
        >
          {isLoading ? <Spinner animation="border" size="sm" /> : "Upload"}
        </Button>
      </div>
    </Form>
  );
};

export default MusicSheetForm;
