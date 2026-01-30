// QuizQuestion.js
import React from 'react';
import PropTypes from 'prop-types';
import '../assets/styles/Quiz.css'; // Импортируйте новый CSS-файл


const QuizQuestion = ({ question, onAnswer }) => {
  return (
    <div className="question-container">
      <div className="question-text">{question.question}</div>
      <div className="answer-buttons">
        <button onClick={() => onAnswer(true, question.correctLink)}>Да, верно.</button>
        <button onClick={() => onAnswer(false, question.wrongLink)}>Нет, неверно.</button>
      </div>
    </div>
  );
};

QuizQuestion.propTypes = {
  question: PropTypes.shape({
    question: PropTypes.string.isRequired,
    correctLink: PropTypes.string.isRequired,
    wrongLink: PropTypes.string.isRequired,
  }).isRequired,
  onAnswer: PropTypes.func.isRequired,
};

export default QuizQuestion;
