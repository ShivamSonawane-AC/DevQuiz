function About() {
  return (
    <div style={{ maxWidth: "800px", margin: "100px auto", padding: "0 30px", textAlign: "center" }}>
      <h1 style={{ fontSize: "36px", marginBottom: "20px", color: "var(--text-main)" }}>
        About DevQuiz
      </h1>
      <p style={{ fontSize: "18px", color: "var(--text-muted)", lineHeight: "1.6" }}>
        DevQuiz is a full-stack MERN application designed to test and reinforce fundamental web development concepts. Built as a collaborative academic project.
      </p>
    </div>
  );
}

export default About;