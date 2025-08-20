"use client";
import "./global.css";
import Button from "./_components/Button/Button";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Record<string, string>;
  reset: () => void;
}) {
  return (
    <div className="error-container">
      <div className="error-box">
        <h1>Something went wrong!</h1>
        <p className="title">{error.message}</p>

        <Button onClick={reset}>Try Again !</Button>
      </div>
    </div>
  );
}
