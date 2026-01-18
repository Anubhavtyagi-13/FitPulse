export const formatDate = (date) => {
  return date.toISOString().split('T')[0]
}

export const getToday = () => {
  return formatDate(new Date())
}

export const getWeekDates = () => {
  const today = new Date()
  const week = []
  const startOfWeek = new Date(today)
  startOfWeek.setDate(today.getDate() - today.getDay())
  
  for (let i = 0; i < 7; i++) {
    const date = new Date(startOfWeek)
    date.setDate(startOfWeek.getDate() + i)
    week.push(formatDate(date))
  }
  return week
}

export const getDaysAgo = (days) => {
  const date = new Date()
  date.setDate(date.getDate() - days)
  return formatDate(date)
}

export const isSameDay = (date1, date2) => {
  return formatDate(new Date(date1)) === formatDate(new Date(date2))
}

export const getDayName = (dateString) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', { weekday: 'short' })
}

