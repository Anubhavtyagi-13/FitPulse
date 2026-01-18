import { getToday } from '../utils/dateUtils'

function StreakVisualization({ habits }) {
  const today = getToday()

  const sortedHabits = [...habits].sort((a, b) => {
    const streakA = a.streak || 0
    const streakB = b.streak || 0
    return streakB - streakA
  })

  const getStreakEmoji = (streak) => {
    if (streak >= 30) return '🏆'
    if (streak >= 14) return '🔥'
    if (streak >= 7) return '⭐'
    if (streak >= 3) return '✨'
    if (streak > 0) return '💪'
    return '🌱'
  }

  const getTotalActiveStreaks = () => {
    return habits.filter(habit => (habit.streak || 0) > 0).length
  }

  const getAverageStreak = () => {
    if (habits.length === 0) return 0
    const total = habits.reduce((sum, habit) => sum + (habit.streak || 0), 0)
    return Math.round(total / habits.length)
  }

  const getLongestStreak = () => {
    if (habits.length === 0) return 0
    return Math.max(...habits.map(habit => habit.longestStreak || 0))
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-white mb-6">Streak Leaderboard</h2>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 border border-white/30">
          <p className="text-white/80 text-sm mb-1">Active Streaks</p>
          <p className="text-3xl font-bold text-white">{getTotalActiveStreaks()}</p>
        </div>
        <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 border border-white/30">
          <p className="text-white/80 text-sm mb-1">Average Streak</p>
          <p className="text-3xl font-bold text-white">{getAverageStreak()} days</p>
        </div>
        <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 border border-white/30">
          <p className="text-white/80 text-sm mb-1">Longest Streak</p>
          <p className="text-3xl font-bold text-white">{getLongestStreak()} days</p>
        </div>
      </div>

      {/* Streak List */}
      {sortedHabits.length > 0 ? (
        <div className="space-y-4">
          {sortedHabits.map((habit, index) => {
            const currentStreak = habit.streak || 0
            const longestStreak = habit.longestStreak || 0
            const completionCount = Object.keys(habit.completions || {}).length

            return (
              <div
                key={habit.id}
                className="bg-white rounded-xl p-6 shadow-lg border border-white/20"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-white font-bold text-lg">
                      {index + 1}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-800">{habit.name}</h3>
                      <span className={`text-xs px-2 py-1 rounded-full font-semibold ${
                        habit.type === 'workout' 
                          ? 'bg-orange-100 text-orange-700' 
                          : 'bg-blue-100 text-blue-700'
                      }`}>
                        {habit.type}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl mb-1">
                      {getStreakEmoji(currentStreak)}
                    </div>
                    <div className="text-2xl font-bold text-purple-600">
                      {currentStreak}
                    </div>
                    <div className="text-xs text-gray-500">days</div>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mb-4">
                  <div className="flex justify-between text-sm text-gray-600 mb-1">
                    <span>Current Streak</span>
                    <span>Best: {longestStreak} days</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-purple-500 to-blue-500 rounded-full transition-all duration-500"
                      style={{
                        width: longestStreak > 0 
                          ? `${Math.min((currentStreak / longestStreak) * 100, 100)}%` 
                          : currentStreak > 0 
                          ? '100%' 
                          : '0%'
                      }}
                    />
                  </div>
                </div>

                {/* Additional Stats */}
                <div className="flex gap-4 text-sm text-gray-600">
                  <div>
                    <span className="font-semibold">Total Completed:</span> {completionCount} days
                  </div>
                  {longestStreak > 0 && (
                    <div>
                      <span className="font-semibold">Best Streak:</span> {longestStreak} days 🏆
                    </div>
                  )}
                </div>

                {/* Streak Message */}
                {currentStreak > 0 && (
                  <div className="mt-3 p-2 bg-green-50 rounded-lg">
                    <p className="text-sm text-green-700 font-medium">
                      {currentStreak >= 30
                        ? '🏆 Amazing! You\'re a champion!'
                        : currentStreak >= 14
                        ? '🔥 Incredible streak! Keep it up!'
                        : currentStreak >= 7
                        ? '⭐ Great job! One week strong!'
                        : currentStreak >= 3
                        ? '✨ Building momentum!'
                        : '💪 Getting started! Keep going!'}
                    </p>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      ) : (
        <div className="text-center py-12 text-white/70">
          <p className="text-xl mb-2">No habits yet!</p>
          <p>Add some habits and start building streaks.</p>
        </div>
      )}
    </div>
  )
}

export default StreakVisualization

