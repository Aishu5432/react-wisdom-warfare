// import React from "react";
// import { auth, googleProvider } from "./firebaseConfig";
// import { signInWithPopup } from "firebase/auth";

// function OAuthLogin({ role, onLoginSuccess }) {
//   const handleGoogleLogin = async () => {
//     try {
//       const result = await signInWithPopup(auth, googleProvider);
//       const user = result.user;
//       onLoginSuccess(user);
//     } catch (error) {
//       console.error("Google login failed:", error);
//     }
//   };

//   return (
//     <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white">
//       <h2 className="text-2xl mb-6">Sign in with Google as {role}</h2>
//       <button
//         onClick={handleGoogleLogin}
//         className={`px-6 py-3 rounded-lg ${
//           role === "teacher" ? "bg-rose-600 hover:bg-rose-500" : "bg-cyan-600 hover:bg-cyan-500"
//         }`}
//       >
//         Sign in with Google
//       </button>
//     </div>
//   );
// }

// export default OAuthLogin;

import React from "react";
import { auth, googleProvider } from "./firebaseConfig";
import { signInWithPopup } from "firebase/auth";

function OAuthLogin({ role, onLoginSuccess }) {
  const handleGoogleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      onLoginSuccess(user);
    } catch (error) {
      console.error("Google login failed:", error);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white">
      <h1 className="text-3xl font-bold text-cyan-400 mb-8 glow-text">
        Interactive Gamified Learning System
      </h1>
      <h2 className="text-xl mb-6">Sign in with Google as <span className="capitalize">{role}</span></h2>
      <button
        onClick={handleGoogleLogin}
        className={`px-6 py-3 rounded-lg font-semibold shadow-md transition-transform transform hover:scale-105 ${
          role === "teacher"
            ? "bg-rose-600 hover:bg-rose-500"
            : "bg-cyan-600 hover:bg-cyan-500"
        }`}
      >
        Sign in with Google
      </button>
    </div>
  );
}

export default OAuthLogin;
