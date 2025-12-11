import React, { useState } from "react";

export default function OsintTracker() {
  const [query, setQuery] = useState("");

  return (
    <div className="min-h-screen px-6 pt-24 pb-12 bg-[#090d1a] text-white">
      <div className="flex flex-col max-w-5xl gap-12 mx-auto">

        {/* Header */}
        <div className="text-center">
          <h1 className="mb-3 text-3xl font-bold text-indigo-300 md:text-4xl">
            🕵️ OSINT Username Tracker
          </h1>
          <p className="text-sm text-gray-400 md:text-base">
            Enter a username, domain, or website to track footprints and linked accounts across platforms.
          </p>
        </div>

        {/* Input Box */}
        <div className="flex flex-col gap-4 md:flex-row">
          <input
            type="text"
            placeholder="Enter username / website / link"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 p-4 rounded-lg bg-[#0f1528] border border-white/10 text-white outline-none placeholder-gray-400"
          />
          <button
            className="px-6 py-3 font-semibold text-white transition bg-indigo-500 rounded-lg hover:bg-indigo-600"
          >
            Search
          </button>
        </div>

        {/* Output Panel */}
        <div className="bg-[#0f1528] border border-white/10 rounded-xl p-6">
          <h2 className="mb-4 text-xl font-bold text-green-400">Results</h2>
          {!query ? (
            <p className="text-gray-400">
              Enter a username or link and click <b>Search</b> to see OSINT results here.
            </p>
          ) : (
            <div className="space-y-2 text-gray-300">
              <p>🔹 Placeholder result for: <b>{query}</b></p>
              <p>🔹 Platform: ExamplePlatform</p>
              <p>🔹 Profile link: https://example.com/{query}</p>
              <p>🔹 Status: Public</p>
              <p>🔹 Additional info: Sample data will appear here.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
