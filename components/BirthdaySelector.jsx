import { useState } from "react";

const BirthdaySelector = ({ onConfirm }) => {
  const [day, setDay] = useState("");
  const [month, setMonth] = useState("");
  const [year, setYear] = useState("");

  const days = Array.from({ length: 31 }, (_, i) =>
    String(i + 1).padStart(2, "0")
  );
  const months = [
    { value: "01", label: "January" },
    { value: "02", label: "February" },
    { value: "03", label: "March" },
    { value: "04", label: "April" },
    { value: "05", label: "May" },
    { value: "06", label: "June" },
    { value: "07", label: "July" },
    { value: "08", label: "August" },
    { value: "09", label: "September" },
    { value: "10", label: "October" },
    { value: "11", label: "November" },
    { value: "12", label: "December" },
  ];
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 100 }, (_, i) =>
    String(currentYear - i)
  );

  const handleSubmit = () => {
    if (!day || !month || !year) {
      alert("Please select your complete birthday.");
      return;
    }
    const birthday = `${year}-${month}-${day}`;
    console.log("Your year grid is loading...");
    console.log("Birthday:", new Date(birthday).toDateString());
    const ageYears = (Date.now() - new Date(birthday)) / (1000 * 60 * 60 * 24 * 365.25);
    console.log(`You have lived approximately ${((ageYears / 70) * 100).toFixed(1)}% of an average Indian life.`);
    onConfirm(birthday);
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-white">
      <div
        className="w-full flex flex-col justify-center"
        style={{
          maxWidth: "860px",
          margin: "0 48px",
          minHeight: "70vh",
          padding: "72px 64px",
        }}
      >
        <h1
          className="text-black whitespace-nowrap mb-16"
          style={{
            fontFamily: "'Georgia', 'Times New Roman', serif",
            fontSize: "clamp(2rem, 4.5vw, 3.8rem)",
            fontWeight: 400,
            letterSpacing: "-0.02em",
            lineHeight: 1,
          }}
        >
          Select your birthday
        </h1>

        <div className="flex flex-row gap-8 mb-16">
          {[
            {
              label: "Day",
              value: day,
              setter: setDay,
              options: days.map((d) => ({ value: d, label: d })),
            },
            {
              label: "Month",
              value: month,
              setter: setMonth,
              options: months,
            },
            {
              label: "Year",
              value: year,
              setter: setYear,
              options: years.map((y) => ({ value: y, label: y })),
            },
          ].map(({ label, value, setter, options }) => (
            <div key={label} className="flex flex-col gap-3" style={{ flex: 1 }}>
              <label
                className="text-xs uppercase tracking-[0.3em] text-gray-400"
                style={{ fontFamily: "system-ui, sans-serif", fontSize: "11px" }}
              >
                {label}
              </label>
              <div className="relative">
                <select
                  value={value}
                  onChange={(e) => setter(e.target.value)}
                  className="w-full appearance-none cursor-pointer focus:outline-none transition-all duration-200"
                  style={{
                    fontFamily: "'Georgia', 'Times New Roman', serif",
                    fontSize: "1.15rem",
                    fontWeight: 400,
                    color: value ? "#111" : "#aaa",
                    background: "transparent",
                    border: "none",
                    borderBottom: "1.5px solid #d1d1d1",
                    borderRadius: 0,
                    padding: "12px 32px 12px 0",
                    letterSpacing: "0.01em",
                  }}
                  onFocus={(e) => (e.target.style.borderBottomColor = "#111")}
                  onBlur={(e) => (e.target.style.borderBottomColor = "#d1d1d1")}
                >
                  <option value="" disabled>—</option>
                  {options.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                <div className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2">
                  <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
                    <path d="M1 1L5 5L9 1" stroke="#999" strokeWidth="1.3" strokeLinecap="round" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center" style={{ marginTop: "32px" }}>
          <button
            onClick={handleSubmit}
            className="transition-all duration-300 cursor-pointer"
            style={{
              fontFamily: "system-ui, sans-serif",
              fontSize: "12px",
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              background: "#111",
              color: "#fff",
              border: "1.5px solid #111",
              padding: "18px 64px",
              fontWeight: 500,
            }}
            onMouseEnter={(e) => { e.target.style.background = "#fff"; e.target.style.color = "#111"; }}
            onMouseLeave={(e) => { e.target.style.background = "#111"; e.target.style.color = "#fff"; }}
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
};

export default BirthdaySelector;