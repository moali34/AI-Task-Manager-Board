import { useState, useEffect } from "react";

export default function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    document.body.className = dark ? "bg-dark text-white" : "";
  }, [dark]);

  return (
    <button className="btn btn-light" onClick={() => setDark(!dark)}>
      {dark ? "🌞 Light" : "🌙 Dark"}
    </button>
  );
}
