import React, { useState } from 'react';
import styles from './GameUI.module.css';
import TopBar from '../TopBar/TopBar';
import PlayerRanking from '../PlayerRanking/PlayerRanking';
import QuestionBox from '../QuestionBox/QuestionBox';
import SideMissions from '../SideMissions/SideMissions';
import BottomBar from '../BottomBar/BottomBar';
import ProgressBar from '../ProgressBar/ProgressBar';
import StudentDashboard from '../StudentDashboard/StudentDashboard';

const questionsData = [
  {
    question: "Who is credited with creating the first compiler?",
    answers: ["John Backus", "Alan Turing", "Grace Hopper", "Dennis Ritchie"],
  },
  {
    question: "WHAT IS THE CAPITAL OF CYBERTRON?",
    answers: ["MIRA", "XYLOS", "NEO-KYOTO", "NEW AARHUS"], // Corrected duplicated "XYLOS"
  },
  {
    question: "Which component is often called the 'brain' of the computer?",
    answers: ["RAM", "GPU", "CPU", "Motherboard"],
  }
];

const GameUI = () => {
  const [timerKey, setTimerKey] = useState(0);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [isDashboardOpen, setIsDashboardOpen] = useState(false);

  const players = [
    { rank: 1, name: 'VASU', score: 12345 },
    { rank: 2, name: 'AISHWARYAA', score: 11987 },
    { rank: 3, name: 'PADMESH', score: 9867 },
    { rank: 4, name: 'SRISARAN', score: 867 },
  ];

  const missions = [
    { text: 'Answer 5 questions about space travel', current: 3, total: 5 },
    { text: 'Achieve 90% accuracy in a Wave', current: 0, total: 1 },
  ];

  const handleNextQuestion = () => {
    setCurrentQuestionIndex((prevIndex) => (prevIndex + 1) % questionsData.length);
    setTimerKey(prevKey => prevKey + 1);
  };

  const toggleDashboard = () => {
    setIsDashboardOpen(!isDashboardOpen);
  };

  return (
    <>
      <div className={styles.gameContainer}>
        <div className={styles.topBar}>
          <TopBar wave={1} totalWaves={3} timer="WISDOM WARFARE" score="12,345" accuracy={87} />
        </div>
        <div className={styles.progressBarArea}>
          <ProgressBar key={timerKey} duration={30} />
        </div>
        <div className={styles.playerRanking}>
          <PlayerRanking players={players} />
        </div>
        <div className={styles.questionBox}>
          <QuestionBox
            question={questionsData[currentQuestionIndex].question}
            answers={questionsData[currentQuestionIndex].answers}
            onNextQuestion={handleNextQuestion}
          />
        </div>
        <div className={styles.sideMissions}>
          <SideMissions missions={missions} />
        </div>
        <div className={styles.bottomBar}>
          <BottomBar onDashboardClick={toggleDashboard} />
        </div>
      </div>
      {isDashboardOpen && <StudentDashboard onClose={toggleDashboard} />}
    </>
  );
};

export default GameUI;