function Result({ score, total, handleRestart }) {
  return (
    <>
      <h2>
        Your Score: {score} / {total}
      </h2>
      <button onClick={handleRestart}>Restart Quiz</button>
    </>
  );
}

export default Result;