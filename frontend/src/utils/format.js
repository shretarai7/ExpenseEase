// Indian Rupee formatting, e.g. 125000 -> ₹1,25,000
const currencyFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 2,
  minimumFractionDigits: 0,
});

export const formatCurrency = (value) => currencyFormatter.format(Number(value) || 0);

// Dates are stored at midnight UTC, so we always display them in UTC
// to avoid showing the previous/next day in some time zones.
export const formatDate = (value) =>
  new Date(value).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });

// Converts a date (or ISO string) to "YYYY-MM-DD" for <input type="date">.
export const toInputDate = (value = new Date()) => {
  const d = new Date(value);
  return d.toISOString().slice(0, 10);
};

// Today's date as seen by the user (local calendar day) in "YYYY-MM-DD".
export const todayInputDate = () => {
  const d = new Date();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${month}-${day}`;
};

// Pulls a friendly message out of an Axios error.
export const getErrorMessage = (error, fallback = "Something went wrong. Please try again.") => {
  if (error?.response?.data?.message) return error.response.data.message;
  if (error?.code === "ERR_NETWORK") {
    return "Cannot reach the server. Make sure the backend is running.";
  }
  return fallback;
};
