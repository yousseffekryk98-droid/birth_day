import { useState, useEffect } from 'react'
import confetti from 'canvas-confetti'
import AdminPanel from './AdminPanel'
import './App.css'

const DEFAULT_CONTENT = {
  title: '🎉 Happy Birthday 🎉',
  subtitle: 'Oji! 🎂',
  message: 'Wishing you a day filled with joy, laughter, and amazing moments! 🌟',
  button1: '🎊 Celebrate!',
  button2: '🎈 Add Balloon',
  wish1: '✨ May all your dreams come true!',
  wish2: '🎵 Celebrate with those you love!',
  wish3: '💝 You deserve all the happiness!'
}

function App() {
  const [showMessage, setShowMessage] = useState(false)
  const [balloonCount, setBalloonCount] = useState(0)
  const [showAdmin, setShowAdmin] = useState(false)
  const [content, setContent] = useState(() => {
    const saved = localStorage.getItem('birthdayContent')
    return saved ? JSON.parse(saved) : DEFAULT_CONTENT
  })
  const [candleLit, setCandleLit] = useState(true)
  const [cakeOpen, setCakeOpen] = useState(false)

  useEffect(() => {
    setShowMessage(true)
  }, [])

  // Admin panel: Press 9 to open
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.key === '9') {
        setShowAdmin(true)
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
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

  const handleSaveContent = (newContent) => {
    setContent(newContent)
    localStorage.setItem('birthdayContent', JSON.stringify(newContent))
    setShowAdmin(false)
  }

  const resetToDefault = () => {
    if (window.confirm('Are you sure you want to reset to default content?')) {
      setContent(DEFAULT_CONTENT)
      localStorage.setItem('birthdayContent', JSON.stringify(DEFAULT_CONTENT))
    }
  }

  return (
    <div className="container">
      {/* Admin Panel */}
      {showAdmin && (
        <AdminPanel 
          onClose={() => setShowAdmin(false)}
          content={content}
          onSave={handleSaveContent}
        />
      )}

      {/* Candle Toggle Button - Top Right */}
      <button 
        className={`candle-icon-btn ${candleLit ? 'lit' : 'unlit'}`}
        onClick={() => setCandleLit(!candleLit)}
        title={candleLit ? 'Blow out candle' : 'Light candle'}
      >
        {candleLit ? '🔥' : '💨'}
      </button>

      {/* Cake Toggle Button - Below Candle */}
      <button 
        className="cake-icon-btn"
        onClick={() => {
          setCakeOpen(!cakeOpen)
          triggerConfetti()
        }}
        title={cakeOpen ? 'Close cake' : 'Open cake'}
      >
        {cakeOpen ? '🎂' : '🍰'}
      </button>

      {/* Background balloons */}
      <div className="balloons-container">
        {createBalloons()}
      </div>

      {/* Main content */}
      <div className={`content ${showMessage ? 'show' : ''}`}>
        <h1 className="title">{content.title}</h1>
        <h2 className="subtitle">{content.subtitle}</h2>
        
        {cakeOpen ? (
          <div className="cake-open">
            <div className="cake-left"></div>
            <div className="cake-right"></div>
            {candleLit && <div className="candle-flame candle-flame-open"></div>}
          </div>
        ) : (
          <div className="cake">
            <div className="candle"></div>
            {candleLit && <div className="candle-flame"></div>}
          </div>
        )}

        <p className="message">
          {content.message}
        </p>

        <div className="button-group">
          <button className="btn btn-primary" onClick={triggerConfetti}>
            {content.button1}
          </button>
          <button className="btn btn-secondary" onClick={addBalloon}>
            {content.button2}
          </button>
        </div>

        <div className="wishes">
          <p>{content.wish1}</p>
          <p>{content.wish2}</p>
          <p>{content.wish3}</p>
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
