
import { useState } from "react";
import API from "../api";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      await API.post("/auth/contact", { name, email, message });

      setStatus("Message sent successfully!");
      setName("");
      setEmail("");
      setMessage("");
    } catch (error) {
      setStatus(error.response?.data?.message || "Unable to send message!");
    }
  }

  const inputStyle = {
    width: "100%",
    boxSizing: "border-box",
    margin: 0
  };

  return (
    <div style={{ maxWidth: "800px", margin: "80px auto", padding: "0 30px" }}>
      <div style={{ textAlign: "center", marginBottom: "35px" }}>
        <h1>Contact Us</h1>
        <p>Have any questions? Send us a message.</p>

        <a href="mailto:support@devquiz.com" className="term-btn-solid">
          Email: support@devquiz.com
        </a>
      </div>

      <div className="term-box">
        <h2>Send a Message</h2>

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
          <input
            style={inputStyle}
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <input
            style={inputStyle}
            type="email"
            placeholder="Your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <textarea
            style={inputStyle}
            placeholder="Write your message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows="4"
            required
          />

          <button type="submit" className="term-btn-solid">
            Send Message
          </button>

          {status && <p>{status}</p>}
        </form>
      </div>
    </div>
  );
}

export default Contact;
