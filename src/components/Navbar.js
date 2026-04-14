import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  return (
    <nav className="navbar navbar-dark bg-primary px-3">
      <span className="navbar-brand mb-0 h1">🧠 AI Task Board</span>
      <ThemeToggle />
    </nav>
  );
}
