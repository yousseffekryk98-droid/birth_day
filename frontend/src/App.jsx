import { useState, useEffect } from 'react'
import confetti from 'canvas-confetti'
import './App.css'

function App() {
  const [showMessage, setShowMessage] = useState(false)
  const [balloonCount, setBalloonCount] = useState(0)

  useEffect(() => {
    setShowMessage(true)
  }, [])

  const triggerConfetti = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    })
  }

  const addBalloon = () => {
    setBalloonCount(balloonCount + 1)
    triggerConfetti()
  }

  const createBalloons = () => {
    return Array.from({ length: balloonCount }).map((_, i) => (
      <div key={i} className="balloon" style={{ left: `${Math.random() * 100}%` }} />
    ))
  }

  return (
    <div className="container">
      {/* Background balloons */}
      <div className="balloons-container">
        {createBalloons()}
      </div>

      {/* Main content */}
      <div className={`content ${showMessage ? 'show' : ''}`}>
        <h1 className="title">🎉 Happy Birthday 🎉</h1>
        <h2 className="subtitle">Oji! 🎂</h2>
        
        <div className="cake">
          <div className="candle"></div>
          <div className="candle-flame"></div>
        </div>

        <p className="message">
          Wishing you a day filled with joy, laughter, and amazing moments! 🌟
        </p>

        <div className="button-group">
          <button className="btn btn-primary" onClick={triggerConfetti}>
            🎊 Celebrate!
          </button>
          <button className="btn btn-secondary" onClick={addBalloon}>
            🎈 Add Balloon
          </button>
        </div>

        <div className="wishes">
          <p>✨ May all your dreams come true!</p>
          <p>🎵 Celebrate with those you love!</p>
          <p>💝 You deserve all the happiness!</p>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="stars">
        {[...Array(20)].map((_, i) => (
          <div key={i} className="star" style={{ 
            left: `${Math.random() * 100}%`, 
            top: `${Math.random() * 100}%`,
            animationDelay: `${i * 0.1}s`
          }} />
        ))}
      </div>
    </div>
  )
}

export default App
