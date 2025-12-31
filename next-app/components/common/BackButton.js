"use client";

import { useRouter } from "next/navigation";

export default function BackButton() {
  const router = useRouter();

  return (
    <button
      className="btn btn-light border w-auto mb-3"
      aria-label="Go back"
      onClick={() => router.back()}
    >
      <i className="bi bi-arrow-left ms-1"></i> Back
    </button>
  );
}
