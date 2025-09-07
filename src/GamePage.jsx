

// import React, { useState } from 'react';

// function RulesModal({ title, rules, onClose }) {
//   if (!rules) return null;

//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center p-4 z-50">
//       <div className="bg-gray-800 border-2 border-cyan-600 rounded-xl p-8 max-w-lg w-full relative shadow-3xl">
//         <button
//           onClick={onClose}
//           className="absolute top-4 right-4 text-cyan-300 hover:text-cyan-100 text-3xl font-bold transition-colors duration-200"
//         >
//           &times;
//         </button>
//         <h2 className="text-4xl font-extrabold text-cyan-300 mb-6 text-center
//                        drop-shadow-[0_0_8px_rgba(6,182,212,0.6)]">
//           {title} Rules
//         </h2>
//         <div className="text-gray-200 text-lg leading-relaxed max-h-80 overflow-y-auto custom-scrollbar">
//           <p>{rules}</p>
//         </div>
//       </div>
//     </div>
//   );
// }

// function TopPlayersModal({ players, onClose }) {
//   if (!players) return null;

//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center p-4 z-50">
//       <div className="bg-gray-800 border-2 border-cyan-600 rounded-xl p-8 max-w-lg w-full relative shadow-3xl">
//         <button
//           onClick={onClose}
//           className="absolute top-4 right-4 text-cyan-300 hover:text-cyan-100 text-3xl font-bold transition-colors duration-200"
//         >
//           &times;
//         </button>
//         <h2 className="text-4xl font-extrabold text-cyan-300 mb-6 text-center
//                        drop-shadow-[0_0_8px_rgba(6,182,212,0.6)]">
//           🏆 Top Players
//         </h2>
//         <div className="text-gray-200 text-lg leading-relaxed max-h-80 overflow-y-auto custom-scrollbar">
//           <ol className="list-decimal list-inside space-y-2">
//             {players.map((player, index) => (
//               <li key={index} className="flex justify-between items-center bg-gray-700 p-2 rounded-lg">
//                 <span className="font-semibold text-cyan-200">{player.name}</span>
//                 <span className="text-gray-300 text-sm">{player.score} points</span>
//               </li>
//             ))}
//           </ol>
//         </div>
//       </div>
//     </div>
//   );
// }

// function GameCard({ title, icon, onViewRules }) {
//   return (
//     <div className="bg-gray-900 bg-opacity-80 backdrop-blur-md rounded-3xl p-6 shadow-3xl border-2 border-cyan-600 relative overflow-hidden
//                     transform transition-all duration-300 hover:scale-105 hover:border-cyan-300 group
//                     shadow-cyan-500/20 hover:shadow-cyan-400/40">
//       <h3 className="text-3xl font-extrabold text-cyan-300 mb-4 text-center
//                      drop-shadow-[0_0_8px_rgba(6,182,212,0.6)] group-hover:drop-shadow-[0_0_12px_rgba(6,182,212,0.8)]
//                      transition-all duration-300">
//         <span role="img" aria-label="game-icon" className="mr-2 text-3xl">{icon}</span>
//         {title}
//       </h3>

//       <input
//         type="text"
//         placeholder="Enter game code"
//         className="w-full p-3 mb-4 bg-gray-800 border-2 border-cyan-700 rounded-lg text-base
//                    focus:ring-2 focus:ring-cyan-400 focus:outline-none text-white placeholder-gray-400
//                    transition-colors duration-200"
//       />

//       <button
//         onClick={onViewRules}
//         className="w-full py-2 rounded-xl font-semibold text-base transition-all duration-300 flex items-center justify-center
//                          bg-transparent border-2 border-cyan-500 text-cyan-300 hover:bg-cyan-900 hover:border-cyan-300 hover:text-cyan-200 mb-3
//                          shadow-md shadow-cyan-500/10 hover:shadow-cyan-400/30"
//       >
//         <span role="img" aria-label="rules-emoji" className="mr-2 text-lg">📖</span> View Rules
//       </button>

//       <button className="w-full py-3 rounded-xl font-extrabold text-lg transition-all duration-300 flex items-center justify-center
//                          bg-cyan-600 text-white hover:bg-cyan-500
//                          shadow-lg shadow-cyan-500/40 hover:shadow-cyan-400/60">
//         <span role="img" aria-label="enter-emoji" className="mr-2 text-lg">🚀</span> Enter Game
//       </button>
//     </div>
//   );
// }

// function GamePage() {
//   const [showRulesModal, setShowRulesModal] = useState(false);
//   const [currentGameRules, setCurrentGameRules] = useState({ title: '', rules: '' });
//   const [showTopPlayersModal, setShowTopPlayersModal] = useState(false);

//   const gameRulesContent = {
//     "Wisdom Warfare": {
//       title: "Wisdom Warfare",
//       rules: "Wisdom Warfare is a fast-paced trivia game. Answer questions quickly to gain points. Incorrect answers cost you points. The player with the most points at the end of three rounds wins the 'Crown of Knowledge'!",
//     },
//     "Mystery Spinner": {
//       title: "Mystery Spinner",
//       rules: "Spin the wheel to land on different categories and point values. Answer the question correctly to earn points. Beware of 'Bankrupt' or 'Lose a Turn' spaces! First to 5000 points wins.",
//     },
//     "Escape Room": {
//       title: "Escape Room",
//       rules: "Solve a series of puzzles and riddles within a time limit to 'escape'. Collaboration is key! Each puzzle solved unlocks the next stage. Fail to escape, and the game is over!",
//     },
//     "A. Crossword": {
//       title: "A. Crossword",
//       rules: "A classic crossword puzzle experience with a twist! Solve clues to fill in the grid. Use hints wisely as they are limited. Complete the crossword to reveal a hidden phrase.",
//     },
//   };

//   const topPlayersData = [
//     { name: "CyberWarrior", score: 9870 },
//     { name: "DataDiva", score: 9500 },
//     { name: "CodeNinja", score: 9230 },
//     { name: "LogicQueen", score: 8900 },
//     { name: "BrainiacX", score: 8750 },
//     { name: "PixelPilot", score: 8500 },
//     { name: "SyntaxSage", score: 8300 },
//     { name: "QuantumKid", score: 8100 },
//     { name: "StarGamer", score: 7900 },
//     { name: "MindBender", score: 7700 },
//   ];

//   const handleViewRules = (gameTitle) => {
//     setCurrentGameRules(gameRulesContent[gameTitle]);
//     setShowRulesModal(true);
//   };

//   const handleCloseRules = () => {
//     setShowRulesModal(false);
//     setCurrentGameRules({ title: '', rules: '' });
//   };

//   const handleShowTopPlayers = () => {
//     setShowTopPlayersModal(true);
//   };

//   const handleCloseTopPlayers = () => {
//     setShowTopPlayersModal(false);
//   };

//   const games = [
//     { name: "Wisdom Warfare", icon: "🧠" },
//     { name: "Mystery Spinner", icon: "🎡" },
//     { name: "Escape Room", icon: "🗝️" },
//     { name: "A. Crossword", icon: "📝" },
//   ];

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-indigo-950 flex flex-col items-center justify-center p-4 sm:p-6 font-inter relative">
//       <style>
//         {`
//           @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800;900&display=swap');
//           body { font-family: 'Inter', sans-serif; }
//           .drop-shadow-lg {
//             filter: drop-shadow(0 0 15px rgba(6, 182, 212, 0.7));
//           }
//           .drop-shadow-3xl {
//             filter: drop-shadow(0 0 20px rgba(6, 182, 212, 0.3));
//           }
//           .animate-pulse {
//             animation: pulse-glow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
//           }
//           @keyframes pulse-glow {
//             0%, 100% {
//               filter: drop-shadow(0 0 15px rgba(6, 182, 212, 0.7));
//               text-shadow: 0 0 5px rgba(6, 182, 212, 0.5);
//             }
//             50% {
//               filter: drop-shadow(0 0 28px rgba(6, 182, 212, 1));
//               text-shadow: 0 0 12px rgba(6, 182, 212, 1);
//             }
//           }
//           .custom-scrollbar::-webkit-scrollbar {
//             width: 8px;
//           }
//           .custom-scrollbar::-webkit-scrollbar-track {
//             background: #2d3748;
//             border-radius: 10px;
//           }
//           .custom-scrollbar::-webkit-scrollbar-thumb {
//             background: #06b6d4;
//             border-radius: 10px;
//           }
//           .custom-scrollbar::-webkit-scrollbar-thumb:hover {
//             background: #0ea5e9;
//           }
//         `}
//       </style>

//       <h1 className="text-5xl md:text-6xl font-black text-cyan-400 drop-shadow-lg text-center mb-6 animate-pulse leading-tight tracking-wider">
//         <span role="img" aria-label="swords" className="mr-3 text-6xl">⚔️</span> INTERACTIVE GAMIFIED LEARNING SYSTEM
//       </h1>

//       <div
//         onClick={handleShowTopPlayers}
//         className="cursor-pointer bg-gray-800 bg-opacity-70 backdrop-blur-sm rounded-full px-8 py-3 mb-10 shadow-xl border-2 border-cyan-600
//                    transform transition-all duration-300 hover:scale-105 hover:border-cyan-300 group
//                    shadow-cyan-500/20 hover:shadow-cyan-400/40 flex items-center justify-center space-x-3"
//       >
//         <span role="img" aria-label="trophy" className="text-3xl">🏆</span>
//         <span className="text-xl font-bold text-cyan-300 drop-shadow-[0_0_5px_rgba(6,182,212,0.5)]">
//           View Top Players
//         </span>
//       </div>

//       <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl w-full">
//         {games.map((game) => (
//           <GameCard
//             key={game.name}
//             title={game.name}
//             icon={game.icon}
//             onViewRules={() => handleViewRules(game.name)}
//           />
//         ))}
//       </div>

//       {showRulesModal && (
//         <RulesModal
//           title={currentGameRules.title}
//           rules={currentGameRules.rules}
//           onClose={handleCloseRules}
//         />
//       )}

//       {showTopPlayersModal && (
//         <TopPlayersModal
//           players={topPlayersData}
//           onClose={handleCloseTopPlayers}
//         />
//       )}
//     </div>
//   );
// }

// export default GamePage;
import React, { useState } from "react";
import GameUI from "./components/GameUI/GameUI"; // ✅ Import GameUI

// ---------------- Rules Modal ----------------
function RulesModal({ title, rules, onClose }) {
  if (!rules) return null;
  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center p-4 z-50">
      <div className="bg-gray-800 border-2 border-cyan-600 rounded-xl p-8 max-w-lg w-full relative shadow-3xl">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-cyan-300 hover:text-cyan-100 text-3xl font-bold transition-colors duration-200"
        >
          &times;
        </button>
        <h2 className="text-4xl font-extrabold text-cyan-300 mb-6 text-center">
          {title} Rules
        </h2>
        <div className="text-gray-200 text-lg leading-relaxed max-h-80 overflow-y-auto custom-scrollbar">
          <p>{rules}</p>
        </div>
      </div>
    </div>
  );
}

// ---------------- Top Players Modal ----------------
function TopPlayersModal({ players, onClose }) {
  if (!players) return null;
  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center p-4 z-50">
      <div className="bg-gray-800 border-2 border-cyan-600 rounded-xl p-8 max-w-lg w-full relative shadow-3xl">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-cyan-300 hover:text-cyan-100 text-3xl font-bold transition-colors duration-200"
        >
          &times;
        </button>
        <h2 className="text-4xl font-extrabold text-cyan-300 mb-6 text-center">
          🏆 Top Players
        </h2>
        <div className="text-gray-200 text-lg leading-relaxed max-h-80 overflow-y-auto custom-scrollbar">
          <ol className="list-decimal list-inside space-y-2">
            {players.map((player, index) => (
              <li
                key={index}
                className="flex justify-between items-center bg-gray-700 p-2 rounded-lg"
              >
                <span className="font-semibold text-cyan-200">{player.name}</span>
                <span className="text-gray-300 text-sm">
                  {player.score} points
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}

// ---------------- Game Card ----------------
function GameCard({ title, icon, onViewRules, onEnterGame }) {
  const [code, setCode] = useState("");

  return (
    <div className="bg-gray-900 rounded-3xl p-6 shadow-3xl border-2 border-cyan-600 relative transition-all duration-300 hover:scale-105">
      <h3 className="text-3xl font-extrabold text-cyan-300 mb-4 text-center">
        <span role="img" aria-label="game-icon" className="mr-2 text-3xl">
          {icon}
        </span>
        {title}
      </h3>

      <input
        type="text"
        placeholder="Enter game code"
        value={code}
        onChange={(e) => setCode(e.target.value)}
        className="w-full p-3 mb-4 bg-gray-800 border-2 border-cyan-700 rounded-lg text-white text-center"
      />

      <button
        onClick={() => onViewRules(title)}
        className="w-full py-2 mb-3 rounded-xl border-2 border-cyan-500 text-cyan-300 hover:bg-cyan-900"
      >
        📖 View Rules
      </button>

      <button
        onClick={() => onEnterGame(title, code)}
        className="w-full py-3 rounded-xl font-extrabold text-lg bg-cyan-600 text-white hover:bg-cyan-500"
      >
        🚀 Enter Game
      </button>
    </div>
  );
}

// ---------------- Main Game Page ----------------
function GamePage() {
  const [showRulesModal, setShowRulesModal] = useState(false);
  const [currentGameRules, setCurrentGameRules] = useState({ title: "", rules: "" });
  const [showTopPlayersModal, setShowTopPlayersModal] = useState(false);
  const [enteredGame, setEnteredGame] = useState(null);

  // Rules data
  const gameRulesContent = {
    "Wisdom Warfare": {
      title: "Wisdom Warfare",
      rules:
        "Wisdom Warfare is a fast-paced trivia game. Answer questions quickly to gain points. Incorrect answers cost you points. The player with the most points at the end of three rounds wins!",
    },
    "Mystery Spinner": {
      title: "Mystery Spinner",
      rules:
        "Spin the wheel, answer questions, and collect points. First to 5000 wins!",
    },
    "Escape Room": {
      title: "Escape Room",
      rules:
        "Solve puzzles to escape before time runs out. Work as a team!",
    },
    "A. Crossword": {
      title: "A. Crossword",
      rules:
        "Classic crossword with a twist. Solve all clues to reveal a hidden phrase.",
    },
  };

  const topPlayersData = [
    { name: "CyberWarrior", score: 9870 },
    { name: "DataDiva", score: 9500 },
    { name: "CodeNinja", score: 9230 },
    { name: "LogicQueen", score: 8900 },
  ];

  const handleViewRules = (gameTitle) => {
    setCurrentGameRules(gameRulesContent[gameTitle]);
    setShowRulesModal(true);
  };

  const handleEnterGame = (gameTitle, code) => {
    if (gameTitle === "Wisdom Warfare" && code === "WW123") {
      setEnteredGame("Wisdom Warfare");
    } else {
      alert("Invalid game code!");
    }
  };

  if (enteredGame === "Wisdom Warfare") {
    return <GameUI />; // ✅ Switch to GameUI
  }

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col items-center p-6">
      <h1 className="text-5xl font-black text-cyan-400 mb-6">
        ⚔️ INTERACTIVE GAMIFIED LEARNING
      </h1>

    <div
  onClick={() => setShowTopPlayersModal(true)}
  className="cursor-pointer bg-gray-800 rounded-full px-8 py-3 mb-10 border-2 border-cyan-600 hover:scale-105 flex items-center justify-center"
>
  🏆
  <span className="ml-2 font-bold text-cyan-400 glow-text">
    View Top Players
  </span>
</div>



      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl w-full">
        {Object.keys(gameRulesContent).map((game) => (
          <GameCard
            key={game}
            title={game}
            icon={
              game === "Wisdom Warfare"
                ? "🧠"
                : game === "Mystery Spinner"
                ? "🎡"
                : game === "Escape Room"
                ? "🗝️"
                : "📝"
            }
            onViewRules={handleViewRules}
            onEnterGame={handleEnterGame}
          />
        ))}
      </div>

      {showRulesModal && (
        <RulesModal
          title={currentGameRules.title}
          rules={currentGameRules.rules}
          onClose={() => setShowRulesModal(false)}
        />
      )}

      {showTopPlayersModal && (
        <TopPlayersModal
          players={topPlayersData}
          onClose={() => setShowTopPlayersModal(false)}
        />
      )}
    </div>
  );
}

export default GamePage;
