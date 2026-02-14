import { useState, useEffect } from "react";

const DotModal = ({ dot, onClose, onSave }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [text, setText] = useState(dot?.entry || "");

  // Close on Escape
  useEffect(() => {
    const handleKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  // Reset state when dot changes
  useEffect(() => {
    setText(dot?.entry || "");
    setIsEditing(false);
  }, [dot]);

  if (!dot) return null;

  const isToday = dot.state === "today";
  const isPast = dot.state === "past";
  const isFuture = dot.state === "future";

  const handleSave = () => {
    onSave(dot.index, text);
    setIsEditing(false);
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  // Format date from day-of-year index + year
  const getDotDate = () => {
    const date = new Date(dot.year, 0, dot.index + 1);
    return date.toLocaleDateString("en-IN", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const stateLabel = {
    past: "A day that has passed.",
    today: "Today.",
    future: "A day yet to come.",
    completed: "A day you showed up.",
  };

  return (
    <>
      <style>{`
        @keyframes modalIn {
          from { opacity: 0; transform: translateY(12px) scale(0.98); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes overlayIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        .modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.18);
          backdrop-filter: blur(3px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          animation: overlayIn 0.2s ease;
        }
        .modal-box {
          background: #fff;
          width: 100%;
          max-width: 480px;
          margin: 24px;
          padding: 48px 48px 40px;
          animation: modalIn 0.25s ease;
          position: relative;
        }
        .modal-textarea {
          width: 100%;
          resize: none;
          border: none;
          border-bottom: 1.5px solid #e0e0e0;
          outline: none;
          font-family: 'Georgia', 'Times New Roman', serif;
          font-size: 1rem;
          color: #111;
          line-height: 1.7;
          background: transparent;
          padding: 12px 0;
          transition: border-color 0.2s;
          min-height: 140px;
        }
        .modal-textarea:focus {
          border-bottom-color: #111;
        }
        .modal-textarea::placeholder {
          color: #ccc;
          font-style: italic;
        }
        .modal-textarea:disabled {
          color: #555;
          cursor: default;
        }
        .close-btn {
          position: absolute;
          top: 20px;
          right: 24px;
          background: none;
          border: none;
          cursor: pointer;
          opacity: 0.3;
          transition: opacity 0.2s;
          padding: 4px;
          line-height: 1;
        }
        .close-btn:hover { opacity: 0.8; }
        .action-btn {
          font-family: system-ui, sans-serif;
          font-size: 11px;
          letter-spacing: 0.25em;
          text-transform: uppercase;
          padding: 13px 36px;
          cursor: pointer;
          transition: all 0.2s ease;
          font-weight: 500;
        }
        .btn-primary {
          background: #111;
          color: #fff;
          border: 1.5px solid #111;
        }
        .btn-primary:hover {
          background: #fff;
          color: #111;
        }
        .btn-ghost {
          background: transparent;
          color: #999;
          border: 1.5px solid #e8e8e8;
        }
        .btn-ghost:hover {
          border-color: #bbb;
          color: #555;
        }
      `}</style>

      <div className="modal-overlay" onClick={handleOverlayClick}>
        <div className="modal-box">

          {/* Close */}
          <button className="close-btn" onClick={onClose}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M1 1L13 13M13 1L1 13" stroke="#111" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>

          {/* Date */}
          <p style={{
            fontFamily: "system-ui, sans-serif",
            fontSize: "10px",
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: "#bbb",
            marginBottom: "10px",
          }}>
            {getDotDate()}
          </p>

          {/* State label */}
          <h2 style={{
            fontFamily: "'Georgia', 'Times New Roman', serif",
            fontSize: "1.6rem",
            fontWeight: 400,
            color: "#111",
            marginBottom: "32px",
            letterSpacing: "-0.02em",
            lineHeight: 1.2,
          }}>
            {stateLabel[dot.state]}
          </h2>

          {/* Divider */}
          <div style={{ height: "1px", background: "#f0f0f0", marginBottom: "28px" }} />

          {/* Entry area */}
          {isFuture ? (
            <p style={{
              fontFamily: "'Georgia', 'Times New Roman', serif",
              fontSize: "0.95rem",
              color: "#ccc",
              fontStyle: "italic",
              lineHeight: 1.7,
              paddingBottom: "40px",
            }}>
              This day hasn't arrived yet.
            </p>
          ) : (
            <textarea
              className="modal-textarea"
              value={text}
              onChange={(e) => setText(e.target.value)}
              disabled={!isEditing}
              placeholder={isEditing ? "What happened today? Write anything..." : "No entry for this day."}
              rows={5}
            />
          )}

          {/* Actions */}
          {!isFuture && (
            <div style={{ display: "flex", gap: "12px", marginTop: "28px", justifyContent: "flex-end" }}>

              {/* Edit — only visible for today */}
              {isToday && !isEditing && (
                <button
                  className="action-btn btn-ghost"
                  onClick={() => setIsEditing(true)}
                >
                  Edit
                </button>
              )}

              {/* Save */}
              {isEditing && (
                <>
                  <button
                    className="action-btn btn-ghost"
                    onClick={() => { setText(dot?.entry || ""); setIsEditing(false); }}
                  >
                    Cancel
                  </button>
                  <button
                    className="action-btn btn-primary"
                    onClick={handleSave}
                  >
                    Save
                  </button>
                </>
              )}

              {/* Read-only past with no entry */}
              {isPast && !isEditing && !dot.entry && (
                <p style={{
                  fontFamily: "system-ui, sans-serif",
                  fontSize: "10px",
                  letterSpacing: "0.2em",
                  color: "#ddd",
                  textTransform: "uppercase",
                  alignSelf: "center",
                }}>
                  This day is locked.
                </p>
              )}
            </div>
          )}

        </div>
      </div>
    </>
  );
};

export default DotModal;