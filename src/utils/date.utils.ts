export const isValidDateString = (val: string | undefined): boolean => {

  if (!val) return true;
  
  const timestamp = Date.parse(val);

  return !isNaN(timestamp);
};