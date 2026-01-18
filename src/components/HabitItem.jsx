import { useState } from 'react'
import { getToday, getWeekDates } from '../utils/dateUtils'

function HabitItem({ habit, onUpdate, onDelete, onToggleCompletion }) {
  const [isEditing, setIsEditing] = useState(false)
  const [editName, setEditName] = useState(habit.name)
  const weekDates = getWeekDates()
  const today = getToday()

  const handleSave = () => {
    if (editName.trim()) {
      onUpdate(habit.id, { name: editName.trim() })
      setIsEditing(false)
    }
  }

  const handleCancel = () => {
    setEditName(habit.name)
    setIsEditing(false)
  }

  const completionCount = Object.keys(habit.completions || {}).length

  return (
    <div className="bg-white rounded-xl p-6 shadow-lg border border-white/20">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          {isEditing ? (
            <div className="flex gap-2">
              <input
                type="text"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                className="flex-1 px-3 py-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                autoFocus
              />
              <button
                onClick={handleSave}
                className="px-3 py-1 bg-green-500 text-white rounded-lg hover:bg-green-600 text-sm"
              >
                Save
              </button>
              <button
                onClick={handleCancel}
                className="px-3 py-1 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 text-sm"
              >
                Cancel
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <h3 className="text-xl font-bold text-gray-800">{habit.name}</h3>
              <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                habit.type === 'workout' 
                  ? 'bg-orange-100 text-orange-700' 
                  : 'bg-blue-100 text-blue-700'
              }`}>
                {habit.type}
              </span>
            </div>
          )}
        </div>
        {!isEditing && (
          <div className="flex gap-2">
            <button
              onClick={() => setIsEditing(true)}
              className="text-gray-600 hover:text-purple-600 transition-colors"
              title="Edit"
            >
              ✏️
            </button>
            <button
              onClick={() => onDelete(habit.id)}
              className="text-gray-600 hover:text-red-600 transition-colors"
              title="Delete"
            >
              🗑️
            </button>
          </div>
        )}
      </div>

      {/* Stats */}
      <div className="flex gap-4 mb-4 text-sm">
        <div className="text-gray-600">
          <span className="font-semibold">Completed:</span> {completionCount} days
        </div>
        <div className="text-gray-600">
          <span className="font-semibold">Current Streak:</span> {habit.streak || 0} days 🔥
        </div>
        {habit.longestStreak > 0 && (
          <div className="text-gray-600">
            <span className="font-semibold">Best:</span> {habit.longestStreak} days
          </div>
        )}
      </div>

      {/* Weekly View */}
      <div>
        <p className="text-sm font-semibold text-gray-700 mb-2">This Week</p>
        <div className="flex gap-2 flex-wrap">
          {weekDates.map((date) => {
            const isCompleted = habit.completions[date] || false
            const isToday = date === today
            const isPast = date < today
            
            return (
              <button
                key={date}
                onClick={() => onToggleCompletion(habit.id, date)}
                disabled={!isPast && !isToday}
                className={`w-10 h-10 rounded-lg font-semibold text-sm transition-all ${
                  isCompleted
                    ? 'bg-green-500 text-white shadow-md'
                    : isToday
                    ? 'bg-purple-200 text-purple-700 border-2 border-purple-500'
                    : isPast
                    ? 'bg-gray-200 text-gray-500 hover:bg-gray-300'
                    : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                }`}
                title={date}
              >
                {isCompleted ? '✓' : new Date(date).getDate()}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default HabitItem

