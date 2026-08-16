import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";
function App() {
  const [posts, setPosts] = useState([]),
    [q, setQ] = useState(""),
    [cat, setCat] = useState("All"),
    [dark, setDark] = useState(false);
  useEffect(
    () =>
      fetch("/posts.json")
        .then((r) => r.json())
        .then(setPosts),
    [],
  );
  const cats = ["All", ...new Set(posts.map((p) => p.category))];
  const filtered = useMemo(
    () =>
      posts.filter(
        (p) =>
          (cat === "All" || p.category === cat) &&
          (p.title + " " + p.excerpt).toLowerCase().includes(q.toLowerCase()),
      ),
    [posts, q, cat],
  );
  return (
    <div className={dark ? "app dark" : "app"}>
      <header>
        <div className="nav">
          <b>
            FIELD<span>NOTES</span>
          </b>
          <div>
            <button onClick={() => setDark(!dark)}>
              {dark ? "☀" : "◐"} Mode
            </button>
          </div>
        </div>
      </header>
      <main>
        <section className="intro">
          <small>THE DIGITAL NOTEBOOK</small>
          <h1>
            Ideas worth <i>reading.</i>
          </h1>
          <p>
            A responsive React blog powered by JSON data, with instant search,
            category filters and a dark/light theme.
          </p>
        </section>
        <section className="controls">
          <div className="search">
            ⌕{" "}
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search articles..."
            />
          </div>
          <div className="filters">
            {cats.map((c) => (
              <button
                className={cat === c ? "active" : ""}
                key={c}
                onClick={() => setCat(c)}
              >
                {c}
              </button>
            ))}
          </div>
        </section>
        <div className="count">{filtered.length} ARTICLES</div>
        <section className="posts">
          {filtered.map((p, i) => (
            <article key={p.id}>
              <span className="num">0{i + 1}</span>
              <div>
                <small>{p.category}</small>
                <h2>{p.title}</h2>
                <p>{p.excerpt}</p>
                <div className="meta">
                  {p.date} · {p.time} read
                </div>
              </div>
              <b>↗</b>
            </article>
          ))}
        </section>
        {!filtered.length && <div className="empty">No articles found.</div>}
      </main>
      <footer>FIELDNOTES · React + JSON + Search + Filter</footer>
    </div>
  );
}
createRoot(document.getElementById("root")).render(<App />);
