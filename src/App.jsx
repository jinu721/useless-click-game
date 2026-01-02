import { useState, useEffect, useRef } from 'react'

// Funny messages for different click milestones
const MILESTONE_MESSAGES = {
  1: "Congratulations! You clicked once. Revolutionary.",
  10: "10 clicks! You're really committed to this pointless task.",
  25: "25 clicks... Are you okay? Do you need help?",
  50: "50 clicks. This is getting concerning.",
  100: "100 clicks! You've officially wasted a significant amount of time.",
  200: "200 clicks. Your dedication to meaninglessness is impressive.",
  500: "500 clicks! You should probably find a hobby.",
  1000: "1000 CLICKS! You are the master of useless clicking!",
  2000: "2000 clicks... I'm genuinely worried about you.",
  5000: "5000 CLICKS! You've transcended human logic.",
  10000: "10,000 CLICKS! You are now a clicking legend!"
}

// Random funny messages that appear during clicking
const RANDOM_MESSAGES = [
  "Why are you doing this?",
  "This button does literally nothing.",
  "You could be doing something productive right now.",
  "Click... click... click... riveting.",
  "Your mouse is getting tired.",
  "This is the definition of insanity.",
  "Achievement unlocked: Wasted Time!",
  "The button appreciates your dedication.",
  "You're really showing that button who's boss.",
  "I bet you're fun at parties.",
  "This is peak entertainment right here.",
  "Your clicking technique is flawless.",
  "The button is judging you.",
  "You've found the meaning of life: clicking.",
  "This is more addictive than it should be.",
  "You're in too deep now.",
  "The button has consumed your soul.",
  "Click responsibly.",
  "This is your life now.",
  "You can stop anytime... but you won't."
]

// Achievements system
const ACHIEVEMENTS = [
  { id: 'first_click', name: 'First Click', description: 'Click the button once', requirement: 1, emoji: '👆' },
  { id: 'getting_started', name: 'Getting Started', description: 'Click 10 times', requirement: 10, emoji: '🔟' },
  { id: 'dedicated', name: 'Dedicated Clicker', description: 'Click 50 times', requirement: 50, emoji: '💪' },
  { id: 'century', name: 'Century Club', description: 'Click 100 times', requirement: 100, emoji: '💯' },
  { id: 'addicted', name: 'Clicking Addict', description: 'Click 500 times', requirement: 500, emoji: '🤪' },
  { id: 'legend', name: 'Clicking Legend', description: 'Click 1000 times', requirement: 1000, emoji: '👑' },
  { id: 'master', name: 'Click Master', description: 'Click 2500 times', requirement: 2500, emoji: '🏆' },
  { id: 'god', name: 'Click God', description: 'Click 5000 times', requirement: 5000, emoji: '⚡' },
  { id: 'transcendent', name: 'Transcendent', description: 'Click 10000 times', requirement: 10000, emoji: '🌟' }
]

function App() {
  const [clicks, setClicks] = useState(0)
  const [totalClicks, setTotalClicks] = useState(0)
  const [message, setMessage] = useState("Click the button. It does absolutely nothing.")
  const [isAnimating, setIsAnimating] = useState(false)
  const [clicksPerSecond, setClicksPerSecond] = useState(0)
  const [sessionTime, setSessionTime] = useState(0)
  const [unlockedAchievements, setUnlockedAchievements] = useState(new Set())
  const [showAchievement, setShowAchievement] = useState(null)
  const [buttonColor, setButtonColor] = useState('bg-blue-500')
  const [buttonSize, setButtonSize] = useState('text-xl')
  const [showStats, setShowStats] = useState(false)
  const [clickHistory, setClickHistory] = useState([])
  const [isAutoClicker, setIsAutoClicker] = useState(false)
  
  const clickTimeRef = useRef([])
  const sessionStartRef = useRef(Date.now())
  const autoClickerRef = useRef(null)

  // Colors for button animation
  const colors = [
    'bg-blue-500', 'bg-red-500', 'bg-green-500', 'bg-yellow-500', 
    'bg-purple-500', 'bg-pink-500', 'bg-indigo-500', 'bg-orange-500'
  ]

  // Handle button click
  const handleClick = () => {
    const newClicks = clicks + 1
    const newTotalClicks = totalClicks + 1
    
    setClicks(newClicks)
    setTotalClicks(newTotalClicks)
    setIsAnimating(true)
    
    // Record click time for CPS calculation
    const now = Date.now()
    clickTimeRef.current.push(now)
    
    // Keep only last 10 seconds of clicks
    clickTimeRef.current = clickTimeRef.current.filter(time => now - time < 10000)
    
    // Update click history
    setClickHistory(prev => [...prev.slice(-99), { time: now, count: newTotalClicks }])
    
    // Calculate clicks per second
    const recentClicks = clickTimeRef.current.filter(time => now - time < 1000)
    setClicksPerSecond(recentClicks.length)
    
    // Change button color randomly
    setButtonColor(colors[Math.floor(Math.random() * colors.length)])
    
    // Change button size based on clicks
    if (newClicks > 1000) {
      setButtonSize('text-4xl')
    } else if (newClicks > 500) {
      setButtonSize('text-3xl')
    } else if (newClicks > 100) {
      setButtonSize('text-2xl')
    }
    
    // Check for milestone messages
    if (MILESTONE_MESSAGES[newClicks]) {
      setMessage(MILESTONE_MESSAGES[newClicks])
    } else if (newClicks % 50 === 0) {
      // Random message every 50 clicks
      const randomMsg = RANDOM_MESSAGES[Math.floor(Math.random() * RANDOM_MESSAGES.length)]
      setMessage(`${newClicks} clicks! ${randomMsg}`)
    } else if (Math.random() < 0.1) {
      // 10% chance of random message
      setMessage(RANDOM_MESSAGES[Math.floor(Math.random() * RANDOM_MESSAGES.length)])
    }
    
    // Check achievements
    ACHIEVEMENTS.forEach(achievement => {
      if (newTotalClicks >= achievement.requirement && !unlockedAchievements.has(achievement.id)) {
        setUnlockedAchievements(prev => new Set([...prev, achievement.id]))
        setShowAchievement(achievement)
        setTimeout(() => setShowAchievement(null), 3000)
      }
    })
    
    // Reset animation
    setTimeout(() => setIsAnimating(false), 150)
  }

  // Auto clicker toggle
  const toggleAutoClicker = () => {
    if (isAutoClicker) {
      clearInterval(autoClickerRef.current)
      setIsAutoClicker(false)
      setMessage("Auto-clicker disabled. Back to manual labor!")
    } else {
      autoClickerRef.current = setInterval(() => {
        handleClick()
      }, 100) // 10 clicks per second
      setIsAutoClicker(true)
      setMessage("Auto-clicker enabled! Now you're not even clicking yourself!")
    }
  }

  // Reset everything
  const resetGame = () => {
    setClicks(0)
    setTotalClicks(0)
    setMessage("Click the button. It does absolutely nothing.")
    setUnlockedAchievements(new Set())
    setClickHistory([])
    setButtonColor('bg-blue-500')
    setButtonSize('text-xl')
    clickTimeRef.current = []
    sessionStartRef.current = Date.now()
    setSessionTime(0)
    
    if (isAutoClicker) {
      clearInterval(autoClickerRef.current)
      setIsAutoClicker(false)
    }
  }

  // Session timer
  useEffect(() => {
    const timer = setInterval(() => {
      setSessionTime(Math.floor((Date.now() - sessionStartRef.current) / 1000))
    }, 1000)
    
    return () => clearInterval(timer)
  }, [])

  // Cleanup auto clicker
  useEffect(() => {
    return () => {
      if (autoClickerRef.current) {
        clearInterval(autoClickerRef.current)
      }
    }
  }, [])

  // Format time
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  // Calculate average CPS
  const averageCPS = sessionTime > 0 ? (totalClicks / sessionTime).toFixed(2) : 0

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-800 to-gray-900 flex flex-col items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-lg w-full relative overflow-hidden">
        
        {/* Achievement Notification */}
        {showAchievement && (
          <div className="absolute top-4 left-4 right-4 bg-yellow-400 text-yellow-900 p-3 rounded-lg shadow-lg z-10 animate-bounce">
            <div className="flex items-center gap-2">
              <span className="text-2xl">{showAchievement.emoji}</span>
              <div>
                <p className="font-bold">{showAchievement.name}</p>
                <p className="text-sm">{showAchievement.description}</p>
              </div>
            </div>
          </div>
        )}

        {/* Header */}
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">🖱️ Useless Click Game</h1>
          <p className="text-gray-600 text-sm">The most pointless game ever created</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-blue-100 p-3 rounded-lg text-center">
            <p className="text-sm text-blue-600 font-semibold">Session Clicks</p>
            <p className="text-2xl font-bold text-blue-800">{clicks.toLocaleString()}</p>
          </div>
          
          <div className="bg-green-100 p-3 rounded-lg text-center">
            <p className="text-sm text-green-600 font-semibold">Total Clicks</p>
            <p className="text-2xl font-bold text-green-800">{totalClicks.toLocaleString()}</p>
          </div>
          
          <div className="bg-purple-100 p-3 rounded-lg text-center">
            <p className="text-sm text-purple-600 font-semibold">Current CPS</p>
            <p className="text-xl font-bold text-purple-800">{clicksPerSecond}</p>
          </div>
          
          <div className="bg-orange-100 p-3 rounded-lg text-center">
            <p className="text-sm text-orange-600 font-semibold">Session Time</p>
            <p className="text-xl font-bold text-orange-800">{formatTime(sessionTime)}</p>
          </div>
        </div>

        {/* The Useless Button */}
        <div className="text-center mb-6">
          <button
            onClick={handleClick}
            className={`
              ${buttonColor} hover:opacity-80 text-white font-bold py-8 px-12 rounded-full 
              transition-all duration-150 transform shadow-lg
              ${isAnimating ? 'scale-95 shadow-inner' : 'hover:scale-105'}
              ${buttonSize}
            `}
          >
            CLICK ME!
          </button>
        </div>

        {/* Message */}
        <div className="text-center mb-6">
          <p className="text-lg text-gray-700 font-medium min-h-[3rem] flex items-center justify-center">
            {message}
          </p>
        </div>

        {/* Controls */}
        <div className="flex gap-2 mb-6">
          <button
            onClick={toggleAutoClicker}
            className={`flex-1 ${isAutoClicker ? 'bg-red-500 hover:bg-red-600' : 'bg-green-500 hover:bg-green-600'} text-white font-bold py-2 px-4 rounded-lg transition-colors`}
          >
            {isAutoClicker ? 'Stop Auto-Click' : 'Auto-Click'}
          </button>
          
          <button
            onClick={() => setShowStats(!showStats)}
            className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-lg transition-colors"
          >
            {showStats ? 'Hide Stats' : 'Show Stats'}
          </button>
          
          <button
            onClick={resetGame}
            className="flex-1 bg-gray-500 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded-lg transition-colors"
          >
            Reset
          </button>
        </div>

        {/* Extended Stats */}
        {showStats && (
          <div className="bg-gray-100 p-4 rounded-lg mb-6">
            <h3 className="font-bold text-gray-800 mb-3">Detailed Statistics</h3>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div>Average CPS: {averageCPS}</div>
              <div>Achievements: {unlockedAchievements.size}/{ACHIEVEMENTS.length}</div>
              <div>Best CPS: {Math.max(...clickHistory.map(() => clicksPerSecond), 0)}</div>
              <div>Wasted Time: {formatTime(sessionTime)}</div>
            </div>
          </div>
        )}

        {/* Achievements */}
        <div className="mb-6">
          <h3 className="font-bold text-gray-800 mb-3">Achievements ({unlockedAchievements.size}/{ACHIEVEMENTS.length})</h3>
          <div className="grid grid-cols-3 gap-2">
            {ACHIEVEMENTS.map(achievement => (
              <div
                key={achievement.id}
                className={`p-2 rounded-lg text-center text-xs ${
                  unlockedAchievements.has(achievement.id)
                    ? 'bg-yellow-200 text-yellow-800'
                    : 'bg-gray-200 text-gray-500'
                }`}
                title={achievement.description}
              >
                <div className="text-lg">{achievement.emoji}</div>
                <div className="font-semibold">{achievement.name}</div>
                <div>{achievement.requirement.toLocaleString()}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="text-center">
          <p className="text-gray-500 text-xs">
            🎯 Congratulations! You're playing the most pointless game ever made.<br/>
            There is no goal. There is no end. There is only clicking.
          </p>
        </div>
      </div>
    </div>
  )
}

export default App