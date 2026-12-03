function convertToDate(date) {
  if (!date) return "";
  const newDate = new Date(date);
  return newDate.toLocaleString();
}

export default convertToDate;
