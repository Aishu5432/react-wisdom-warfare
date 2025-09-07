

/*
import React, { useState } from 'react';
import StudentLogin from './StudentLogin';
import TeacherLogin from './TeacherLogin'; // Updated import
import GamePage from './GamePage';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userData, setUserData] = useState(null);
  const [loginType, setLoginType] = useState(null);

  const handleLogin = (username, email, password, type) => {
    setUserData({ username, email, password, type });
    setIsLoggedIn(true);
    setLoginType(type);
  };

  const handleSelectLogin = (type) => {
    setLoginType(type);
    setIsLoggedIn(false);
  };

  if (!loginType) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-indigo-950 flex flex-col items-center justify-center p-4 font-inter">
        <h1 className="text-5xl md:text-6xl font-black text-cyan-400 drop-shadow-lg text-center mb-10 leading-tight tracking-wider">
          Welcome to Knowledge Royale!
        </h1>
        <div className="flex space-x-6">
          <button
            onClick={() => handleSelectLogin('student')}
            className="px-8 py-4 rounded-xl font-extrabold text-lg transition-all duration-300 bg-emerald-600 text-white hover:bg-emerald-500 shadow-lg shadow-emerald-500/40 hover:shadow-emerald-400/60"
          >
            Student Login
          </button>
          <button
            onClick={() => handleSelectLogin('teacher')}
            className="px-8 py-4 rounded-xl font-extrabold text-lg transition-all duration-300 bg-red-600 text-white hover:bg-red-500 shadow-lg shadow-red-500/40 hover:shadow-red-400/60"
          >
            Teacher Login
          </button>
        </div>
      </div>
    );
  }

  if (loginType === 'student' && !isLoggedIn) {
    return <StudentLogin onLogin={(name, email, password) => handleLogin(name, email, password, 'student')} />;
  }

  if (loginType === 'teacher' && !isLoggedIn) {
    return <TeacherLogin onLogin={(username, email, password) => handleLogin(username, email, password, 'teacher')} />; // Component name changed
  }

  if (isLoggedIn) {
    return <GamePage userData={userData} />;
  }
}

export default App;

*/


// import React, { useState } from 'react';
// import StudentLogin from './StudentLogin';
// import TeacherLogin from './TeacherLogin';
// import GamePage from './GamePage';
// import TeacherGameManagementPage from './TeacherGameManagementPage';

// function App() {
//   const [isLoggedIn, setIsLoggedIn] = useState(false);
//   const [userData, setUserData] = useState(null);
//   const [loginType, setLoginType] = useState(null);

//   const handleLogin = (username, email, password, type) => {
//     setUserData({ username, email, password, type });
//     setIsLoggedIn(true);
//     setLoginType(type);
//   };

//   const handleSelectLogin = (type) => {
//     setLoginType(type);
//     setIsLoggedIn(false);
//   };

//   if (!loginType) {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-indigo-950 flex flex-col items-center justify-center p-4 font-inter">
//         <h1 className="text-5xl md:text-6xl font-black text-cyan-400 drop-shadow-lg text-center mb-10 leading-tight tracking-wider">
//           Welcome to Interactive Gamified Learning System!
//         </h1>
//         <div className="flex space-x-6">
//           <button
//             onClick={() => handleSelectLogin('student')}
//             className="px-8 py-4 rounded-xl font-extrabold text-lg transition-all duration-300 bg-emerald-600 text-white hover:bg-emerald-500 shadow-lg shadow-emerald-500/40 hover:shadow-emerald-400/60"
//           >
//             Student Login
//           </button>
//           <button
//             onClick={() => handleSelectLogin('teacher')}
//             className="px-8 py-4 rounded-xl font-extrabold text-lg transition-all duration-300 bg-red-600 text-white hover:bg-red-500 shadow-lg shadow-red-500/40 hover:shadow-red-400/60"
//           >
//             Teacher Login
//           </button>
//         </div>
//       </div>
//     );
//   }

//   if (loginType === 'student' && !isLoggedIn) {
//     return <StudentLogin onLogin={(name, email, password) => handleLogin(name, email, password, 'student')} />;
//   }

//   if (loginType === 'teacher' && !isLoggedIn) {
//     return <TeacherLogin onLogin={(username, email, password) => handleLogin(username, email, password, 'teacher')} />;
//   }

//   if (isLoggedIn) {
//     if (loginType === 'student') {
//       return <GamePage userData={userData} />;
//     } else if (loginType === 'teacher') {
//       return <TeacherGameManagementPage userData={userData} />;
//     }
//   }

//   return null;
// }

// export default App;

/*
import React, { useState } from "react";
import OAuthLogin from "./OAuthLogin";

export default function App() {
  const [loginType, setLoginType] = useState(""); // "student" | "teacher"
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);

  const handleLogin = (name, email, _, type) => {
    setUser({ name, email, role: type });
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setUser(null);
    setIsLoggedIn(false);
    setLoginType("");
  };

  if (!loginType) {
    return (
      <div className="flex flex-col items-center justify-center h-screen gap-6 bg-gray-100">
        <h1 className="text-3xl font-bold">Choose Login Type</h1>
        <div className="flex gap-4">
          <button
            onClick={() => setLoginType("student")}
            className="px-6 py-3 bg-blue-600 text-white rounded-xl shadow-lg hover:bg-blue-700"
          >
            Student Login
          </button>
          <button
            onClick={() => setLoginType("teacher")}
            className="px-6 py-3 bg-green-600 text-white rounded-xl shadow-lg hover:bg-green-700"
          >
            Teacher Login
          </button>
        </div>
      </div>
    );
  }

  if (!isLoggedIn) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-50">
        <OAuthLogin
          onLogin={(name, email) =>
            handleLogin(name, email, "", loginType)
          }
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-200">
      <h1 className="text-2xl font-bold mb-4">
        Welcome {user.name} ({user.role})
      </h1>
      <p className="mb-6">{user.email}</p>
      <button
        onClick={handleLogout}
        className="px-6 py-3 bg-red-600 text-white rounded-xl shadow-lg hover:bg-red-700"
      >
        Logout
      </button>
    </div>
  );
}
  */

// src/App.js

// import React, { useState, useEffect } from "react";
// import { onAuthStateChanged, signOut } from "firebase/auth";
// import { doc, getDoc, setDoc } from "firebase/firestore";

// import { auth, db } from "./firebaseConfig";
// import OAuthLogin from "./OAuthLogin";
// import GamePage from "./GamePage";
// import TeacherGameManagementPage from "./TeacherGameManagementPage";

// export default function App() {
//   const [user, setUser] = useState(null);
//   const [role, setRole] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
//       if (currentUser) {
//         setUser(currentUser);

//         try {
//           const userRef = doc(db, "users", currentUser.uid);
//           const userDoc = await getDoc(userRef);

//           if (userDoc.exists()) {
//             // ✅ Use saved role
//             setRole(userDoc.data().role);
//           } else {
//             // ⚡ First time login → default student role
//             await setDoc(userRef, {
//               email: currentUser.email,
//               name: currentUser.displayName,
//               role: "student",
//             });
//             setRole("student");
//           }
//         } catch (err) {
//           console.error("Error fetching role:", err);
//           setRole("student"); // fallback if error
//         }
//       } else {
//         setUser(null);
//         setRole(null);
//       }
//       setLoading(false);
//     });

//     return () => unsubscribe();
//   }, []);

//   if (loading) {
//     return (
//       <div className="flex items-center justify-center min-h-screen bg-gray-900 text-cyan-300 text-2xl">
//         Loading...
//       </div>
//     );
//   }

//   if (!user) {
//     return (
//       <div className="flex items-center justify-center h-screen bg-gray-50">
//         <OAuthLogin
//           onLogin={(name, email) => console.log("Logged in as:", name, email)}
//         />
//       </div>
//     );
//   }

//   return (
//     <>
//       {role === "teacher" ? <TeacherGameManagementPage /> : <GamePage />}
//       <div className="absolute top-4 right-4">
//         <button
//           onClick={() => signOut(auth)}
//           className="bg-cyan-600 text-white px-4 py-2 rounded-lg shadow hover:bg-cyan-500 transition"
//         >
//           Logout
//         </button>
//       </div>
//     </>
//   );
// 

// import React, { useState } from "react";
// import WelcomePage from "./WelcomePage";
// import GamePage from "./GamePage";
// import TeacherGameManagementPage from "./TeacherGameManagementPage";

// function App() {
//   const [user, setUser] = useState(null);
//   const [role, setRole] = useState(null);
//   const [showPage, setShowPage] = useState(false); // Navigate to game pages

//   if (!user || !role) {
//     return <WelcomePage onLogin={(user, role) => { setUser(user); setRole(role); }} />;
//   }

//   if (!showPage) {
//     return (
//       <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white">
//         <h1 className="text-3xl mb-2">Welcome, {user.displayName}!</h1>
//         <p className="mb-6">{user.email}</p>
//         <button
//           onClick={() => setShowPage(true)}
//           className={`px-6 py-3 rounded-lg ${
//             role === "teacher" ? "bg-rose-600 hover:bg-rose-500" : "bg-cyan-600 hover:bg-cyan-500"
//           }`}
//         >
//           Continue
//         </button>
//       </div>
//     );
//   }

//   return role === "teacher" ? <TeacherGameManagementPage /> : <GamePage />;
// }

// export default App;


import React, { useState } from "react";
import WelcomePage from "./WelcomePage";
import GamePage from "./GamePage";
import TeacherGameManagementPage from "./TeacherGameManagementPage";
import GameUI from "./components/GameUI/GameUI";
import "./App.css";

function App() {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);
  const [showPage, setShowPage] = useState(false); 
  const [gameStarted, setGameStarted] = useState(false); // To show GameUI after entering code

  // 1️⃣ If user not logged in → show WelcomePage
  if (!user || !role) {
    return (
      <WelcomePage
        onLogin={(user, role) => {
          setUser(user);
          setRole(role);
        }}
      />
    );
  }

  // 2️⃣ After login, show Welcome screen before continuing
  if (!showPage) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white">
        <h1 className="text-3xl mb-2">Welcome, {user.displayName}!</h1>
        <p className="mb-6">{user.email}</p>
        <button
          onClick={() => setShowPage(true)}
          className={`px-6 py-3 rounded-lg ${
            role === "teacher"
              ? "bg-rose-600 hover:bg-rose-500"
              : "bg-cyan-600 hover:bg-cyan-500"
          }`}
        >
          Continue
        </button>
      </div>
    );
  }

  // 3️⃣ Teacher → TeacherGameManagementPage
  if (role === "teacher") {
    return <TeacherGameManagementPage />;
  }

  // 4️⃣ Student → If game started show GameUI, else GamePage
  return gameStarted ? (
    <GameUI />
  ) : (
    <GamePage onStartGame={() => setGameStarted(true)} />
  );
}

export default App;
