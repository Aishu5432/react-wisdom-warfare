import React from 'react';
import styles from './QuestionBox.module.css';

const QuestionBox = ({ question, answers, onNextQuestion }) => {
  return (
    <div className={`bordered-container ${styles.questionContainer}`}>
      <h2 className={styles.questionText}>{question}</h2>
      <div className={styles.answersGrid}>
        {answers.map((answer, index) => (
          <button key={index} className={styles.answerButton}>
            {answer}
          </button>
        ))}
      </div>
      <button onClick={onNextQuestion} className={styles.nextButton}>
        Next Question
      </button>
    </div>
  );
};

export default QuestionBox;