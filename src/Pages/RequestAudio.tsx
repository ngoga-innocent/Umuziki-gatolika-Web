import React, { useState, useEffect } from "react";
import {
  Form,
  Button,
  Spinner,
  InputGroup,
  ListGroup,
  Alert,
  ProgressBar,
} from "react-bootstrap";
import { useRequestAudioMutation } from "../services/requestAudioApi";
import { useGetSearchSongsQuery } from "../services/api";
import AudioImage from "../assets/AudioRequest.svg";
import { PDFDocument } from "pdf-lib";
import VoicePaymentOverlay from "./VoicePaymentOverlay";
import { useTranslation } from "react-i18next";

export default function VoiceRequestForm() {
  const [createRequest] = useRequestAudioMutation();
  const [showPayment, setShowPayment] = useState(false);
  const amount_per_page = 300;
  useEffect(() => {
    if (showPayment === false && localStorage.getItem("voice-paid") === "yes") {
      handleSubmit();
      localStorage.removeItem("voice-paid");
    }
  }, [showPayment]);
  const { t } = useTranslation();
  // --------------------------
  // Step & Form State
  // --------------------------
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    song_title: "",
    composer: "",
    voice_style: "",
    sheet_file: null as File | null,
  });
  const [selectedSong, setSelectedSong] = useState<any>(null);
  const [numPages, setNumPages] = useState<number | null>(null);
  const [price, setPrice] = useState<number>(0);
  const [message, setMessage] = useState<{
    type: "success" | "danger";
    text: string;
  } | null>(null);

  // --------------------------
  // Search Logic
  // --------------------------
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(searchTerm), 350);
    return () => clearTimeout(t);
  }, [searchTerm]);

  const { data: searchResults, isLoading: searchLoading } =
    useGetSearchSongsQuery(
      { query: debouncedSearch },
      { skip: debouncedSearch.length < 2 || !!selectedSong }
    );

  const noSongFound =
    debouncedSearch.length >= 2 &&
    (!searchResults || searchResults.songs.length === 0);

  // --------------------------
  // Handle PDF Pages
  // --------------------------
  const calculatePdfPages = async (file: File | Blob) => {
    try {
      const arrayBuffer = await file.arrayBuffer();
      const pdfDoc = await PDFDocument.load(arrayBuffer);
      setNumPages(pdfDoc.getPageCount());
      setPrice(pdfDoc.getPageCount() * amount_per_page);
      setFormData((prev) => ({
        ...prev,
        amount: pdfDoc.getPageCount() * amount_per_page,
        num_pages: pdfDoc.getPageCount(),
      }));
    } catch (err) {
      console.error("Failed to read PDF:", err);
      setNumPages(1);
      setPrice(200);
    }
  };

  // --------------------------
  // Change Handler
  // --------------------------
  const handleChange = async (e: React.ChangeEvent<any>) => {
    const { name, value, files } = e.target;

    if (name === "song_title") {
      setFormData((prev) => ({ ...prev, [name]: value }));
      setSearchTerm(value);
      setSelectedSong(null); // reset selected song
    }

    if (name === "voice_style") {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }

    if (name === "sheet_file" && files && files[0]) {
      const file = files[0];
      setFormData((prev) => ({ ...prev, sheet_file: file }));
      await calculatePdfPages(file);
    }

    if (name === "composer") {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  // --------------------------
  // Select Existing Song
  // --------------------------
  const handleSelectSong = async (song: any) => {
    setSelectedSong(song);
    setFormData((prev) => ({
      ...prev,
      song_title: song.name,
      composer: song.composer,
      voice_style: prev.voice_style,
      sheet_file: null,
    }));
    setSearchTerm(song.name);

    // Fetch PDF if exists
    if (song.document) {
      try {
        const res = await fetch(song.document);
        const blob = await res.blob();
        const file = new File([blob], `${song.name}.pdf`, {
          type: "application/pdf",
        });
        setFormData((prev) => ({ ...prev, sheet_file: file }));
        await calculatePdfPages(file);
      } catch (err) {
        console.error("Failed to attach PDF:", err);
        setNumPages(1);
        setPrice(amount_per_page);
      }
    } else {
      setNumPages(1);
      setPrice(amount_per_page);
    }
  };

  // --------------------------
  // Step Navigation
  // --------------------------
  const goNext = async () => {
    if (formData.sheet_file && !numPages) {
      await calculatePdfPages(formData.sheet_file);
    }
    setStep(2);
  };

  const goBack = () => {
    setStep((prev) => Math.max(prev - 1, 1));
  };

  // --------------------------
  // Submit
  // --------------------------
  const handleSubmit = async () => {
    setMessage(null);

    const data = new FormData();
    data.append("song_title", formData.song_title);
    data.append("composer", formData.composer);
    data.append("voice_style", formData.voice_style);
    if (formData.sheet_file) data.append("sheet_file", formData.sheet_file);
    if (numPages) data.append("num_pages", String(numPages));
    data.append("amount", String(price));

    const result: any = await createRequest(data);

    if (result.error) {
      setMessage({
        type: "danger",
        text: JSON.stringify(result.error.data || "Submission failed."),
      });
      return;
    }

    setMessage({
      type: "success",
      text: "Your voice request has been submitted!",
    });
    setStep(3);
  };

  return (
    <div
      className="min-vh-100 d-flex justify-content-center align-items-center p-3"
      style={{ backgroundColor: "#f8f9fa" }}
    >
      <div
        className="d-flex flex-column flex-md-row bg-white rounded shadow overflow-hidden w-100"
        style={{ maxWidth: "90vw" }}
      >
        {/* Left */}
        <div
          className="d-none d-md-flex flex-column justify-content-center align-items-center bg-light p-4"
          style={{ minWidth: "300px" }}
        >
          <img
            src={AudioImage}
            alt={t("requestVoice")}
            className="img-fluid mb-3"
            style={{ height: "35vh" }}
          />
          <h4 className="text-center fw-bold">{t("requestVoice")}</h4>
          <p className="text-center text-muted">{t("submitDetails")}</p>
        </div>

        {/* Right */}
        <div className="p-4 flex-fill">
          <h4 className="mb-3 fw-semibold">{t("requestVoice")} Wizard</h4>
          <ProgressBar now={(step / 3) * 100} className="mb-3" />
          {message && <Alert variant={message.type}>{message.text}</Alert>}

          {/* STEP 1 */}
          {step === 1 && (
            <>
              <Form.Group className="mb-3 position-relative">
                <Form.Label>{t("songTitle")}</Form.Label>
                <InputGroup>
                  <Form.Control
                    type="text"
                    name="song_title"
                    value={formData.song_title}
                    onChange={handleChange}
                    placeholder={t("songTitle")}
                    autoComplete="off"
                  />
                  {searchLoading && (
                    <Spinner
                      animation="border"
                      size="sm"
                      className="position-absolute"
                      style={{ top: "38px", right: "10px" }}
                    />
                  )}
                </InputGroup>

                {!selectedSong &&
                  debouncedSearch.length >= 2 &&
                  searchResults &&
                  searchResults?.songs?.length > 0 && (
                    <ListGroup
                      className="position-absolute w-100 shadow"
                      style={{ zIndex: 1000 }}
                    >
                      {searchResults.songs.map((song: any) => (
                        <ListGroup.Item
                          key={song.id}
                          action
                          onClick={() => handleSelectSong(song)}
                        >
                          <strong>{song.name}</strong> -{" "}
                          <small className="text-muted ms-1">
                            {song.composer}
                          </small>
                        </ListGroup.Item>
                      ))}
                    </ListGroup>
                  )}

                {noSongFound && !selectedSong && (
                  <ListGroup
                    className="position-absolute w-100 shadow"
                    style={{ zIndex: 1000 }}
                  >
                    <ListGroup.Item>{t("noMatchFound")}</ListGroup.Item>
                  </ListGroup>
                )}
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>{t("composer")}</Form.Label>
                <Form.Control
                  type="text"
                  name="composer"
                  value={formData.composer}
                  onChange={handleChange}
                  placeholder={t("composer")}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>{t("voiceStyle")}</Form.Label>
                <Form.Select
                  name="voice_style"
                  value={formData.voice_style}
                  onChange={handleChange}
                >
                  <option value="">{t("voiceStyle")}</option>
                  <option value="soprano">Soprano</option>
                  <option value="alto">Alto</option>
                  <option value="tenor">Tenor</option>
                  <option value="bass">Bass</option>
                </Form.Select>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>{t("sheetFile")} (PDF)</Form.Label>
                <Form.Control
                  type="file"
                  accept="application/pdf"
                  name="sheet_file"
                  onChange={handleChange}
                />
              </Form.Group>

              {/* PDF Preview */}
              {formData.sheet_file && (
                <div
                  className="border rounded p-2 mb-3"
                  style={{ height: "300px", overflow: "auto" }}
                >
                  <iframe
                    src={URL.createObjectURL(formData.sheet_file)}
                    width="100%"
                    height="100%"
                    title="PDF Preview"
                  />
                </div>
              )}

              <Button
                className="w-100"
                disabled={!formData.song_title || !formData.voice_style}
                onClick={goNext}
              >
                {t("next")}
              </Button>
            </>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <>
              <Alert variant="info">
                <p>
                  <strong>{t("song")}:</strong> {formData.song_title}
                </p>
                <p>
                  <strong>{t("pages")}:</strong> {numPages}
                </p>
                <p>
                  <strong>{t("totalPrice")}:</strong> {price} RWF
                </p>
              </Alert>

              <div className="d-flex gap-2">
                <Button variant="secondary" className="w-50" onClick={goBack}>
                  {t("back")}
                </Button>
                <Button className="w-50" onClick={() => setStep(3)}>
                  {t("confirm")}
                </Button>
              </div>
            </>
          )}

          {/* STEP 3 */}
          {step === 3 && (
            <>
              <Alert variant="success">
                You will be charged <strong>{price} RWF</strong> before
                submitting your request.
              </Alert>

              <div className="d-flex gap-2">
                <Button variant="secondary" className="w-50" onClick={goBack}>
                  {t("back")}
                </Button>
                <Button className="w-50" onClick={() => setShowPayment(true)}>
                  {t("proceedToPayment")}
                </Button>
              </div>
            </>
          )}
        </div>
        <VoicePaymentOverlay
          visible={showPayment}
          amount={price}
          onClose={() => setShowPayment(false)}
          onSuccess={() => {
            localStorage.setItem("voice-paid", "yes");
            setShowPayment(false);
          }}
        />
      </div>
    </div>
  );
}
