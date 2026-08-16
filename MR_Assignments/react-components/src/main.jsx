import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";
const Button = ({ children, onClick, outline }) => (
  <button className={"btn " + (outline ? "outline" : "")} onClick={onClick}>
    {children}
  </button>
);
const Header = () => (
  <header>
    <b>
      Component<span>Lab</span>
    </b>
    <nav>
      <a href="#components">Components</a>
      <a href="#form">Form</a>
    </nav>
  </header>
);
const Footer = () => (
  <footer>React Components Practice · Props + State + Reusable UI</footer>
);
const Card = ({ number, title, text }) => (
  <article className="card">
    <small>{number}</small>
    <h3>{title}</h3>
    <p>{text}</p>
    <Button outline>Reusable action</Button>
  </article>
);
function Form() {
  const [name, setName] = useState(""),
    [sent, setSent] = useState(false);
  return (
    <form
      id="form"
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      <label>
        Name
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
        />
      </label>
      <label>
        Message
        <textarea placeholder="Write something..." />
      </label>
      <Button>Submit</Button>
      {sent && <strong className="success">Thanks, {name || "there"}.</strong>}
    </form>
  );
}
function App() {
  const [count, setCount] = useState(0);
  const data = [
    ["01", "Header", "Reusable navigation shell."],
    ["02", "Footer", "Consistent page closing section."],
    ["03", "Card", "Props-driven content component."],
    ["04", "Button", "Reusable action with variants."],
    ["05", "Form", "Stateful controlled inputs."],
  ];
  return (
    <>
      <Header />
      <main>
        <section className="hero">
          <small>REACT COMPONENTS PRACTICE</small>
          <h1>
            Small components.
            <br />
            <em>Better systems.</em>
          </h1>
          <p>
            Five reusable React components demonstrating props, state,
            composition and responsive UI.
          </p>
          <Button onClick={() => setCount(count + 1)}>
            State counter · {count}
          </Button>
        </section>
        <section id="components" className="grid">
          {data.map((x) => (
            <Card key={x[0]} number={x[0]} title={x[1]} text={x[2]} />
          ))}
        </section>
        <section className="state">
          <div>
            <small>STATE DEMO</small>
            <h2>Interactive counter</h2>
            <p>Click the button to update React state without reloading.</p>
          </div>
          <Button onClick={() => setCount(count + 1)}>
            Increase · {count}
          </Button>
        </section>
        <Form />
      </main>
      <Footer />
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
