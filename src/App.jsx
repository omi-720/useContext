import React, { useContext } from "react";
import QuizProvider, { QuizContext } from "./context/QuizContext.jsx";
import Question from "./components/Question.jsx";
import NextButton from "./components/NextButton.jsx";
import Scoreboard from "./components/ScoreBoard.jsx";
import Result from "./components/Result.jsx";

function QuizApp() {
  const { currentQuestionIndex, questions } = useContext(QuizContext);

  const quizFinished = currentQuestionIndex >= questions.length;

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h1>Quiz App</h1>
      {!quizFinished ? (
        <>
          <Scoreboard />
          <Question />
          <NextButton />
        </>
      ) : (
        <Result />
      )}
    </div>
  );
}

export default function App() {
  return (
    <QuizProvider>
      <QuizApp />
    </QuizProvider>
  );
}
