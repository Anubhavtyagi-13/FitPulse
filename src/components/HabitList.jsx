import { useState } from 'react'
import HabitItem from './HabitItem'
import AddHabitForm from './AddHabitForm'

function HabitList({ habits, onAddHabit, onUpdateHabit, onDeleteHabit, onToggleCompletion }) {
  const [showAddForm, setShowAddForm] = useState(false)

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-white">My Habits & Workouts</h2>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="bg-white text-purple-600 px-4 py-2 rounded-lg font-semibold hover:bg-purple-50 transition-colors shadow-lg"
        >
          {showAddForm ? 'Cancel' : '+ Add New'}
        </button>
      </div>

      {showAddForm && (
        <AddHabitForm
          onAddHabit={onAddHabit}
          onClose={() => setShowAddForm(false)}
        />
      )}

      {habits.length === 0 ? (
        <div className="text-center py-12 text-white/70">
          <p className="text-xl mb-2">No habits yet!</p>
          <p>Click "Add New" to start tracking your fitness journey.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {habits.map(habit => (
            <HabitItem
              key={habit.id}
              habit={habit}
              onUpdate={onUpdateHabit}
              onDelete={onDeleteHabit}
              onToggleCompletion={onToggleCompletion}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default HabitList

