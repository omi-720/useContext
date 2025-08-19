import React, { useContext } from "react";
import { QuizContext } from "../context/QuizContext.jsx"; // Updated import path

export default function Scoreboard() {
  const { score, questions } = useContext(QuizContext);

  return (
    <div style={{ marginBottom: "20px" }}>
      <h3>Score: {score} / {questions.length}</h3>
    </div>
  );
}
