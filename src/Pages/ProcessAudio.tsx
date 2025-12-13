import { useState } from "react";

export default function SheetUploader() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string | null | undefined>(null);

  const handleUpload = async () => {
    if (!file) return;

    setLoading(true);
    setError(null);
    setResult(null);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch("http://localhost:8000/api/", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const err = await response.json();
        setError(err.error || "Upload failed");
      } else {
        const data = await response.json();
        setResult(data);
      }
    } catch (err: any) {
      setError("Network error: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 max-w-md mx-auto bg-white shadow rounded">
      <h2 className="text-lg font-bold mb-4">Upload Sheet Music PDF</h2>
      
      <input
        type="file"
        accept=".pdf"
        onChange={(e:any) => setFile(e?.target.files[0])}
        className="mb-4"
      />

      <button
        onClick={handleUpload}
        disabled={loading}
        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        {loading ? "Processing..." : "Upload & Generate Audio"}
      </button>

      {error && <p className="text-red-600 mt-2">{error}</p>}

      {result && (
        <div className="mt-4">
          <p>
            <a href={result?.musicxml_url} target="_blank" className="text-blue-600 underline">
              Download MusicXML
            </a>
          </p>
          <p>
            <a href={result?.midi_url} target="_blank" className="text-blue-600 underline">
              Download MIDI
            </a>
          </p>
          <p className="mt-2">Listen WAV:</p>
          <audio controls src={result?.wav_url} className="w-full mt-1" />
        </div>
      )}
    </div>
  );
}
