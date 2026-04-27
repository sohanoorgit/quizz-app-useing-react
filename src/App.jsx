import { useState } from "react";
import questions from "./data/questions";

import Question from "./components/Question";
import Options from "./components/Options";
import Result from "./components/Result";


function App() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);

  const handleAnswer = (option) => {
  if (selectedOption) return; // prevent double click

  setSelectedOption(option);

  const correctAnswer = questions[currentQuestion].answer;

  if (option === correctAnswer) {
    setScore((prev) => prev + 1);
  }

  setTimeout(() => {
    const next = currentQuestion + 1;

    setSelectedOption(null);

    if (next < questions.length) {
      setCurrentQuestion(next);
    } else {
      setShowResult(true);
    }
  }, 700);
};
const handleRestart = () => {
  setCurrentQuestion(0);
  setScore(0);
  setShowResult(false);
  setSelectedOption(null);
};
  return (
    <div>
      <h1>Quiz App</h1>

      {showResult ? (
        <Result
          score={score}
          total={questions.length}
          handleRestart={handleRestart}
        />
      ) : (
        <>
          <Question question={questions[currentQuestion].question} />

          <Options
  options={questions[currentQuestion].options}
  handleAnswer={handleAnswer}
  selectedOption={selectedOption}
  correctAnswer={questions[currentQuestion].answer}
/>
          
        </>
      )}
    </div>
  );
}

export default App;