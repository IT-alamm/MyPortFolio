import React from "react";

const Resume = () => {
  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h2>My Resume</h2>

    

      {/* Download Button */}
      <a href="/resume1.pdf" download>
        <button
          style={{
            padding: "10px 20px",
            fontSize: "16px",
            borderRadius: "6px",
            backgroundColor: "#007bff",
            color: "#fff",
            border: "none",
            cursor: "pointer"
          }}
        >
          Download Resume
        </button>
      </a>
    </div>
  );
};

export default Resume;
