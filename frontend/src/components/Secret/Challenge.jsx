import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../../styles/challenge.css';

const Challenge = () => {
  const [displayedText, setDisplayedText] = useState('');
  const [showInput, setShowInput] = useState(false);
  const [answer, setAnswer] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  const [question, setQuestion] = useState('');
  const [correctAnswer, setCorrectAnswer] = useState('');
  const [questionIndex, setQuestionIndex] = useState(0);

  const navigate = useNavigate();

  const questions = ['Are you a Sigma Chi?', 'Begin...', '...stan...'];
  const correctAnswers = ['i am', 'con', 'tine'];
  const typingSpeed = 50;
  useEffect(() => {
    if (questionIndex < questions.length) {
      setQuestion(questions[questionIndex]);
      setCorrectAnswer(correctAnswers[questionIndex]);
      setDisplayedText('');
      setShowInput(false);
      setIsTyping(true);
    }
  }, [questionIndex]);

  useEffect(() => {
    if (question && displayedText.length < question.length) {
      const timer = setTimeout(() => {
        setDisplayedText(question.slice(0, displayedText.length + 1));
      }, typingSpeed);
      return () => clearTimeout(timer);
    } else {
      setIsTyping(false);
      setTimeout(() => setShowInput(true), 500);
    }
  }, [displayedText, question]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!answer.trim()) return;

    if (answer.toLowerCase().trim() === correctAnswer.toLowerCase()) {
      setTimeout(() => {
        if (questionIndex < questions.length - 1) {
          setQuestionIndex(questionIndex + 1);
        } else {
          navigate('/secret');
        }
      }, 250);
    } else {
      navigate('/');
    }
    setAnswer('');
  };

  return (
    <div className="challenge-page">
      <div className="question-container">
        <div className="typewriter-text">
          {displayedText}
          {isTyping && <span className="cursor">|</span>}
        </div>

        <div className={`answer-container ${showInput ? 'visible' : ''}`}>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              className="answer-input"
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              placeholder="Enter your answer..."
              disabled={!showInput}
            />
            <button
              type="submit"
              className="submit-button"
              disabled={!showInput || !answer.trim()}
            >
              Submit
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Challenge;
