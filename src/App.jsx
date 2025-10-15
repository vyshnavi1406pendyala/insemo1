import React from "react";
import "./App.css";

function App() {
  return (
    <>
      <header>
        <h1>Vyshnavi</h1>
        <p>Web Developer | KL University</p>
        <nav>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
        </nav>
      </header>

      <section id="about">
        <h2>About Me</h2>
        <p>I enjoy building responsive web pages using React and CSS.</p>
      </section>

      <section id="projects">
        <h2>Projects</h2>
        <div className="projects">
          <div className="card">Portfolio Website</div>
          <div className="card">React To-Do App</div>
          <div className="card">Student Portal</div>
        </div>
      </section>

      <footer>© 2025 Vyshnavi</footer>
    </>
  );
}

export default App;
