function ErrorMessage({ message }) {
  return (
    <div className="error" role="alert">
      <strong>Impossible de charger les communes</strong>
      <p>{message}</p>
    </div>
  );
}

export default ErrorMessage;
