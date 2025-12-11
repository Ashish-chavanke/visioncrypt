import React, { useState } from "react";

export default function VisionStegoScanner() {
  const [file, setFile] = useState(null);
  const [scanResult, setScanResult] = useState(null);
  const [riskLevel, setRiskLevel] = useState(null);

  const handleUpload = (e) => {
    setFile(e.target.files[0]);
  };

  const fakeScan = () => {
    // Temporary scan simulation (replace with backend later)
    const risk = Math.random();

    if (risk > 0.75) {
      setRiskLevel("high");
      setScanResult("Hidden payload strongly detected! Extra data signatures found.");
    } else if (risk > 0.35) {
      setRiskLevel("medium");
      setScanResult("Suspicious pixel noise patterns detected. Possible steganography.");
    } else {
      setRiskLevel("low");
      setScanResult("No hidden data detected. Image appears clean.");
    }
  };

  const getRiskColor = () => {
    if (riskLevel === "high") return "bg-red-600";
    if (riskLevel === "medium") return "bg-yellow-500 text-black";
    return "bg-green-600";
  };

  return (
    <div className="w-full min-h-screen bg-[#0a0f1c] text-white px-8 py-20">
      <div className="max-w-4xl mx-auto bg-[#111726] p-10 rounded-2xl border border-white/10 shadow-xl">

        <h1 className="mb-4 text-3xl font-bold">Vision Stego Scanner</h1>
        <p className="mb-8 text-gray-400">
          Upload an image to detect hidden data, steganography, payloads, or abnormalities.
        </p>

        {/* Upload Box */}
        <div className="bg-[#1a2339] border-2 border-gray-600 border-dashed rounded-xl p-8 flex flex-col items-center justify-center min-h-[250px]">
          {!file ? (
            <label className="flex flex-col items-center cursor-pointer">
              <div className="text-6xl text-gray-400">+</div>
              <p className="mt-3 text-sm text-gray-400">Upload image</p>
              <input type="file" className="hidden" onChange={handleUpload} />
            </label>
          ) : (
            <p className="text-lg font-medium text-green-400">{file.name}</p>
          )}
        </div>

        {/* Scan Button */}
        <button
          onClick={fakeScan}
          disabled={!file}
          className="w-full py-3 mt-8 text-lg font-semibold bg-indigo-500 rounded-lg hover:bg-indigo-600 disabled:bg-gray-600"
        >
          Scan Image
        </button>

        {/* Result Panel */}
        {scanResult && (
          <div className="mt-10 p-6 rounded-xl bg-[#0f1528] border border-white/10">
            <div className={`px-4 py-2 rounded-lg inline-block text-sm font-semibold mb-4 ${getRiskColor()}`}>
              {riskLevel === "high"
                ? "High Risk: Hidden Data Detected"
                : riskLevel === "medium"
                ? "Moderate Risk: Suspicious Activity"
                : "Low Risk: Clean Image"}
            </div>

            <p className="text-sm leading-relaxed text-gray-300">{scanResult}</p>
          </div>
        )}
      </div>
    </div>
  );
}
