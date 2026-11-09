import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import API from "../api";

function Flashcards() {
  const [cards, setCards] = useState([]);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadCards() {
      try {
        const response = await API.get("/auth/flashcard");
        setCards(response.data);
      } catch (err) {
        setError(err.response?.data?.message || "Unable to load flashcards!");
      } finally {
        setLoading(false);
      }
    }

    loadCards();
  }, []);

  if (loading) return <p style={{ textAlign: "center" }}>Loading flashcards...</p>;

  if (error || cards.length === 0) {
    return (
      <div className="term-box" style={{ maxWidth: "700px", margin: "80px auto", textAlign: "center" }}>
        <h2>{error || "No flashcards available!"}</h2>
        <Link to="/dashboard">Return to Dashboard</Link>
      </div>
    );
  }

  const card = cards[index];

  function changeCard(nextIndex) {
    setIndex(nextIndex);
    setFlipped(false);
  }

  return (
    <div style={{ maxWidth: "900px", margin: "40px auto", padding: "0 30px" }}>
      <h1>Revision Flashcards</h1>
      <p>Card {index + 1} of {cards.length}</p>

      <div
        className="term-box"
        onClick={() => setFlipped(!flipped)}
        style={{ minHeight: "350px", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", cursor: "pointer", textAlign: "center" }}
      >
        <h3>{card.category}</h3>

        <h2>{flipped ? card.answer : card.question}</h2>

        <p>Click the card to {flipped ? "hide" : "show"} the answer.</p>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", marginTop: "25px" }}>
        <button
          className="term-btn-outline"
          disabled={index === 0}
          onClick={() => changeCard(index - 1)}
        >
          Previous
        </button>

        <button
          className="term-btn-solid"
          onClick={() => setFlipped(!flipped)}
        >
          Flip Card
        </button>

        <button
          className="term-btn-outline"
          disabled={index === cards.length - 1}
          onClick={() => changeCard(index + 1)}
        >
          Next
        </button>
      </div>

      <p style={{ textAlign: "center", marginTop: "30px" }}>
        <Link to="/dashboard">Return to Dashboard</Link>
      </p>
    </div>
  );
}

export default Flashcards;