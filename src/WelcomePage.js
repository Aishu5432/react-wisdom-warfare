// import React, { useState } from "react";
// import OAuthLogin from "./OAuthLogin";

// function WelcomePage({ onLogin }) {
//   const [selectedRole, setSelectedRole] = useState(null);

//   if (!selectedRole) {
//     return (
//       <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white">
//         <h2 className="text-2xl mb-6">Login as:</h2>
//         <div className="flex gap-6">
//           <button
//             onClick={() => setSelectedRole("student")}
//             className="px-6 py-3 bg-cyan-600 rounded-lg hover:bg-cyan-500"
//           >
//             Student
//           </button>
//           <button
//             onClick={() => setSelectedRole("teacher")}
//             className="px-6 py-3 bg-rose-600 rounded-lg hover:bg-rose-500"
//           >
//             Teacher
//           </button>
//         </div>
//       </div>
//     );
//   }

//   return <OAuthLogin role={selectedRole} onLoginSuccess={(user) => onLogin(user, selectedRole)} />;
// }

// export default WelcomePage;
import React, { useState } from "react";
import OAuthLogin from "./OAuthLogin";

function WelcomePage({ onLogin }) {
  const [selectedRole, setSelectedRole] = useState(null);

  if (!selectedRole) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white">
        <h1 className="text-3xl font-bold text-cyan-400 mb-8 glow-text">
          Interactive Gamified Learning System
        </h1>
        <h2 className="text-xl mb-6">Login as:</h2>
        <div className="flex gap-6">
          <button
            onClick={() => setSelectedRole("student")}
            className="px-6 py-3 bg-cyan-600 rounded-lg font-semibold hover:bg-cyan-500 shadow-md transition-transform transform hover:scale-105"
          >
            Student
          </button>
          <button
            onClick={() => setSelectedRole("teacher")}
            className="px-6 py-3 bg-rose-600 rounded-lg font-semibold hover:bg-rose-500 shadow-md transition-transform transform hover:scale-105"
          >
            Teacher
          </button>
        </div>
      </div>
    );
  }

  return (
    <OAuthLogin
      role={selectedRole}
      onLoginSuccess={(user) => onLogin(user, selectedRole)}
    />
  );
}

export default WelcomePage;
