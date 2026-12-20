"use client";

export default function NoteDetailsError({ error }: { error: Error }) {
  return (
    <p style={{ textAlign: "center", padding: "40px", color: "#e74c3c" }}>
      Could not fetch note details. {error.message}
    </p>
  );
}
