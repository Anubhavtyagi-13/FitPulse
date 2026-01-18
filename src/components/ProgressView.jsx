import { getWeekDates, getDayName } from '../utils/dateUtils'

function ProgressView({ habits }) {
  const weekDates = getWeekDates()
  const today = new Date().toISOString().split('T')[0]

  const getCompletionRate = (date) => {
    if (habits.length === 0) return 0
    const completed = habits.filter(habit => habit.completions[date]).length
    return Math.round((completed / habits.length) * 100)
  }

  const getTotalCompletions = () => {
    return habits.reduce((total, habit) => {
      return total + Object.keys(habit.completions || {}).length
    }, 0)
  }

  const getWeekCompletions = () => {
    return weekDates.reduce((total, date) => {
      return total + habits.filter(habit => habit.completions[date]).length
    }, 0)
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-white mb-6">Weekly Progress</h2>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 border border-white/30">
          <p className="text-white/80 text-sm mb-1">Total Habits</p>
          <p className="text-3xl font-bold text-white">{habits.length}</p>
        </div>
        <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 border border-white/30">
          <p className="text-white/80 text-sm mb-1">Total Completions</p>
          <p className="text-3xl font-bold text-white">{getTotalCompletions()}</p>
        </div>
        <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 border border-white/30">
          <p className="text-white/80 text-sm mb-1">This Week</p>
          <p className="text-3xl font-bold text-white">{getWeekCompletions()}</p>
        </div>
      </div>

      {/* Weekly Calendar */}
      <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
        <h3 className="text-xl font-bold text-white mb-4">Daily Completion Rate</h3>
        <div className="space-y-3">
          {weekDates.map((date) => {
            const completionRate = getCompletionRate(date)
            const isToday = date === today
            const dayName = getDayName(date)
            const dateNum = new Date(date).getDate()

            return (
              <div key={date} className="flex items-center gap-4">
                <div className="w-20 text-white font-medium">
                  <div className="text-sm">{dayName}</div>
                  <div className={`text-lg ${isToday ? 'font-bold' : ''}`}>
                    {dateNum}
                  </div>
                </div>
                <div className="flex-1 bg-white/20 rounded-full h-8 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 flex items-center justify-end pr-2 ${
                      completionRate === 100
                        ? 'bg-green-500'
                        : completionRate >= 50
                        ? 'bg-yellow-500'
                        : 'bg-red-500'
                    }`}
                    style={{ width: `${completionRate}%` }}
                  >
                    {completionRate > 10 && (
                      <span className="text-white text-xs font-semibold">
                        {completionRate}%
                      </span>
                    )}
                  </div>
                </div>
                <div className="w-16 text-right text-white text-sm font-semibold">
                  {completionRate}%
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Habit Breakdown */}
      {habits.length > 0 && (
        <div className="mt-6 bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <h3 className="text-xl font-bold text-white mb-4">Habit Breakdown</h3>
          <div className="space-y-3">
            {habits.map((habit) => {
              const weekCompletions = weekDates.filter(
                date => habit.completions[date]
              ).length
              const weekRate = Math.round((weekCompletions / 7) * 100)

              return (
                <div key={habit.id} className="flex items-center gap-4">
                  <div className="w-32 text-white font-medium truncate">
                    {habit.name}
                  </div>
                  <div className="flex-1 bg-white/20 rounded-full h-6 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${
                        weekRate === 100
                          ? 'bg-green-500'
                          : weekRate >= 50
                          ? 'bg-yellow-500'
                          : 'bg-red-500'
                      }`}
                      style={{ width: `${weekRate}%` }}
                    />
                  </div>
                  <div className="w-20 text-right text-white text-sm">
                    {weekCompletions}/7 days
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {habits.length === 0 && (
        <div className="text-center py-12 text-white/70">
          <p className="text-xl">No habits to track yet!</p>
          <p>Add some habits to see your progress here.</p>
        </div>
      )}
    </div>
  )
}

export default ProgressView

