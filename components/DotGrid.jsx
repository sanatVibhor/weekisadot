// import { useState, useEffect } from "react";

// const AVERAGE_INDIAN_LIFESPAN = 70;
// const COLS = 20;

// function getDayOfYear(date) {
//   const start = new Date(date.getFullYear(), 0, 0);
//   return Math.floor((date - start) / (1000 * 60 * 60 * 24));
// }

// function isLeapYear(year) {
//   return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
// }

// function getTotalDays(year) {
//   return isLeapYear(year) ? 366 : 365;
// }

// function calcLifePercent(birthday) {
//   const ageMs = Date.now() - new Date(birthday);
//   const ageYears = ageMs / (1000 * 60 * 60 * 24 * 365.25);
//   return Math.min(100, (ageYears / AVERAGE_INDIAN_LIFESPAN) * 100).toFixed(1);
// }

// const Dot = ({ state, index }) => {
//   const [visible, setVisible] = useState(false);

//   useEffect(() => {
//     const t = setTimeout(() => setVisible(true), index * 4);
//     return () => clearTimeout(t);
//   }, [index]);

//   if (state === "empty") return <div />;

//   const base = {
//     width: "100%",
//     aspectRatio: "1",
//     borderRadius: "50%",
//     transition: "opacity 0.3s ease, transform 0.2s ease",
//     opacity: visible ? 1 : 0,
//     transform: visible ? "scale(1)" : "scale(0.4)",
//   };

//   const styles = {
//     past: {
//       ...base,
//       background: "#e0e0e0",
//       opacity: visible ? 0.45 : 0,
//       cursor: "not-allowed",
//     },
//     today: {
//       ...base,
//       background: "transparent",
//       border: "1.5px solid #111",
//       boxShadow: "0 0 0 3px rgba(0,0,0,0.07)",
//       animation: "todayPulse 2.5s ease-in-out infinite",
//       cursor: "pointer",
//     },
//     future: {
//       ...base,
//       background: "transparent",
//       border: "1px solid #d4d4d4",
//       cursor: "default",
//     },
//     completed: {
//       ...base,
//       background: "#111",
//       cursor: "pointer",
//     },
//   };

//   return (
//     <div
//       style={styles[state]}
//       title={
//         state === "past" ? "Time gone" :
//         state === "today" ? "Today" : "Future"
//       }
//     />
//   );
// };

// const DotGrid = ({ birthday }) => {
//   const now = new Date();
//   const currentYr = now.getFullYear();
//   const [viewYear, setViewYear] = useState(currentYr);
//   const lifePercent = calcLifePercent(birthday);
//   const todayDot = getDayOfYear(now);
//   const totalDots = getTotalDays(viewYear);
//   const years = Array.from({ length: 5 }, (_, i) => currentYr - 2 + i);

//   const getDotState = (i) => {
//     if (i >= totalDots) return "empty";
//     if (viewYear < currentYr) return "past";
//     if (viewYear > currentYr) return "future";
//     if (i < todayDot - 1) return "past";
//     if (i === todayDot - 1) return "today";
//     return "future";
//   };

//   const gridSize = Math.ceil(totalDots / COLS) * COLS;
//   const daysLeft = viewYear === currentYr ? totalDots - todayDot : null;

//   return (
//     <>
//       <style>{`
//         @keyframes todayPulse {
//           0%, 100% { box-shadow: 0 0 0 3px rgba(0,0,0,0.07); }
//           50% { box-shadow: 0 0 0 7px rgba(0,0,0,0.11); }
//         }
//         .year-select {
//           appearance: none;
//           background: transparent;
//           border: none;
//           border-bottom: 1px solid #ccc;
//           font-family: 'Georgia', 'Times New Roman', serif;
//           font-size: 1.05rem;
//           color: #111;
//           padding: 4px 24px 4px 0;
//           cursor: pointer;
//           outline: none;
//         }
//         .year-select:focus { border-bottom-color: #111; }
//         .dash-icon { opacity: 0.3; cursor: pointer; transition: opacity 0.2s; }
//         .dash-icon:hover { opacity: 0.7; }
//       `}</style>

//       <div
//         className="min-h-screen flex flex-col bg-white"
//         style={{ padding: "40px 56px" }}
//       >
//         {/* Top bar */}
//         <div className="flex items-center justify-between mb-12">
//           <div className="relative" style={{ display: "inline-block" }}>
//             <select
//               className="year-select"
//               value={viewYear}
//               onChange={(e) => setViewYear(Number(e.target.value))}
//             >
//               {years.map((y) => (
//                 <option key={y} value={y}>{y}</option>
//               ))}
//             </select>
//             <div
//               className="pointer-events-none"
//               style={{ position: "absolute", right: 4, top: "50%", transform: "translateY(-50%)" }}
//             >
//               <svg width="9" height="5" viewBox="0 0 9 5" fill="none">
//                 <path d="M1 1L4.5 4L8 1" stroke="#888" strokeWidth="1.2" strokeLinecap="round" />
//               </svg>
//             </div>
//           </div>

//           <div className="dash-icon" title="Dashboard">
//             <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
//               <rect x="1" y="1" width="7" height="7" rx="1" stroke="#111" strokeWidth="1.3" />
//               <rect x="12" y="1" width="7" height="7" rx="1" stroke="#111" strokeWidth="1.3" />
//               <rect x="1" y="12" width="7" height="7" rx="1" stroke="#111" strokeWidth="1.3" />
//               <rect x="12" y="12" width="7" height="7" rx="1" stroke="#111" strokeWidth="1.3" />
//             </svg>
//           </div>
//         </div>

//         {/* Dot Grid */}
//         <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
//           <div style={{
//             display: "grid",
//             gridTemplateColumns: `repeat(${COLS}, 1fr)`,
//             gap: "8px",
//             width: "100%",
//             maxWidth: "640px",
//           }}>
//             {Array.from({ length: gridSize }, (_, i) => (
//               <Dot key={`${viewYear}-${i}`} index={i} state={getDotState(i)} />
//             ))}
//           </div>
//         </div>

//         {/* Bottom strip */}
//         <div
//           className="flex items-center justify-between mt-12"
//           style={{ borderTop: "1px solid #f0f0f0", paddingTop: "24px" }}
//         >
//           <p style={{
//             fontFamily: "system-ui, sans-serif",
//             fontSize: "11px",
//             letterSpacing: "0.2em",
//             textTransform: "uppercase",
//             color: "#bbb",
//           }}>
//             {daysLeft !== null
//               ? `${daysLeft} days remaining in ${viewYear}`
//               : viewYear < currentYr
//               ? `${viewYear} — a year fully lived`
//               : `${viewYear} — days ahead`}
//           </p>
//           <p style={{
//             fontFamily: "system-ui, sans-serif",
//             fontSize: "11px",
//             letterSpacing: "0.15em",
//             color: "#ccc",
//           }}>
//             {lifePercent}% of life lived
//           </p>
//         </div>
//       </div>
//     </>
//   );
// };

// export default DotGrid;
import { useState, useEffect } from "react";
import DotModal from "./DotModal";

const AVERAGE_INDIAN_LIFESPAN = 70;
const COLS = 20;

function getDayOfYear(date) {
  const start = new Date(date.getFullYear(), 0, 0);
  return Math.floor((date - start) / (1000 * 60 * 60 * 24));
}
function isLeapYear(year) {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}
function getTotalDays(year) {
  return isLeapYear(year) ? 366 : 365;
}
function calcLifePercent(birthday) {
  const ageMs = Date.now() - new Date(birthday);
  const ageYears = ageMs / (1000 * 60 * 60 * 24 * 365.25);
  return Math.min(100, (ageYears / AVERAGE_INDIAN_LIFESPAN) * 100).toFixed(1);
}

const Dot = ({ state, index, onClick }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), index * 4);
    return () => clearTimeout(t);
  }, [index]);

  if (state === "empty") return <div />;

  const clickable = state === "today" || state === "past" || state === "completed";

  const base = {
    width: "100%",
    aspectRatio: "1",
    borderRadius: "50%",
    transition: "opacity 0.3s ease, transform 0.2s ease",
    opacity: visible ? 1 : 0,
    transform: visible ? "scale(1)" : "scale(0.4)",
    cursor: clickable ? "pointer" : state === "past" ? "not-allowed" : "default",
  };

  const styles = {
    past: {
      ...base,
      background: "#e0e0e0",
      opacity: visible ? 0.45 : 0,
      cursor: "pointer",
    },
    today: {
      ...base,
      background: "transparent",
      border: "1.5px solid #111",
      boxShadow: "0 0 0 3px rgba(0,0,0,0.07)",
      animation: "todayPulse 2.5s ease-in-out infinite",
      cursor: "pointer",
    },
    future: {
      ...base,
      background: "transparent",
      border: "1px solid #d4d4d4",
      cursor: "default",
    },
    completed: {
      ...base,
      background: "#111",
      cursor: "pointer",
    },
  };

  return (
    <div
      style={styles[state]}
      onClick={clickable ? onClick : undefined}
      title={
        state === "past" ? "Time gone" :
        state === "today" ? "Today" :
        state === "completed" ? "Entry exists" : "Future"
      }
    />
  );
};

const DotGrid = ({ birthday }) => {
  const now = new Date();
  const currentYr = now.getFullYear();
  const [viewYear, setViewYear] = useState(currentYr);
  const [entries, setEntries] = useState({});       // { "2026-45": "text..." }
  const [selectedDot, setSelectedDot] = useState(null);

  const lifePercent = calcLifePercent(birthday);
  const todayDot = getDayOfYear(now);
  const totalDots = getTotalDays(viewYear);
  const years = Array.from({ length: 5 }, (_, i) => currentYr - 2 + i);

  const getDotState = (i) => {
    if (i >= totalDots) return "empty";
    const key = `${viewYear}-${i}`;
    if (entries[key]) return "completed";
    if (viewYear < currentYr) return "past";
    if (viewYear > currentYr) return "future";
    if (i < todayDot - 1) return "past";
    if (i === todayDot - 1) return "today";
    return "future";
  };

  const handleDotClick = (index) => {
    const state = getDotState(index);
    if (state === "future" || state === "empty") return;
    const key = `${viewYear}-${index}`;
    setSelectedDot({
      index,
      state,
      year: viewYear,
      entry: entries[key] || "",
    });
  };

  const handleSave = (index, text) => {
    const key = `${viewYear}-${index}`;
    setEntries((prev) => ({ ...prev, [key]: text }));
    setSelectedDot((prev) => prev ? { ...prev, entry: text, state: text ? "completed" : prev.state } : null);
  };

  const gridSize = Math.ceil(totalDots / COLS) * COLS;
  const daysLeft = viewYear === currentYr ? totalDots - todayDot : null;

  return (
    <>
      <style>{`
        @keyframes todayPulse {
          0%, 100% { box-shadow: 0 0 0 3px rgba(0,0,0,0.07); }
          50%       { box-shadow: 0 0 0 7px rgba(0,0,0,0.11); }
        }
        .year-select {
          appearance: none;
          background: transparent;
          border: none;
          border-bottom: 1px solid #ccc;
          font-family: 'Georgia', 'Times New Roman', serif;
          font-size: 1.05rem;
          color: #111;
          padding: 4px 24px 4px 0;
          cursor: pointer;
          outline: none;
        }
        .year-select:focus { border-bottom-color: #111; }
        .dash-icon { opacity: 0.3; cursor: pointer; transition: opacity 0.2s; }
        .dash-icon:hover { opacity: 0.7; }
      `}</style>

      <div className="min-h-screen flex flex-col bg-white" style={{ padding: "40px 56px" }}>

        {/* Top bar */}
        <div className="flex items-center justify-between mb-12">
          <div className="relative" style={{ display: "inline-block" }}>
            <select
              className="year-select"
              value={viewYear}
              onChange={(e) => setViewYear(Number(e.target.value))}
            >
              {years.map((y) => <option key={y} value={y}>{y}</option>)}
            </select>
            <div className="pointer-events-none" style={{ position: "absolute", right: 4, top: "50%", transform: "translateY(-50%)" }}>
              <svg width="9" height="5" viewBox="0 0 9 5" fill="none">
                <path d="M1 1L4.5 4L8 1" stroke="#888" strokeWidth="1.2" strokeLinecap="round" />
              </svg>
            </div>
          </div>

          <div className="dash-icon" title="Dashboard">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <rect x="1"  y="1"  width="7" height="7" rx="1" stroke="#111" strokeWidth="1.3" />
              <rect x="12" y="1"  width="7" height="7" rx="1" stroke="#111" strokeWidth="1.3" />
              <rect x="1"  y="12" width="7" height="7" rx="1" stroke="#111" strokeWidth="1.3" />
              <rect x="12" y="12" width="7" height="7" rx="1" stroke="#111" strokeWidth="1.3" />
            </svg>
          </div>
        </div>

        {/* Dot Grid */}
        <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{
            display: "grid",
            gridTemplateColumns: `repeat(${COLS}, 1fr)`,
            gap: "8px",
            width: "100%",
            maxWidth: "640px",
          }}>
            {Array.from({ length: gridSize }, (_, i) => (
              <Dot
                key={`${viewYear}-${i}`}
                index={i}
                state={getDotState(i)}
                onClick={() => handleDotClick(i)}
              />
            ))}
          </div>
        </div>

        {/* Bottom strip */}
        <div className="flex items-center justify-between mt-12" style={{ borderTop: "1px solid #f0f0f0", paddingTop: "24px" }}>
          <p style={{ fontFamily: "system-ui, sans-serif", fontSize: "11px", letterSpacing: "0.2em", textTransform: "uppercase", color: "#bbb" }}>
            {daysLeft !== null
              ? `${daysLeft} days remaining in ${viewYear}`
              : viewYear < currentYr
              ? `${viewYear} — a year fully lived`
              : `${viewYear} — days ahead`}
          </p>
          <p style={{ fontFamily: "system-ui, sans-serif", fontSize: "11px", letterSpacing: "0.15em", color: "#ccc" }}>
            {lifePercent}% of life lived
          </p>
        </div>
      </div>

      {/* Modal */}
      {selectedDot && (
        <DotModal
          dot={selectedDot}
          onClose={() => setSelectedDot(null)}
          onSave={handleSave}
        />
      )}
    </>
  );
};

export default DotGrid;