export const isEndTimeAfterStartTime = (
  startTime,
  endTime
) => {
  const [startHours, startMinutes] = startTime.split(":").map(Number);
  const [endHours, endMinutes] = endTime.split(":").map(Number);

  if (endHours > startHours) return true;
  if (endHours === startHours && endMinutes > startMinutes) return true;
  return false;
};

export const isDateInFuture = (date) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return date >= today;
};

export const formatTime = (time) => {
  const [hours, minutes] = time.split(":").map(Number);
  let formattedHours = hours % 12;
  formattedHours = formattedHours === 0 ? 12 : formattedHours;
  return `${formattedHours.toString().padStart(2, "0")}:${minutes
    .toString()
    .padStart(2, "0")}`;
};

export const getTimePeriod = (time) => {
  const hour = parseInt(time.split(":")[0]);
  return hour >= 12 ? "PM" : "AM";
};
