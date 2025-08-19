import React, { useContext } from "react";
import { QuizContext } from "../context/QuizContext.jsx";

export default function Result() {
  const { score, questions } = useContext(QuizContext);

  const percentage = ((score / questions.length) * 100).toFixed(2);

  return (
    <div>
      <h2>Quiz Finished 🎉</h2>
      <p>
        You scored {score} out of {questions.length} ({percentage}%)
      </p>
    </div>
  );
}
