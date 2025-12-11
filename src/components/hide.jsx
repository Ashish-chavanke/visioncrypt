import React, { useState } from "react";

export default function Hide() {
  const [carrierImage, setCarrierImage] = useState(null);
  const [hiddenFiles, setHiddenFiles] = useState([]);
  const [hiddenText, setHiddenText] = useState("");
  const [outputVisible, setOutputVisible] = useState(true);
  const [mode, setMode] = useState("scan"); // "scan" | "hide"

  const handleCarrierUpload = (e) => {
    const file = e.target.files[0];
    setCarrierImage(file);
  };

  const handleHiddenFilesUpload = (e) => {
    const files = Array.from(e.target.files);
    setHiddenFiles(files);
  };

  return (
    <div className="w-full min-h-screen bg-[#0a0f1c] text-white px-6 py-16 md:py-20">
      <div className="max-w-6xl mx-auto mb-10 text-gray-300">
        <h2 className="text-sm font-semibold tracking-wide text-indigo-400 uppercase">
          Cybereye Stego Engine
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-gray-400 md:text-base">
          Upload an image as carrier and hide files or text inside it.
        </p>
      </div>

      <div className="max-w-6xl mx-auto p-8 bg-[#111726] shadow-2xl rounded-2xl border border-white/10">
        <h1 className="mb-3 text-3xl font-bold">Hide Data in Image</h1>
        <p className="mb-10 text-sm text-gray-400 md:text-base">
          Upload a carrier image and embed files or text inside it.
        </p>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
          {/* Upload Box */}
          <div className="bg-[#1a2339] border-2 border-gray-600 border-dashed rounded-xl p-8 flex flex-col items-center justify-center min-h-[300px]">
            {!carrierImage ? (
              <label className="flex flex-col items-center cursor-pointer">
                <div className="text-gray-400 text-7xl">+</div>
                <p className="mt-3 text-sm text-gray-400">
                  Upload carrier image (PNG, JPG, JPEG)
                </p>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleCarrierUpload}
                />
              </label>
            ) : (
              <p className="text-lg font-medium text-green-400">
                {carrierImage.name}
              </p>
            )}

            {/* Mode */}
            <div className="flex gap-4 mt-6">
              <button
                onClick={() => setMode("scan")}
                className={`px-5 py-2 rounded-lg font-semibold ${
                  mode === "scan"
                    ? "bg-blue-500 text-black"
                    : "bg-gray-700 text-gray-300"
                }`}
              >
                Scan Mode
              </button>

              <button
                onClick={() => setMode("hide")}
                className={`px-5 py-2 rounded-lg font-semibold ${
                  mode === "hide"
                    ? "bg-green-400 text-black"
                    : "bg-gray-700 text-gray-300"
                }`}
              >
                Hide Mode
              </button>
            </div>

            {/* Hidden Files Upload */}
            {carrierImage && mode === "hide" && (
              <div className="flex flex-col items-center w-full mt-6">
                <label className="flex flex-col items-center w-full cursor-pointer">
                  <p className="mb-2 text-sm text-gray-400">
                    Upload files to hide (PDF, video, audio, images, etc.)
                  </p>
                  <input
                    type="file"
                    multiple
                    className="hidden"
                    onChange={handleHiddenFilesUpload}
                  />
                  <div className="w-full px-4 py-2 text-sm text-center bg-gray-700 rounded-lg cursor-pointer hover:bg-gray-600">
                    Select Hidden Files
                  </div>
                </label>

                {/* Optional hidden text */}
                <textarea
                  value={hiddenText}
                  onChange={(e) => setHiddenText(e.target.value)}
                  placeholder="Optional text to hide..."
                  className="w-full mt-4 h-28 p-3 rounded-lg bg-[#0e1624] text-sm border border-gray-600 outline-none text-gray-300"
                ></textarea>

                <button className="px-6 py-3 mt-6 text-lg font-semibold text-black bg-green-400 hover:bg-green-500 rounded-xl">
                  Embed Data
                </button>

                {hiddenFiles.length > 0 && (
                  <div className="w-full mt-4 text-left">
                    <p className="mb-1 font-semibold text-green-400">
                      Files to Hide:
                    </p>
                    <ul className="text-gray-300">
                      {hiddenFiles.map((f, i) => (
                        <li key={i}>{f.name}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Output Panel */}
          <div className="relative bg-[#1a2339] rounded-xl p-8 min-h-[300px]">
            <button className="absolute px-4 py-1 text-sm text-black bg-gray-300 rounded-lg top-4 right-4 hover:bg-white">
              Download Report
            </button>

            <button
              onClick={() => setOutputVisible(!outputVisible)}
              className="px-3 py-1 mb-4 text-sm bg-gray-700 rounded-lg hover:bg-gray-600 w-fit"
            >
              {outputVisible ? "Hide Panel" : "Show Panel"}
            </button>

            {outputVisible && (
              <div className="bg-[#121a2c] p-4 rounded-lg h-72 overflow-y-scroll text-gray-300 text-sm">
                {mode === "scan" ? (
                  <p>Your scan output will appear here...</p>
                ) : (
                  <div>
                    <p className="mb-2 text-gray-400">Data to hide:</p>
                    <p className="text-sm text-gray-300">
                      Carrier Image:{" "}
                      {carrierImage ? carrierImage.name : "Not uploaded"}
                    </p>
                    {hiddenFiles.length > 0 && (
                      <ul className="mt-2 ml-5 text-gray-300 list-disc">
                        {hiddenFiles.map((f, i) => (
                          <li key={i}>{f.name}</li>
                        ))}
                      </ul>
                    )}
                    {hiddenText && (
                      <p className="mt-2 text-gray-300">Text: {hiddenText}</p>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
