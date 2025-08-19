import React, { useContext } from "react";
import { QuizContext } from "../context/QuizContext.jsx";
import Option from "./Option.jsx";

export default function Question() {
  const { questions, currentQuestionIndex } = useContext(QuizContext);

  const question = questions[currentQuestionIndex];

  return (
    <div>
      <h2>{question.question}</h2>
      <div>
        {question.options.map((opt, index) => (
          <Option key={index} option={opt} />
        ))}
      </div>
    </div>
  );
}
