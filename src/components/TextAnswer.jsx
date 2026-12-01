const TextAnswer = ({ questionId }) => {
  const inputId = `question-${questionId}-answer`;

  return (
    <div className="field">
      <label htmlFor={inputId}>Tu respuesta</label>
      <textarea id={inputId} name={`question-${questionId}`} rows="4" />
    </div>
  );
};

export default TextAnswer;
