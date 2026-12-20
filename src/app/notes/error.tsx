"use client";

export default function NotesError({ error }: { error: Error }) {
  return (
    <p style={{ textAlign: "center", padding: "40px", color: "#e74c3c" }}>
      Could not fetch the list of notes. {error.message}
    </p>
  );
}
