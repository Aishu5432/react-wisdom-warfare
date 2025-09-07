
import React, { useState } from 'react';

// TopPlayersModal component
function TopPlayersModal({ players, onClose }) {
  if (!players) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center p-4 z-50">
      <div className="bg-gray-800 border-2 border-red-600 rounded-xl p-8 max-w-lg w-full relative shadow-3xl">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-rose-300 hover:text-rose-100 text-3xl font-bold transition-colors duration-200"
        >
          &times;
        </button>
        <h2 className="text-4xl font-extrabold text-rose-300 mb-6 text-center
                       drop-shadow-[0_0_8px_rgba(239,68,68,0.6)]">
          🏆 Top Players
        </h2>
        <div className="text-gray-200 text-lg leading-relaxed max-h-80 overflow-y-auto custom-scrollbar">
          <ol className="list-decimal list-inside space-y-2">
            {players.map((player, index) => (
              <li key={index} className="flex justify-between items-center bg-gray-700 p-2 rounded-lg">
                <span className="font-semibold text-rose-200">{player.name}</span>
                <span className="text-gray-300 text-sm">{player.score} points</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}

// UploadQsModal component
function UploadQsModal({ gameTitle, onClose, onSubmit }) {
  const [question, setQuestion] = useState('');
  const [options, setOptions] = useState(['', '', '', '']);
  const [correctAnswer, setCorrectAnswer] = useState('');

  const handleOptionChange = (index, value) => {
    const newOptions = [...options];
    newOptions[index] = value;
    setOptions(newOptions);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (question && options.every(opt => opt) && correctAnswer) {
      onSubmit(gameTitle, { question, options, correctAnswer });
      setQuestion('');
      setOptions(['', '', '', '']);
      setCorrectAnswer('');
    } else {
      alert('Please fill in the question, all four options, and select the correct answer.');
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center p-4 z-50">
      <div className="bg-gray-800 border-2 border-red-600 rounded-xl p-8 max-w-lg w-full relative shadow-3xl">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-rose-300 hover:text-rose-100 text-3xl font-bold transition-colors duration-200"
        >
          &times;
        </button>
        <h2 className="text-4xl font-extrabold text-rose-300 mb-6 text-center
                       drop-shadow-[0_0_8px_rgba(239,68,68,0.6)]">
          Upload Questions for {gameTitle}
        </h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="question" className="block text-rose-200 text-lg font-semibold mb-2">Question</label>
            <textarea
              id="question"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              className="w-full p-3 bg-gray-700 border-2 border-red-600 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-rose-400 focus:outline-none transition-colors duration-200"
              placeholder="Enter your question here..."
              rows="3"
              required
            ></textarea>
          </div>
          <div className="mb-6">
            <label className="block text-rose-200 text-lg font-semibold mb-2">Options</label>
            {options.map((option, index) => (
              <div key={index} className="flex items-center mb-3">
                <input
                  type="radio"
                  id={`option-${index}`}
                  name="correctAnswer"
                  value={option}
                  checked={correctAnswer === option}
                  onChange={(e) => setCorrectAnswer(e.target.value)}
                  className="mr-2"
                  required
                />
                <input
                  type="text"
                  value={option}
                  onChange={(e) => handleOptionChange(index, e.target.value)}
                  className="w-full p-3 bg-gray-700 border-2 border-red-600 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-rose-400 focus:outline-none transition-colors duration-200"
                  placeholder={`Option ${index + 1}`}
                  required
                />
              </div>
            ))}
          </div>
          <button
            type="submit"
            className="w-full py-3 rounded-xl font-extrabold text-lg transition-all duration-300 flex items-center justify-center
                       bg-red-600 text-white hover:bg-red-500 shadow-lg shadow-red-500/40 hover:shadow-red-400/60"
          >
            Add Question
          </button>
        </form>
      </div>
    </div>
  );
}

// ViewRankModal component
function ViewRankModal({ gameTitle, ranks, onClose }) {
  if (!ranks) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center p-4 z-50">
      <div className="bg-gray-800 border-2 border-red-600 rounded-xl p-8 max-w-lg w-full relative shadow-3xl">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-rose-300 hover:text-rose-100 text-3xl font-bold transition-colors duration-200"
        >
          &times;
        </button>
        <h2 className="text-4xl font-extrabold text-rose-300 mb-6 text-center
                       drop-shadow-[0_0_8px_rgba(239,68,68,0.6)]">
          Ranks for {gameTitle}
        </h2>
        <div className="text-gray-200 text-lg leading-relaxed max-h-80 overflow-y-auto custom-scrollbar">
          <ol className="list-decimal list-inside space-y-2">
            {ranks.length > 0 ? (
              ranks.map((student, index) => (
                <li key={index} className="flex justify-between items-center bg-gray-700 p-2 rounded-lg">
                  <span className="font-semibold text-rose-200">{student.name}</span>
                  <span className="text-gray-300 text-sm">{student.score} points</span>
                </li>
              ))
            ) : (
              <p className="text-center text-gray-400">No ranks available yet.</p>
            )}
          </ol>
        </div>
      </div>
    </div>
  );
}

// TeacherGameCard component
function TeacherGameCard({ title, icon, onUploadQs, onViewRank, onDownloadResult, gameCode }) {

  const handleCopyCode = () => {
    document.execCommand('copy');
    alert('Game code copied to clipboard!');
  };

  return (
    <div className="bg-gray-900 bg-opacity-80 backdrop-blur-md rounded-3xl p-6 shadow-3xl border-2 border-red-600 relative overflow-hidden
                    transform transition-all duration-300 hover:scale-105 hover:border-red-300 group
                    shadow-red-500/20 hover:shadow-red-400/40">
      <h3 className="text-3xl font-extrabold text-rose-300 mb-4 text-center
                     drop-shadow-[0_0_8px_rgba(239,68,68,0.6)] group-hover:drop-shadow-[0_0_12px_rgba(239,68,68,0.8)]
                     transition-all duration-300">
        <span role="img" aria-label="game-icon" className="mr-2 text-3xl">{icon}</span>
        {title}
      </h3>

      <div className="grid grid-cols-2 gap-3 mt-4">
        <button
          onClick={onUploadQs}
          className="col-span-2 py-2 rounded-xl font-semibold text-base transition-all duration-300 flex items-center justify-center
                     bg-transparent border-2 border-red-500 text-rose-300 hover:bg-red-900 hover:border-red-300 hover:text-rose-200
                     shadow-md shadow-red-500/10 hover:shadow-red-400/30"
        >
          <span role="img" aria-label="upload-qs" className="mr-2 text-lg">⬆️</span> Upload Qs
        </button>
        <button
          onClick={onViewRank}
          className="py-2 rounded-xl font-semibold text-base transition-all duration-300 flex items-center justify-center
                     bg-transparent border-2 border-red-500 text-rose-300 hover:bg-red-900 hover:border-red-300 hover:text-rose-200
                     shadow-md shadow-red-500/10 hover:shadow-red-400/30"
        >
          <span role="img" aria-label="view-rank" className="mr-2 text-lg">📊</span> View Rank
        </button>
        <button
          onClick={onDownloadResult}
          className="py-2 rounded-xl font-semibold text-base transition-all duration-300 flex items-center justify-center
                     bg-transparent border-2 border-red-500 text-rose-300 hover:bg-red-900 hover:border-red-300 hover:text-rose-200
                     shadow-md shadow-red-500/10 hover:shadow-red-400/30"
        >
          <span role="img" aria-label="download-result" className="mr-2 text-lg">⬇️</span> Download Result
        </button>
        <div
          onClick={handleCopyCode}
          className="col-span-2 flex items-center justify-between bg-gray-700 border-2 border-red-700 rounded-lg p-2 cursor-pointer
                     transition-colors duration-200 hover:bg-gray-600 hover:border-red-500 group"
          title="Click to copy game code"
        >
          <span className="text-sm text-rose-200 font-mono flex items-center">
            <span role="img" aria-label="game-code" className="mr-2 text-lg group-hover:animate-pulse">🔑</span>
            Game Code: <span className="ml-2 font-bold text-gray-100">{gameCode}</span>
          </span>
          <span className="text-rose-400 group-hover:text-rose-200 text-xl">📋</span>
        </div>
      </div>
    </div>
  );
}


function TeacherGameManagementPage() {
  const [showTopPlayersModal, setShowTopPlayersModal] = useState(false);
  const [showUploadQsModal, setShowUploadQsModal] = useState(false);
  const [showViewRankModal, setShowViewRankModal] = useState(false);
  const [currentTeacherGameTitle, setCurrentTeacherGameTitle] = useState('');

  const dummyGameRanks = {
    "Wisdom Warfare": [
      { name: "Student A", score: 1500 }, { name: "Student B", score: 1200 }, { name: "Student C", score: 1000 }
    ],
    "Mystery Spinner": [
      { name: "Student X", score: 2500 }, { name: "Student Y", score: 2100 }, { name: "Student Z", score: 1800 }
    ],
    "Escape Room": [
      { name: "Student M", score: 800 }, { name: "Student N", score: 750 }, { name: "Student P", score: 700 }
    ],
    "A. Crossword": [
      { name: "Student Q", score: 500 }, { name: "Student R", score: 450 }, { name: "Student S", score: 400 }
    ],
  };

  const dummyGameCodes = {
    "Wisdom Warfare": "WW123",
    "Mystery Spinner": "MS456",
    "Escape Room": "ER789",
    "A. Crossword": "AC012",
  };

  const topPlayersData = [
    { name: "CyberWarrior", score: 9870 },
    { name: "DataDiva", score: 9500 },
    { name: "CodeNinja", score: 9230 },
    { name: "LogicQueen", score: 8900 },
    { name: "BrainiacX", score: 8750 },
    { name: "PixelPilot", score: 8500 },
    { name: "SyntaxSage", score: 8300 },
    { name: "QuantumKid", score: 8100 },
    { name: "StarGamer", score: 7900 },
    { name: "MindBender", score: 7700 },
  ];


  const handleShowTopPlayers = () => {
    setShowTopPlayersModal(true);
  };

  const handleCloseTopPlayers = () => {
    setShowTopPlayersModal(false);
  };

  const handleUploadQsClick = (gameTitle) => {
    setCurrentTeacherGameTitle(gameTitle);
    setShowUploadQsModal(true);
  };

  // Updated to handle the new question data structure
  const handleUploadQsSubmit = (gameTitle, questionData) => {
    console.log(`Uploading Q for ${gameTitle}: Q="${questionData.question}", Options="${questionData.options}", Correct Answer="${questionData.correctAnswer}"`);
    alert(`Question for ${gameTitle} uploaded: "${questionData.question}"`);
    setShowUploadQsModal(false);
  };

  const handleCloseUploadQsModal = () => {
    setShowUploadQsModal(false);
    setCurrentTeacherGameTitle('');
  };

  const handleViewRankClick = (gameTitle) => {
    setCurrentTeacherGameTitle(gameTitle);
    setShowViewRankModal(true);
  };

  const handleCloseViewRankModal = () => {
    setShowViewRankModal(false);
    setCurrentTeacherGameTitle('');
  };

  const handleDownloadResultClick = (gameTitle) => {
    alert(`Downloading results for ${gameTitle}... (This will trigger a file download later)`);
  };


  const games = [
    { name: "Wisdom Warfare", icon: "🧠" },
    { name: "Mystery Spinner", icon: "🎡" },
    { name: "Escape Room", icon: "🗝️" },
    { name: "A. Crossword", icon: "📝" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-950 via-red-900 to-rose-950 flex flex-col items-center justify-center p-4 sm:p-6 font-inter relative">
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800;900&display=swap');
          body { font-family: 'Inter', sans-serif; }
          .drop-shadow-lg {
            filter: drop-shadow(0 0 15px rgba(239, 68, 68, 0.7));
          }
          .drop-shadow-3xl {
            filter: drop-shadow(0 0 20px rgba(239, 68, 68, 0.3));
          }
          .animate-pulse {
            animation: pulse-glow-red 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
          }
          @keyframes pulse-glow-red {
            0%, 100% {
              filter: drop-shadow(0 0 15px rgba(239, 68, 68, 0.7));
              text-shadow: 0 0 5px rgba(239, 68, 68, 0.5);
            }
            50% {
              filter: drop-shadow(0 0 28px rgba(239, 68, 68, 1));
              text-shadow: 0 0 12px rgba(239, 68, 68, 1);
            }
          }
          .custom-scrollbar::-webkit-scrollbar {
            width: 8px;
          }
          .custom-scrollbar::-webkit-scrollbar-track {
            background: #4a0404;
            border-radius: 10px;
          }
          .custom-scrollbar::-webkit-scrollbar-thumb {
            background: #dc2626;
            border-radius: 10px;
          }
          .custom-scrollbar::-webkit-scrollbar-thumb:hover {
            background: #ef4444;
          }
        `}
      </style>

      <h1 className="text-5xl md:text-6xl font-black text-rose-400 drop-shadow-lg text-center mb-6 animate-pulse leading-tight tracking-wider">
        <span role="img" aria-label="swords" className="mr-3 text-6xl">⚔️</span>  INTERACTIVE GAMIFIED LEARNING SYSTEM
      </h1>

      <div
        onClick={handleShowTopPlayers}
        className="cursor-pointer bg-gray-800 bg-opacity-70 backdrop-blur-sm rounded-full px-8 py-3 mb-10 shadow-xl border-2 border-red-600
                   transform transition-all duration-300 hover:scale-105 hover:border-red-300 group
                   shadow-red-500/20 hover:shadow-red-400/40 flex items-center justify-center space-x-3"
      >
        <span role="img" aria-label="trophy" className="text-3xl">🏆</span>
        <span className="text-xl font-bold text-rose-300 drop-shadow-[0_0_5px_rgba(239,68,68,0.5)]">
          View Global Top Players
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl w-full">
        {games.map((game) => (
          <TeacherGameCard
            key={game.name}
            title={game.name}
            icon={game.icon}
            onUploadQs={() => handleUploadQsClick(game.name)}
            onViewRank={() => handleViewRankClick(game.name)}
            onDownloadResult={() => handleDownloadResultClick(game.name)}
            gameCode={dummyGameCodes[game.name]}
          />
        ))}
      </div>

      {showTopPlayersModal && (
        <TopPlayersModal
          players={topPlayersData}
          onClose={handleCloseTopPlayers}
        />
      )}

      {showUploadQsModal && (
        <UploadQsModal
          gameTitle={currentTeacherGameTitle}
          onClose={handleCloseUploadQsModal}
          onSubmit={handleUploadQsSubmit}
        />
      )}

      {showViewRankModal && (
        <ViewRankModal
          gameTitle={currentTeacherGameTitle}
          ranks={dummyGameRanks[currentTeacherGameTitle] || []}
          onClose={handleCloseViewRankModal}
        />
      )}
    </div>
  );
}

export default TeacherGameManagementPage;

