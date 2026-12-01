import formatProgress from "../utils/formatProgress";

const QuestionCard = ({ question, number, total, children }) => {
  const progressId = `question-${question.id}-progress`;

  return (
    <fieldset className="question" aria-describedby={progressId}>
      <legend className="question-text">
        {question.text}
        {question.required && <span className="required"> (obligatoria)</span>}
      </legend>
      <p id={progressId} className="question-progress">{formatProgress(number, total)}</p>
      <div className="question-answers">{children}</div>
    </fieldset>
  );
};

export default QuestionCard;
