function About() {
  return (
    <div style={{ maxWidth: "800px", margin: "100px auto", padding: "0 30px", textAlign: "center" }}>
      <h1 style={{ color: "var(--text-main)" }}>About DevQuiz</h1>

      <p style={{ color: "var(--text-muted)", lineHeight: "1.6" }}>
        DevQuiz is a quiz and flashcard application made to help students
        learn programming concepts and test their knowledge.
      </p>
    </div>
  );
}

export default About;