import { useState } from 'react'

function AddHabitForm({ onAddHabit, onClose }) {
  const [name, setName] = useState('')
  const [type, setType] = useState('habit')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (name.trim()) {
      onAddHabit(name.trim(), type)
      setName('')
      setType('habit')
      onClose()
    }
  }

  return (
    <div className="bg-white/20 backdrop-blur-sm rounded-xl p-6 mb-6 border border-white/30">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-white font-medium mb-2">
            Habit/Workout Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Morning Run, Drink Water, Push-ups"
            className="w-full px-4 py-2 rounded-lg bg-white/90 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white"
            autoFocus
          />
        </div>

        <div>
          <label className="block text-white font-medium mb-2">
            Type
          </label>
          <div className="flex gap-4">
            <label className="flex items-center cursor-pointer">
              <input
                type="radio"
                value="habit"
                checked={type === 'habit'}
                onChange={(e) => setType(e.target.value)}
                className="mr-2"
              />
              <span className="text-white">Habit</span>
            </label>
            <label className="flex items-center cursor-pointer">
              <input
                type="radio"
                value="workout"
                checked={type === 'workout'}
                onChange={(e) => setType(e.target.value)}
                className="mr-2"
              />
              <span className="text-white">Workout</span>
            </label>
          </div>
        </div>

        <div className="flex gap-3">
          <button
            type="submit"
            className="flex-1 bg-green-500 text-white px-6 py-2 rounded-lg font-semibold hover:bg-green-600 transition-colors shadow-lg"
          >
            Add Habit
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2 bg-white/20 text-white rounded-lg font-semibold hover:bg-white/30 transition-colors"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}

export default AddHabitForm

