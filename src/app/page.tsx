import css from "./page.module.css";

export default function Home() {
  return (
    <main className={css.main}>
      <h1 className={css.title}>Welcome to NoteHub</h1>
      <p className={css.text}>
        NoteHub is your personal note management application. Create, organize,
        and manage your notes with ease.
      </p>
      <p className={css.text}>
        Get started by navigating to the Notes page to view, create, and manage
        your notes.
      </p>
    </main>
  );
}
