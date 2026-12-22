"use client";

import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { fetchNoteById } from "@/lib/api";
import css from "./NoteDetails.module.css";

export default function NoteDetailsClient() {
  const params = useParams();
  const id = params.id as string;

  const {
    data: note,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["note", id],
    queryFn: () => fetchNoteById(id),
  });

  if (isLoading) {
    return <p className={css.message}>Loading, please wait...</p>;
  }

  if (isError || !note) {
    return <p className={css.error}>Something went wrong.</p>;
  }

  return (
    <main className={css.container}>
      <div className={css.item}>
        <header className={css.header}>
          <h2 className={css.title}>{note.title}</h2>
        </header>
        <span className={css.tag}>{note.tag}</span>
        <p className={css.content}>{note.content}</p>
        <p className={css.date}>
          {new Date(note.createdAt).toLocaleDateString()}
        </p>
      </div>
    </main>
  );
}
