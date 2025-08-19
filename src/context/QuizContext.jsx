import React, { createContext, useState } from "react";

export const QuizContext = createContext();

const QuizProvider = ({ children }) => {
  const [questions] = useState([
    {
      id: 1,
      question: "What is the capital of France?",
      options: ["Paris", "Berlin", "Madrid", "Rome"],
      answer: "Paris",
    },
    {
      id: 2,
      question: "Which language is used in React?",
      options: ["Python", "JavaScript", "C++", "Java"],
      answer: "JavaScript",
    },
  ]);

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState("");

  const nextQuestion = () => {
    if (selectedOption === questions[currentQuestionIndex].answer) {
      setScore(score + 1);
    }
    setSelectedOption("");

    setCurrentQuestionIndex((prev) => prev + 1);
  };

  return (
    <QuizContext.Provider
      value={{
        questions,
        currentQuestionIndex,
        score,
        selectedOption,
        setSelectedOption,
        nextQuestion,
      }}
    >
      {children}
    </QuizContext.Provider>
  );
};

export default QuizProvider;
