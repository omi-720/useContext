import React, { useContext } from "react";
import { QuizContext } from "../context/QuizContext.jsx"; // Updated import path

export default function NextButton() {
  const { nextQuestion, selectedOption, currentQuestionIndex, questions } =
    useContext(QuizContext);

  const isLastQuestion = currentQuestionIndex === questions.length - 1;

  return (
    <button
      disabled={!selectedOption}
      onClick={nextQuestion}
      style={{ marginTop: "20px" }}
    >
      {isLastQuestion ? "Finish" : "Next"}
    </button>
  );
}
