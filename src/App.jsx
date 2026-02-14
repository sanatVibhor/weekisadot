import { useState } from 'react'
import DotGrid from '../components/DotGrid'
import BirthdaySelector from '../components/BirthdaySelector'

function App() {
  const [birthday, setBirthday] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleConfirm = (bday) => {
    setLoading(true)
    setTimeout(() => {
      setBirthday(bday)
      setLoading(false)
    }, 800)
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <style>{`
          @keyframes fadePulse {
            0%, 100% { opacity: 0.4; }
            50% { opacity: 1; }
          }
        `}</style>
        <p style={{
          fontFamily: "'Georgia', 'Times New Roman', serif",
          fontSize: "1.1rem",
          color: "#aaa",
          letterSpacing: "0.05em",
          animation: "fadePulse 1.5s ease-in-out infinite",
        }}>
          Loading your year...
        </p>
      </div>
    )
  }

  if (birthday) return <DotGrid birthday={birthday} />
  return <BirthdaySelector onConfirm={handleConfirm} />
}

export default App