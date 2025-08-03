export const isToday = (date: Date): boolean => {
  const today = new Date();
  return date.toDateString() === today.toDateString();
};

export const isYesterday = (date: Date): boolean => {
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  return date.toDateString() === yesterday.toDateString();
};

export const getDaysDifference = (date1: Date, date2: Date): number => {
  const diffTime = Math.abs(date2.getTime() - date1.getTime());
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
};

export const formatDate = (date: Date): string => {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

export const getStreakDays = (dates: Date[]): number => {
  if (dates.length === 0) return 0;
  
  const sortedDates = dates
    .map(date => date.toDateString())
    .filter((date, index, arr) => arr.indexOf(date) === index)
    .sort((a, b) => new Date(b).getTime() - new Date(a).getTime());
  
  let streak = 0;
  const today = new Date().toDateString();
  const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000).toDateString();
  
  for (let i = 0; i < sortedDates.length; i++) {
    const currentDate = sortedDates[i];
    
    if (i === 0) {
      if (currentDate === today || currentDate === yesterday) {
        streak = 1;
      } else {
        break;
      }
    } else {
      const prevDate = new Date(sortedDates[i - 1]);
      const currDate = new Date(currentDate);
      const daysDiff = getDaysDifference(prevDate, currDate);
      
      if (daysDiff === 1) {
        streak++;
      } else {
        break;
      }
    }
  }
  
  return streak;
};