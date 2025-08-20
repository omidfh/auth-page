"use client";

import Link from "next/link";
import "./global.css"; // optional if you want to separate styles

export default function NotFound() {
  return (
    <div className="not-found-container">
      <h1 className="not-found-title">404</h1>
      <h2 className="not-found-subtitle">Page Not Found !</h2>
      <p className="not-found-text">The page you`re looking for, not found</p>
      <Link href="/auth" className="not-found-button">
        Back to Login/Dashboard Page
      </Link>
    </div>
  );
}
