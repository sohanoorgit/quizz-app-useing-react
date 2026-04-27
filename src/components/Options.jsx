function Options({ options, handleAnswer, selectedOption, correctAnswer }) {
  return (
    <ul>
      {options.map((option, index) => {
        let bgColor = "";

        if (selectedOption !== null) {
          if (option === correctAnswer) {
            bgColor = "lightgreen";
          } else if (option === selectedOption) {
            bgColor = "salmon";
          }
        }

        return (
          <li
            key={index}
            onClick={() => handleAnswer(option)}
            style={{
              cursor: selectedOption ? "not-allowed" : "pointer",
              padding: "10px",
              margin: "5px",
              border: "1px solid #ccc",
              backgroundColor: bgColor
            }}
          >
            {option}
          </li>
        );
      })}
    </ul>
  );
}

export default Options;