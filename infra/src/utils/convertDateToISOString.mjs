const convertDateToISOString = (date) => {
  const dateObject = new Date(date);
  const UTCDateObject = new Date(
    dateObject.getTime() - dateObject.getTimezoneOffset() * 60000,
  );
  const UTCDateString = UTCDateObject.toISOString().split("T")[0];

  return UTCDateString;
};

export default convertDateToISOString;
