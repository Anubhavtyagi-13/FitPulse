import { useState } from 'react'
import HabitList from './components/HabitList'
import ProgressView from './components/ProgressView'
import StreakVisualization from './components/StreakVisualization'
import { useLocalStorage } from './hooks/useLocalStorage'
import { getToday } from './utils/dateUtils'

function App() {
  const [habits, setHabits] = useLocalStorage('fitpulse-habits', [])
  const [activeTab, setActiveTab] = useState('habits')

  const addHabit = (name, type) => {
    const newHabit = {
      id: Date.now().toString(),
      name,
      type, // 'workout' or 'habit'
      createdAt: getToday(),
      completions: {},
      streak: 0,
      longestStreak: 0,
    }
    setHabits([...habits, newHabit])
  }

  const updateHabit = (id, updates) => {
    setHabits(habits.map(habit => 
      habit.id === id ? { ...habit, ...updates } : habit
    ))
  }

  const deleteHabit = (id) => {
    setHabits(habits.filter(habit => habit.id !== id))
  }

  const toggleCompletion = (habitId, date) => {
    const habit = habits.find(h => h.id === habitId)
    if (!habit) return

    const isCompleted = habit.completions[date] || false
    const newCompletions = { ...habit.completions }
    
    if (isCompleted) {
      delete newCompletions[date]
    } else {
      newCompletions[date] = true
    }

    // Calculate streak
    const streak = calculateStreak(newCompletions)
    const longestStreak = Math.max(habit.longestStreak || 0, streak)

    updateHabit(habitId, {
      completions: newCompletions,
      streak,
      longestStreak,
    })
  }

  const calculateStreak = (completions) => {
    let streak = 0
    const today = new Date()
    
    while (true) {
      const dateStr = today.toISOString().split('T')[0]
      if (completions[dateStr]) {
        streak++
        today.setDate(today.getDate() - 1)
      } else {
        break
      }
    }
    
    return streak
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-700">
      <div className="container mx-auto px-4 py-6 max-w-6xl">
        {/* Header */}
        <header className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
            💪 FitPulse
          </h1>
          <p className="text-blue-100 text-lg">Fitness & Habit Tracking</p>
        </header>

        {/* Navigation Tabs */}
        <div className="flex justify-center mb-6">
          <div className="bg-white/10 backdrop-blur-md rounded-lg p-1 flex gap-1">
            <button
              onClick={() => setActiveTab('habits')}
              className={`px-6 py-2 rounded-md font-medium transition-all ${
                activeTab === 'habits'
                  ? 'bg-white text-purple-600 shadow-lg'
                  : 'text-white hover:bg-white/20'
              }`}
            >
              Habits
            </button>
            <button
              onClick={() => setActiveTab('progress')}
              className={`px-6 py-2 rounded-md font-medium transition-all ${
                activeTab === 'progress'
                  ? 'bg-white text-purple-600 shadow-lg'
                  : 'text-white hover:bg-white/20'
              }`}
            >
              Progress
            </button>
            <button
              onClick={() => setActiveTab('streaks')}
              className={`px-6 py-2 rounded-md font-medium transition-all ${
                activeTab === 'streaks'
                  ? 'bg-white text-purple-600 shadow-lg'
                  : 'text-white hover:bg-white/20'
              }`}
            >
              Streaks
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="bg-white/10 backdrop-blur-md rounded-2xl shadow-2xl p-6 md:p-8">
          {activeTab === 'habits' && (
            <HabitList
              habits={habits}
              onAddHabit={addHabit}
              onUpdateHabit={updateHabit}
              onDeleteHabit={deleteHabit}
              onToggleCompletion={toggleCompletion}
            />
          )}
          {activeTab === 'progress' && (
            <ProgressView habits={habits} />
          )}
          {activeTab === 'streaks' && (
            <StreakVisualization habits={habits} />
          )}
        </div>

        {/* Footer */}
        <footer className="text-center mt-8 text-white/80 text-sm">
          Made by <span className="font-semibold">Anubhav Tyagi</span>
        </footer>
      </div>
    </div>
  )
}

export default App

