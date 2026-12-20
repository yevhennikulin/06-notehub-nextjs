import css from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={css.footer}>
      <p>© {new Date().getFullYear()}</p>
      <p>
        Developer: <a href="mailto:dev@example.com">Student</a>
      </p>
    </footer>
  );
}
