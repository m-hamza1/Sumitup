import "../styling/Transcript.css";
import { useEffect, useState, useRef } from "react";

function Transcript() {
  const [lectureTitle, setLectureTitle] = useState("");
  const [transcriptData, setTranscriptData] = useState([]);
  const [loading, setLoading] = useState(true);

  const videoRef = useRef(null);

  const params = new URLSearchParams(window.location.search);
  const filename = params.get("filename");

  // ⏱️ Convert "mm:ss" → seconds
  const timeToSeconds = (time) => {
    const [min, sec] = time.split(":").map(Number);
    return min * 60 + sec;
  };

  // 🎯 Jump video to timestamp
  const jumpToTime = (time) => {
    if (!videoRef.current) return;

    videoRef.current.currentTime = timeToSeconds(time);
    videoRef.current.play();
  };

  useEffect(() => {
    if (!filename) return;

    const interval = setInterval(() => {
      fetch(`http://127.0.0.1:8000/api/transcript?filename=${filename}`)
        .then((res) => {
          if (!res.ok) throw new Error("Not ready");
          return res.json();
        })
        .then((data) => {
          setLectureTitle(data.lecture_title);
          setTranscriptData(data.transcript);
          setLoading(false);
          clearInterval(interval);
        })
        .catch(() => {
          console.log("⏳ Transcript not ready yet...");
        });
    }, 3000);

    return () => clearInterval(interval);
  }, [filename]);

  return (
    <div className="lecture-page">
      {/* HEADER */}
      <header className="header">
        <div className="header-left">
          <div className="logo">
            <span className="material-symbols-outlined">graphic_eq</span>
          </div>
          <h2>SumItUp</h2>
          <span className="lecture-title">
            {lectureTitle || "Processing..."}
          </span>
        </div>

        <div className="header-right">
          <a href="#">Dashboard</a>
          <a href="#">My Library</a>
          <button className="btn-primary">Share</button>
          <button className="btn-secondary">Save</button>
          <button className="profile-btn">
            <span className="material-symbols-outlined">account_circle</span>
          </button>
        </div>
      </header>

      <div className="content-wrapper">
        {/* LEFT SIDEBAR */}
        <aside className="sidebar-left">
          <nav>
            <button className="active">
              <span className="material-symbols-outlined">description</span>
              Transcript
            </button>

            <button onClick={() => window.location.href = `/summary?filename=${filename}`}>
              <span className="material-symbols-outlined">summarize</span>
              Summary
            </button>
          </nav>
        </aside>

        {/* MAIN */}
        <main className="lecture-main">
          {/* VIDEO */}
          <div className="video-section">
            <div className="video-placeholder">
              <video
                ref={videoRef}
                src={`http://127.0.0.1:8000/uploads/${filename}`}
                controls
                style={{
                  width: "100%",
                  height: "100%",
                  borderRadius: "12px",
                }}
              />
            </div>
          </div>

          {/* TRANSCRIPT */}
          <div className="transcript-section">
            <h2>Transcript</h2>

            {loading && (
              <p style={{ opacity: 0.7 }}>⏳ Transcription in progress…</p>
            )}

            {!loading &&
              transcriptData.map((item, index) => (
                <div className="transcript-item" key={index}>
                  <span
                    className="time"
                    onClick={() => jumpToTime(item.time)}
                    title="Jump to video"
                  >
                    {item.time}
                  </span>

                  <p contentEditable>{item.text}</p>
                </div>
              ))}
          </div>
        </main>

        {/* RIGHT */}
        <aside className="sidebar-right">
          <div className="summary-card">
            <h3>
              <span className="material-symbols-outlined">auto_awesome</span>
              Chapter Summary
            </h3>

            <p>Generate summary after transcript is ready.</p>

            <button
              className="btn-view-summary"
              onClick={() => window.location.href = `/summary?filename=${filename}`}
            >
              View Summary
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default Transcript;
