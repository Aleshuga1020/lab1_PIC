const TextAnswer = ({ questionId, value, onAnswer }) => {
  const inputId = `question-${questionId}-answer`;

  // El evento sube con el texto escrito; el valor baja desde App.
  const handleChange = (event) => {
    onAnswer(questionId, event.target.value);
  };

  return (
    <div className="field">
      <label htmlFor={inputId}>Tu respuesta</label>
      <textarea
        id={inputId}
        name={`question-${questionId}`}
        rows="4"
        value={value}
        onChange={handleChange}
      />
    </div>
  );
};

export default TextAnswer;
