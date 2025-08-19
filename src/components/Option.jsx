import React, { useContext } from "react";
import { QuizContext } from "../context/QuizContext.jsx"; // Updated import path

export default function Option({ option }) {
  const { selectedOption, setSelectedOption } = useContext(QuizContext);

  return (
    <button
      onClick={() => setSelectedOption(option)}
      style={{
        backgroundColor: selectedOption === option ? "lightgreen" : "white",
        margin: "5px",
        padding: "10px 20px",
      }}
    >
      {option}
    </button>
  );
}
