import React, { useState } from "react";
import axios from "axios";

export default function ExifTool() {
  const [image, setImage] = useState(null);
  const [metadata, setMetadata] = useState("");
  const [scanned, setScanned] = useState(false);
  const [loading, setLoading] = useState(false);

  // Image selection
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setScanned(false);
      setMetadata("");
    }
  };

  // Drag drop
  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) {
      setImage(file);
      setScanned(false);
      setMetadata("");
    }
  };

  const handleDragOver = (e) => e.preventDefault();

  // Scan EXIF metadata
  const scanMetadata = async () => {
    if (!image) return alert("Please upload an image first");

    const formData = new FormData();
    formData.append("image", image);

    try {
      setLoading(true);
      const res = await axios.post("http://localhost:5000/api/exif", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setMetadata(res.data);
      setScanned(true);
    } catch (err) {
      setMetadata("⚠️ Error reading metadata");
      setScanned(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen px-6 pt-28 pb-12 bg-[#090d1a] text-white">
      <div className="flex flex-col gap-12 mx-auto max-w-7xl md:flex-row">

        {/* Upload Box */}
        <div
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          className="bg-[#0f1528] border border-white/10 rounded-xl p-6 w-full md:w-96 h-[420px] 
          flex flex-col justify-center items-center text-center hover:border-indigo-500/40 
          transition-all cursor-pointer"
        >
          {!image ? (
            <label className="flex flex-col items-center cursor-pointer">
              <div className="mb-3 text-5xl text-indigo-400">📤</div>

              <p className="text-sm text-gray-400">
                Drag & Drop or Click to Upload Image
              </p>

              <input
                type="file"
                onChange={handleFileChange}
                className="hidden"
                accept="image/*"
              />
            </label>
          ) : (
            <>
              <img
                src={URL.createObjectURL(image)}
                alt="preview"
                className="object-contain w-full rounded-lg h-60"
              />

              <button
                onClick={scanMetadata}
                className="px-5 py-2 mt-6 font-semibold text-white transition bg-indigo-500 rounded-lg hover:bg-indigo-600"
              >
                {loading ? "Scanning..." : "Scan Metadata"}
              </button>
            </>
          )}
        </div>

        {/* Metadata Output */}
        <div
          className={`flex-1 bg-[#0f1528] border rounded-xl p-8 relative transition-all duration-300 ${
            scanned
              ? "border-green-400 shadow-[0_0_18px_3px_rgba(0,255,0,0.18)]"
              : "border-white/10"
          }`}
        >
          {/* GREEN GLOW behind */}
          {scanned && (
            <div className="absolute inset-0 rounded-xl bg-green-500/20 blur-2xl -z-10"></div>
          )}

          <h2 className="mb-5 text-2xl font-bold text-indigo-400">
            EXIF Metadata Output
          </h2>

          {!scanned ? (
            <p className="text-gray-400">
              Upload an image and click <b>Scan Metadata</b> to view EXIF information.
            </p>
          ) : (
            <pre
              className="bg-black/30 border border-white/10 p-4 rounded-lg text-gray-300 
              text-sm max-h-[420px] overflow-y-auto whitespace-pre-wrap"
            >
              {typeof metadata === "string"
                ? metadata
                : JSON.stringify(metadata, null, 2)}
            </pre>
          )}
        </div>
      </div>
    </div>
  );
}
