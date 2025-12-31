"use client";

export default function Error({ error, reset }) {
  return (
    <>
      <h2>{error.message}</h2>
      <button onClick={() => reset()}>Try Again</button>
    </>
  );
}
