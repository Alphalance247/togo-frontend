export const isEndTimeAfterStartTime = (
  startTime: string,
  endTime: string
): boolean => {
  const [startHours, startMinutes] = startTime.split(":").map(Number);
  const [endHours, endMinutes] = endTime.split(":").map(Number);

  if (endHours > startHours) return true;
  if (endHours === startHours && endMinutes > startMinutes) return true;
  return false;
};

export const isDateInFuture = (date: Date): boolean => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return date >= today;
};
