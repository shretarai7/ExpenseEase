// Spinner shown while data is loading.
// fullPage = true centres it on the whole screen.
export default function Loader({ text = "Loading...", fullPage = false }) {
  return (
    <div className={fullPage ? "loader loader-full" : "loader"} role="status">
      <span className="spinner" aria-hidden="true" />
      <span className="loader-text">{text}</span>
    </div>
  );
}
