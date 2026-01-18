# 💪 FitPulse - Fitness & Habit Tracker

A beautiful, modern React.js application for tracking daily workouts and healthy habits. Built with a focus on usability, clean design, and mobile-first responsiveness.

## ✨ Features

- **Add Daily Habits or Workouts** - Create and manage your fitness routines
- **Track Completion Status** - Mark habits as complete for any day
- **Weekly Progress View** - Visualize your progress with completion rates
- **Streak Visualization** - Track and celebrate your streaks with a leaderboard
- **LocalStorage Persistence** - All data is saved locally in your browser
- **Mobile-First UI** - Fully responsive design that works on all devices
- **Beautiful Design** - Modern gradient UI with smooth animations

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## 🛠️ Tech Stack

- **React 18** - Functional components with hooks
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **LocalStorage** - Client-side data persistence

## 📱 Features Breakdown

### Habits Tab
- Add new habits or workouts
- Edit habit names
- Delete habits
- Weekly calendar view for each habit
- Track completions by clicking on dates
- View current streak and best streak

### Progress Tab
- Overview statistics (total habits, completions, weekly progress)
- Daily completion rate visualization
- Habit breakdown with weekly progress bars

### Streaks Tab
- Streak leaderboard sorted by current streak
- Visual progress bars showing streak progress
- Motivational messages based on streak length
- Statistics: active streaks, average streak, longest streak

## 🎨 Design Features

- Gradient background with purple/blue theme
- Glassmorphism effects with backdrop blur
- Smooth transitions and animations
- Color-coded progress indicators
- Emoji-based streak indicators
- Mobile-responsive layout

## 📝 Data Structure

Habits are stored in localStorage with the following structure:

```javascript
{
  id: string,
  name: string,
  type: 'habit' | 'workout',
  createdAt: string (YYYY-MM-DD),
  completions: {
    [date: string]: boolean
  },
  streak: number,
  longestStreak: number
}
```

## 🔧 Customization

You can customize the color scheme by editing `tailwind.config.js` and modifying the theme colors.

## 📄 License

This project is open source and available for personal use.

---

**Made by Anubhav Tyagi**

