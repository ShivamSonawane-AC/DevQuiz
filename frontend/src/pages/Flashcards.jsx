
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import API from "../api";

function Flashcards() {
  const [flashcardsData, setFlashcardsData] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadFlashcards = async () => {
      try {
        const response = await API.get("/auth/flashcard");
        setFlashcardsData(response.data);
      } catch (error) {
        setError(
          error.response?.data?.message || "Unable to load flashcards!"
        );
      } finally {
        setLoading(false);
      }
    };

    loadFlashcards();
  }, []);

  const handleNext = () => {
    if (currentIndex < flashcardsData.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setIsFlipped(false);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setIsFlipped(false);
    }
  };

  const toggleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  if (loading) {
    return <p style={{ textAlign: "center", margin: "80px" }}>Loading flashcards...</p>;
  }

  if (error || flashcardsData.length === 0) {
    return (
      <div style={{ maxWidth: "900px", margin: "80px auto", padding: "0 30px", textAlign: "center" }}>
        <div className="term-box">
          <h2>{error || "No flashcards available yet!"}</h2>
          <Link to="/dashboard" className="term-btn-outline">
            Return to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  const currentCard = flashcardsData[currentIndex];

  return (
    <div style={{ maxWidth: "900px", margin: "40px auto 80px", padding: "0 30px" }}>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "30px" }}>
        <div>
          <div style={{ fontSize: "14px", color: "var(--term-dim)", marginBottom: "10px", letterSpacing: "1px" }}>
            C:\DEVQUIZ\MODULES&gt; EXECUTE FLASHCARDS.EXE
          </div>
          <h1 style={{ margin: 0, fontSize: "48px", fontFamily: "'VT323', monospace", letterSpacing: "4px", color: "#ffffff" }}>
            REVISION DECK
          </h1>
        </div>

        <div style={{ fontSize: "18px", fontWeight: "bold", color: "#66ff66" }}>
          CARD [ {currentIndex + 1} / {flashcardsData.length} ]
        </div>
      </div>

      <div
        className="term-box"
        onClick={toggleFlip}
        style={{
          minHeight: "350px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          padding: "40px",
          cursor: "pointer",
          backgroundColor: isFlipped ? "rgba(0, 30, 10, 0.85)" : "rgba(3, 10, 4, 0.85)",
          transition: "background-color 0.3s ease"
        }}
      >
        <div style={{ position: "absolute", top: "20px", left: "20px", color: "#aaffaa", fontSize: "14px", letterSpacing: "1px" }}>
          SUBJECT: [ {currentCard.category} ]
        </div>

        <div style={{ position: "absolute", top: "20px", right: "20px", color: "var(--term-dim)", fontSize: "14px" }}>
          {isFlipped ? "// DEFINITION_SIDE" : "// TERM_SIDE"}
        </div>

        {!isFlipped ? (
          <div style={{ textAlign: "center" }}>
            <h2 style={{ fontSize: "42px", color: "#ffffff", letterSpacing: "2px", margin: "0 0 20px 0" }}>
              {currentCard.question}
            </h2>
            <p style={{ color: "var(--term-dim)", fontSize: "14px", margin: 0 }}>
              [ CLICK ANYWHERE TO REVEAL DEFINITION ]
            </p>
          </div>
        ) : (
          <div style={{ textAlign: "center", maxWidth: "80%" }}>
            <p style={{ fontSize: "24px", color: "#66ff66", lineHeight: "1.6", margin: "0 0 20px 0" }}>
              {currentCard.answer}
            </p>
            <p style={{ color: "var(--term-dim)", fontSize: "14px", margin: 0 }}>
              [ CLICK ANYWHERE TO HIDE DEFINITION ]
            </p>
          </div>
        )}
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "30px" }}>
        <button
          onClick={handlePrev}
          disabled={currentIndex === 0}
          className="term-btn-outline"
          style={{ width: "150px", opacity: currentIndex === 0 ? 0.3 : 1 }}
        >
          &lt;&lt; PREVIOUS
        </button>

        <button
          onClick={toggleFlip}
          className="term-btn-solid"
          style={{ width: "200px" }}
        >
          FLIP CARD
        </button>

        <button
          onClick={handleNext}
          disabled={currentIndex === flashcardsData.length - 1}
          className="term-btn-outline"
          style={{ width: "150px", opacity: currentIndex === flashcardsData.length - 1 ? 0.3 : 1 }}
        >
          NEXT &gt;&gt;
        </button>
      </div>

      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <Link to="/dashboard" style={{ color: "var(--term-dim)", textDecoration: "none", fontSize: "14px", borderBottom: "1px dashed var(--term-dim)", paddingBottom: "3px" }}>
          RETURN TO DASHBOARD
        </Link>
      </div>

    </div>
  );
}

export default Flashcards;
