
import { useState } from "react";
import API from "../api";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("");

    try {
      await API.post("/auth/contact", {
        name,
        email,
        message
      });

      setStatus("Message sent successfully!");
      setName("");
      setEmail("");
      setMessage("");
    } catch (error) {
      setStatus(
        error.response?.data?.message || "Unable to send message!"
      );
    }
  };

  return (
    <div style={{ maxWidth: "800px", margin: "80px auto", padding: "0 30px" }}>
      <div style={{ textAlign: "center", marginBottom: "35px" }}>
        <h1 style={{ fontSize: "36px", color: "var(--text-main)" }}>
          Contact Support
        </h1>

        <p style={{ fontSize: "18px", color: "var(--text-muted)" }}>
          For technical assistance or account inquiries, contact our team.
        </p>

        <a
          href="mailto:support@devquiz.com"
          className="term-btn-solid"
          style={{ padding: "12px 24px", display: "inline-block" }}
        >
          Email: support@devquiz.com
        </a>
      </div>

      <div className="term-box">
        <h2 style={{ color: "var(--text-main)" }}>Send us a message</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            style={{ width: "100%", padding: "12px", marginBottom: "15px" }}
          />

          <input
            type="email"
            placeholder="Your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{ width: "100%", padding: "12px", marginBottom: "15px" }}
          />

          <textarea
            placeholder="Write your message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
            rows="5"
            style={{ width: "100%", padding: "12px", marginBottom: "15px" }}
          />

          <button
            type="submit"
            className="term-btn-solid"
            style={{ padding: "12px 24px" }}
          >
            Send Message
          </button>

          {status && (
            <p style={{ marginTop: "15px", color: "var(--text-main)" }}>
              {status}
            </p>
          )}
        </form>
      </div>
    </div>
  );
}

export default Contact;
