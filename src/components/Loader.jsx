import React from "react";

// Simple loader component that uses the .loader-spinner CSS defined in index.css
export default function Loader() {
  return (
    <div className="flex items-center justify-center min-h-[200px]">
      <div className="loader-spinner" />
    </div>
  );
}
