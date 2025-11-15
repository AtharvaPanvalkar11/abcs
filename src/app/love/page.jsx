// "use client";

// import React, { useState, useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";

// export default function LovePage() {
//   const name = "Shubhra"; // <-- change name here

//   const [popped, setPopped] = useState(false);
//   const [hearts, setHearts] = useState([]);
//   const [showMessage, setShowMessage] = useState(false);

//   // --- HEART FOUNTAIN ---
//   function burstHearts(count = 14) {
//     const now = Date.now();
//     const newHearts = Array.from({ length: count }).map((_, i) => ({
//       id: `${now}-${i}`,
//       left: Math.random() * 120 - 10,
//       size: 18 + Math.floor(Math.random() * 26),
//       duration: 1600 + Math.floor(Math.random() * 1200),
//       rotate: Math.random() * 60 - 30,
//     }));
//     setHearts((h) => [...h, ...newHearts]);
//   }

//   function handleClick() {
//     setPopped(true);
//     setShowMessage(true);

//     burstHearts(18);
//     setTimeout(() => burstHearts(10), 220);

//     setTimeout(() => setShowMessage(false), 4500);
//   }

//   useEffect(() => {
//     if (!hearts.length) return;

//     const maxDur = Math.max(...hearts.map((h) => h.duration));
//     const timer = setTimeout(() => setHearts([]), maxDur + 200);
//     return () => clearTimeout(timer);
//   }, [hearts]);

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-pink-50 to-rose-100 p-6 relative overflow-hidden">
//       <div className="relative max-w-lg w-full rounded-3xl bg-white/80 backdrop-blur-md shadow-2xl p-8 text-center border border-pink-200">
//         <motion.h1
//           initial={{ y: -20, opacity: 0 }}
//           animate={{ y: 0, opacity: 1 }}
//           transition={{ type: "spring", stiffness: 100, damping: 12 }}
//           className="text-3xl md:text-4xl font-extrabold text-rose-600"
//         >
//           Sorry <span className="text-rose-700">{name}</span>,
//         </motion.h1>

//         <motion.p
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ delay: 0.15 }}
//           className="mt-3 text-gray-600"
//         >
//           I love you — and I'm really sorry. I hope this little page makes you
//           smile. 💌
//         </motion.p>

//         {/* HEART BUTTON */}
//         <div className="mt-6">
//           <motion.button
//             whileTap={{ scale: 0.9 }}
//             onClick={handleClick}
//             className={`relative inline-flex items-center justify-center gap-3 px-6 py-3 rounded-full shadow-lg focus:outline-none transform-gpu
//               ${
//                 popped
//                   ? "bg-rose-600 text-white"
//                   : "bg-white text-rose-600 border border-rose-200"
//               }`}
//             style={{
//               transition:
//                 "background-color 220ms, color 220ms, transform 220ms",
//             }}
//           >
//             <svg
//               className={`w-6 h-6 ${popped ? "scale-110" : ""}`}
//               viewBox="0 0 24 24"
//               fill="currentColor"
//             >
//               <path d="M12 21s-7-4.35-9-7.5C-0.5 7.5 5 3 7.5 6.5 9 8.5 12 10 12 10s3-1.5 4.5-3.5C19 3 24.5 7.5 21 13.5 19 16.5 12 21 12 21z" />
//             </svg>
//             <span className="font-semibold">Press the Heart</span>
//           </motion.button>
//         </div>

//         {/* Popup message */}
//         <AnimatePresence>
//           {showMessage && (
//             <motion.div
//               initial={{ opacity: 0, scale: 0.9, y: 10 }}
//               animate={{ opacity: 1, scale: 1, y: 0 }}
//               exit={{ opacity: 0, scale: 0.9 }}
//               transition={{ duration: 0.35 }}
//               className="mt-5"
//             >
//               <div className="inline-block bg-rose-50 border border-rose-100 px-4 py-2 rounded-full shadow-sm">
//                 <strong className="text-rose-600 mr-2">I love you</strong>
//                 <span className="text-gray-500">— forever & always</span>
//               </div>
//             </motion.div>
//           )}
//         </AnimatePresence>

//         {/* HEART FOUNTAIN */}
//         <div className="pointer-events-none absolute inset-0 overflow-hidden">
//           {hearts.map((h) => (
//             <motion.div
//               key={h.id}
//               initial={{ y: 0, opacity: 0, scale: 0.6 }}
//               animate={{
//                 y: -220 - Math.random() * 160,
//                 opacity: [1, 1, 0],
//                 scale: [1, 1.05],
//               }}
//               transition={{ duration: h.duration / 1000, ease: "easeOut" }}
//               style={{
//                 left: `${50 + h.left}%`,
//                 transformOrigin: "center bottom",
//               }}
//               className="absolute bottom-20"
//             >
//               <svg
//                 viewBox="0 0 24 24"
//                 width={h.size}
//                 height={h.size}
//                 style={{ transform: `rotate(${h.rotate}deg)` }}
//               >
//                 <path
//                   fill="#ff4d6d"
//                   d="M12.1 21.35l-1.1-.95C5.14 15.36 2 12.28 2 8.5 2 6 3.99 4 6.5 4c1.74 0 3.41.81 4.5 2.09C12.09 4.81 13.76 4 15.5 4 18.01 4 20 6 20 8.5c0 3.78-3.14 6.86-8.9 11.9l-1 0z"
//                 />
//               </svg>
//             </motion.div>
//           ))}
//         </div>

//         <div className="mt-6 text-sm text-gray-400">
//           Tip: Click the heart again ✨
//         </div>
//       </div>
//     </div>
//   );
// }
// "use client";

// import React, { useState, useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";

// export default function LovePage() {
//   const name = "Xyz"; // change name here

//   const [popped, setPopped] = useState(false);
//   const [hearts, setHearts] = useState([]);
//   const [showMessage, setShowMessage] = useState(false);

//   // --- HEART FOUNTAIN ---
//   function burstHearts(count = 14) {
//     const now = Date.now();
//     const newHearts = Array.from({ length: count }).map((_, i) => ({
//       id: `${now}-${i}`,
//       left: Math.random() * 120 - 10,
//       size: 20 + Math.floor(Math.random() * 26),
//       duration: 1600 + Math.floor(Math.random() * 1200),
//       rotate: Math.random() * 60 - 30,
//     }));
//     setHearts((h) => [...h, ...newHearts]);
//   }

//   function handleClick() {
//     setPopped(true);
//     setShowMessage(true);

//     burstHearts(18);
//     setTimeout(() => burstHearts(10), 220);

//     setTimeout(() => setShowMessage(false), 4500);
//   }

//   useEffect(() => {
//     if (!hearts.length) return;

//     const maxDur = Math.max(...hearts.map((h) => h.duration));
//     const timer = setTimeout(() => setHearts([]), maxDur + 200);
//     return () => clearTimeout(timer);
//   }, [hearts]);

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-pink-50 to-pink-200 p-6 relative overflow-hidden">
//       <div className="relative max-w-lg w-full rounded-3xl bg-white/80 backdrop-blur-md shadow-2xl p-8 text-center border border-pink-200">
//         <motion.h1
//           initial={{ y: -20, opacity: 0 }}
//           animate={{ y: 0, opacity: 1 }}
//           transition={{ type: "spring", stiffness: 100, damping: 12 }}
//           className="text-4xl font-extrabold text-pink-600"
//         >
//           Sorry <span className="text-pink-700">{name}</span>,
//         </motion.h1>

//         <motion.p
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ delay: 0.15 }}
//           className="mt-3 text-gray-600"
//         >
//           I love you — truly. Thanks for giving me a chance to make it right. 💗
//         </motion.p>

//         {/* HEART BUTTON */}
//         <div className="mt-6">
//           <motion.button
//             whileTap={{ scale: 0.9 }}
//             onClick={handleClick}
//             className={`relative inline-flex items-center justify-center gap-3 px-6 py-3 rounded-full shadow-lg focus:outline-none transform-gpu
//               ${
//                 popped
//                   ? "bg-pink-600 text-white"
//                   : "bg-white text-pink-600 border border-pink-300"
//               }`}
//             style={{
//               transition:
//                 "background-color 220ms, color 220ms, transform 220ms",
//             }}
//           >
//             {/* Pink button heart */}
//             <svg
//               className={`w-7 h-7 ${popped ? "scale-110" : ""}`}
//               viewBox="0 0 24 24"
//               fill="#ff80ab"
//             >
//               <path d="M12 21s-7-4.35-9-7.5C-0.5 7.5 5 3 7.5 6.5 9 8.5 12 10 12 10s3-1.5 4.5-3.5C19 3 24.5 7.5 21 13.5 19 16.5 12 21 12 21z" />
//             </svg>

//             <span className="font-semibold">Press the Heart</span>
//           </motion.button>
//         </div>

//         {/* Popup message */}
//         <AnimatePresence>
//           {showMessage && (
//             <motion.div
//               initial={{ opacity: 0, scale: 0.9, y: 10 }}
//               animate={{ opacity: 1, scale: 1, y: 0 }}
//               exit={{ opacity: 0, scale: 0.9 }}
//               transition={{ duration: 0.35 }}
//               className="mt-6"
//             >
//               <div className="inline-block bg-pink-50 border border-pink-100 px-4 py-2 rounded-full shadow-sm">
//                 <strong className="text-pink-600 mr-2">I love you</strong>
//                 <span className="text-gray-500">— and I always will 💗</span>
//               </div>
//             </motion.div>
//           )}
//         </AnimatePresence>

//         {/* HEART FOUNTAIN */}
//         <div className="pointer-events-none absolute inset-0 overflow-hidden">
//           {hearts.map((h) => (
//             <motion.div
//               key={h.id}
//               initial={{ y: 0, opacity: 0, scale: 0.8 }}
//               animate={{
//                 y: -240 - Math.random() * 180,
//                 opacity: [1, 1, 0],
//                 scale: [1, 1.1],
//               }}
//               transition={{ duration: h.duration / 1000, ease: "easeOut" }}
//               style={{
//                 left: `${50 + h.left}%`,
//                 transformOrigin: "center bottom",
//               }}
//               className="absolute bottom-20"
//             >
//               {/* PINK FOUNTAIN HEARTS */}
//               <svg
//                 viewBox="0 0 24 24"
//                 width={h.size}
//                 height={h.size}
//                 style={{ transform: `rotate(${h.rotate}deg)` }}
//               >
//                 <path
//                   fill="#ff80ab"
//                   d="M12.1 21.35l-1.1-.95C5.14 15.36 2 12.28 2 8.5 2 6 3.99 4 6.5 4c1.74 0 3.41.81 4.5 2.09C12.09 4.81 13.76 4 15.5 4 18.01 4 20 6 20 8.5c0 3.78-3.14 6.86-8.9 11.9l-1 0z"
//                 />
//               </svg>
//             </motion.div>
//           ))}
//         </div>

//         <div className="mt-6 text-sm text-gray-400">
//           Click the heart again for more pink magic ✨💗
//         </div>
//       </div>
//     </div>
//   );
// }
// Updated Next.js React love page with dual animations: inner pink hearts + outer red hearts

// "use client";
// import { useState } from "react";
// import { motion } from "framer-motion";

// export default function LovePage() {
//   const [pinkHearts, setPinkHearts] = useState([]);
//   const [redHearts, setRedHearts] = useState([]);

//   const makeHeart = (color) => ({
//     id: Math.random(),
//     left: Math.random() * window.innerWidth,
//     scale: Math.random() * 1.5 + 0.5,
//     color,
//   });

//   const triggerHearts = () => {
//     // pink hearts inside the box
//     const newPink = Array.from({ length: 12 }, () => makeHeart("#ff8ccf"));
//     setPinkHearts(newPink);

//     // red hearts across the whole screen
//     const newRed = Array.from({ length: 20 }, () => makeHeart("#ff4b4b"));
//     setRedHearts(newRed);

//     setTimeout(() => {
//       setPinkHearts([]);
//       setRedHearts([]);
//     }, 1500);
//   };

//   return (
//     <div className="relative w-full h-screen flex items-center justify-center bg-gradient-to-br from-pink-200 to-pink-500 overflow-hidden">

//       {/* OUTER RED HEARTS */}
//       {redHearts.map((h) => (
//         <motion.div
//           key={h.id}
//           initial={{ opacity: 1, y: 0, scale: h.scale }}
//           animate={{ opacity: 0, y: -300 }}
//           transition={{ duration: 1.4 }}
//           className="absolute select-none pointer-events-none"
//           style={{ left: h.left, fontSize: `${40 * h.scale}px`, color: h.color }}
//         >
//           ❤️
//         </motion.div>
//       ))}

//       <div className="bg-white/30 backdrop-blur-lg p-10 rounded-3xl shadow-2xl text-center border border-white/40 relative overflow-hidden max-w-md">
//         <h1 className="text-4xl font-bold text-pink-700 drop-shadow-md">Sorry XYZ ❤️</h1>
//         <p className="mt-4 text-lg text-pink-800 font-medium">
//           I love you... more than I can put into words.
//         </p>

//         {/* INNER PINK HEARTS */}
//         {pinkHearts.map((h) => (
//           <motion.div
//             key={h.id}
//             initial={{ opacity: 1, y: 0, scale: h.scale }}
//             animate={{ opacity: 0, y: -150 }}
//             transition={{ duration: 1.2 }}
//             className="absolute left-1/2 transform -translate-x-1/2 select-none"
//             style={{ fontSize: `${35 * h.scale}px`, bottom: 20, color: h.color }}
//           >
//             💗
//           </motion.div>
//         ))}

//         <button
//           onClick={triggerHearts}
//           className="mt-6 px-6 py-3 bg-pink-600 hover:bg-pink-700 text-white rounded-full shadow-lg transition-transform active:scale-95 text-xl font-semibold"
//         >
//           ❤️ I Love You
//         </button>
//       </div>
//     </div>
//   );
// }


// "use client";

// import React, { useState, useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";

// export default function LovePage() {
//   const name = "Xyz";

//   const [popped, setPopped] = useState(false);
//   const [pinkHearts, setPinkHearts] = useState([]);
//   const [redHearts, setRedHearts] = useState([]);
//   const [showMessage, setShowMessage] = useState(false);

//   // SHARED fountain animation logic (same as original)
//   function makeHearts(count, color, spread = 120) {
//     const now = Date.now();
//     return Array.from({ length: count }).map((_, i) => ({
//       id: `${now}-${color}-${i}`,
//       left: Math.random() * spread - spread / 2,
//       size: 20 + Math.floor(Math.random() * 26),
//       duration: 1600 + Math.floor(Math.random() * 1200),
//       rotate: Math.random() * 60 - 30,
//       color,
//     }));
//   }

//   function handleClick() {
//     setPopped(true);
//     setShowMessage(true);

//     // PINK (inside card)
//     setPinkHearts((h) => [...h, ...makeHearts(18, "#ff80ab")]);
//     setTimeout(() => {
//       setPinkHearts((h) => [...h, ...makeHearts(10, "#ff80ab")]);
//     }, 220);

//     // RED (outer screen)
//     setRedHearts((h) => [...h, ...makeHearts(26, "#ff4b4b", 200)]);
//     setTimeout(() => {
//       setRedHearts((h) => [...h, ...makeHearts(18, "#ff4b4b", 220)]);
//     }, 220);

//     setTimeout(() => setShowMessage(false), 4500);
//   }

//   // CLEAR animation after max duration
//   useEffect(() => {
//     const all = [...pinkHearts, ...redHearts];
//     if (!all.length) return;

//     const maxDur = Math.max(...all.map((h) => h.duration));
//     const timer = setTimeout(() => {
//       setPinkHearts([]);
//       setRedHearts([]);
//     }, maxDur + 300);

//     return () => clearTimeout(timer);
//   }, [pinkHearts, redHearts]);

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-pink-50 to-pink-200 p-6 relative overflow-hidden">
//       {/* ===== FULL SCREEN RED HEARTS ===== */}
//       <div className="pointer-events-none absolute inset-0 overflow-hidden z-0">
//         {redHearts.map((h) => (
//           <motion.div
//             key={h.id}
//             initial={{ y: 0, opacity: 0, scale: 0.8 }}
//             animate={{
//               y: -240 - Math.random() * 180,
//               opacity: [1, 1, 0],
//               scale: [1, 1.1],
//             }}
//             transition={{ duration: h.duration / 1000, ease: "easeOut" }}
//             style={{
//               left: `${50 + h.left}%`,
//               transformOrigin: "center bottom",
//             }}
//             className="absolute bottom-10"
//           >
//             <svg
//               viewBox="0 0 24 24"
//               width={h.size}
//               height={h.size}
//               style={{ transform: `rotate(${h.rotate}deg)` }}
//             >
//               <path
//                 fill={h.color}
//                 d="M12.1 21.35l-1.1-.95C5.14 15.36 2 12.28 2 8.5 2 6 3.99 4 6.5 4c1.74 0 3.41.81 4.5 2.09C12.09 4.81 13.76 4 15.5 4 18.01 4 20 6 20 8.5c0 3.78-3.14 6.86-8.9 11.9l-1 0z"
//               />
//             </svg>
//           </motion.div>
//         ))}
//       </div>

//       {/* ========== CARD ========== */}
//       <div className="relative max-w-lg w-full rounded-3xl bg-white/80 backdrop-blur-md shadow-2xl p-8 text-center border border-pink-200 z-10">
//         <motion.h1
//           initial={{ y: -20, opacity: 0 }}
//           animate={{ y: 0, opacity: 1 }}
//           transition={{ type: "spring", stiffness: 100, damping: 12 }}
//           className="text-4xl font-extrabold text-pink-600"
//         >
//           Sorry <span className="text-pink-700">{name}</span>,
//         </motion.h1>

//         <motion.p
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ delay: 0.15 }}
//           className="mt-3 text-gray-600"
//         >
//           I love you — truly. Thanks for giving me a chance to make it right. 💗
//         </motion.p>

//         {/* HEART BUTTON */}
//         <div className="mt-6">
//           <motion.button
//             whileTap={{ scale: 0.9 }}
//             onClick={handleClick}
//             className={`relative inline-flex items-center justify-center gap-3 px-6 py-3 rounded-full shadow-lg 
//               ${
//                 popped
//                   ? "bg-pink-600 text-white"
//                   : "bg-white text-pink-600 border border-pink-300"
//               }`}
//             style={{
//               transition:
//                 "background-color 220ms, color 220ms, transform 220ms",
//             }}
//           >
//             <svg
//               className={`w-7 h-7 ${popped ? "scale-110" : ""}`}
//               viewBox="0 0 24 24"
//               fill="#ff80ab"
//             >
//               <path d="M12 21s-7-4.35-9-7.5C-0.5 7.5 5 3 7.5 6.5 9 8.5 12 10 12 10s3-1.5 4.5-3.5C19 3 24.5 7.5 21 13.5 19 16.5 12 21 12 21z" />
//             </svg>

//             <span className="font-semibold">Press the Heart</span>
//           </motion.button>
//         </div>

//         {/* Popup message */}
//         <AnimatePresence>
//           {showMessage && (
//             <motion.div
//               initial={{ opacity: 0, scale: 0.9, y: 10 }}
//               animate={{ opacity: 1, scale: 1, y: 0 }}
//               exit={{ opacity: 0, scale: 0.9 }}
//               transition={{ duration: 0.35 }}
//               className="mt-6"
//             >
//               <div className="inline-block bg-pink-50 border border-pink-100 px-4 py-2 rounded-full shadow-sm">
//                 <strong className="text-pink-600 mr-2">I love you</strong>
//                 <span className="text-gray-500">— and I always will 💗</span>
//               </div>
//             </motion.div>
//           )}
//         </AnimatePresence>

//         {/* PINK HEARTS INSIDE CARD */}
//         <div className="pointer-events-none absolute inset-0 overflow-hidden">
//           {pinkHearts.map((h) => (
//             <motion.div
//               key={h.id}
//               initial={{ y: 0, opacity: 0, scale: 0.8 }}
//               animate={{
//                 y: -240 - Math.random() * 180,
//                 opacity: [1, 1, 0],
//                 scale: [1, 1.1],
//               }}
//               transition={{ duration: h.duration / 1000, ease: "easeOut" }}
//               style={{
//                 left: `${50 + h.left}%`,
//                 transformOrigin: "center bottom",
//               }}
//               className="absolute bottom-20"
//             >
//               <svg
//                 viewBox="0 0 24 24"
//                 width={h.size}
//                 height={h.size}
//                 style={{ transform: `rotate(${h.rotate}deg)` }}
//               >
//                 <path
//                   fill={h.color}
//                   d="M12.1 21.35l-1.1-.95C5.14 15.36 2 12.28 2 8.5 2 6 3.99 4 6.5 4c1.74 0 3.41.81 4.5 2.09C12.09 4.81 13.76 4 15.5 4 18.01 4 20 6 20 8.5c0 3.78-3.14 6.86-8.9 11.9l-1 0z"
//                 />
//               </svg>
//             </motion.div>
//           ))}
//         </div>

//         <div className="mt-6 text-sm text-gray-400">
//           Click the heart again for more pink magic ✨💗
//         </div>
//       </div>
//     </div>
//   );
// }


// "use client";

// import React, { useState, useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";

// export default function LovePage() {
//   const name = "Shubhra";

//   const [popped, setPopped] = useState(false);
//   const [pinkHearts, setPinkHearts] = useState([]);
//   const [redHearts, setRedHearts] = useState([]);
//   const [showMessage, setShowMessage] = useState(false);
//   const [messageShownOnce, setMessageShownOnce] = useState(false);

//   // HEART FOUNTAIN LOGIC (unchanged as you demanded)
//   function makeHearts(count, color, spread = 120) {
//     const now = Date.now();
//     return Array.from({ length: count }).map((_, i) => ({
//       id: `${now}-${color}-${i}`,
//       left: Math.random() * spread - spread / 2,
//       size: 26 + Math.floor(Math.random() * 32), // BIGGER outer hearts
//       duration: 1600 + Math.floor(Math.random() * 1200),
//       rotate: Math.random() * 60 - 30,
//       color,
//     }));
//   }

//   function handleClick() {
//     setPopped(true);

//     // ❗ Show message ONLY on first click
//     if (!messageShownOnce) {
//       setShowMessage(true);
//       setMessageShownOnce(true);

//       setTimeout(() => setShowMessage(false), 4500);
//     }

//     // PINK (inside card)
//     setPinkHearts((h) => [...h, ...makeHearts(18, "#ff80ab")]);
//     setTimeout(() => {
//       setPinkHearts((h) => [...h, ...makeHearts(10, "#ff80ab")]);
//     }, 220);

//     // RED (outer big hearts)
//     setRedHearts((h) => [...h, ...makeHearts(26, "#ff4b4b", 260)]);
//     setTimeout(() => {
//       setRedHearts((h) => [...h, ...makeHearts(18, "#ff4b4b", 280)]);
//     }, 220);
//   }

//   // Clear animation after hearts finish
//   useEffect(() => {
//     const all = [...pinkHearts, ...redHearts];
//     if (!all.length) return;

//     const maxDur = Math.max(...all.map((h) => h.duration));
//     const timer = setTimeout(() => {
//       setPinkHearts([]);
//       setRedHearts([]);
//     }, maxDur + 300);

//     return () => clearTimeout(timer);
//   }, [pinkHearts, redHearts]);

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-linear-to-b from-pink-50 to-pink-200 p-6 relative overflow-hidden">
//       {/* ===== FULL SCREEN RED HEARTS ===== */}
//       <div className="pointer-events-none absolute inset-0 overflow-hidden z-0">
//         {redHearts.map((h) => (
//           <motion.div
//             key={h.id}
//             initial={{ y: 0, opacity: 0, scale: 0.9 }}
//             animate={{
//               y: -260 - Math.random() * 220,
//               opacity: [1, 1, 0],
//               scale: [1, 1.15],
//             }}
//             transition={{ duration: h.duration / 1000, ease: "easeOut" }}
//             style={{
//               left: `${50 + h.left}%`,
//               transformOrigin: "center bottom",
//             }}
//             className="absolute bottom-10"
//           >
//             <svg
//               viewBox="0 0 24 24"
//               width={h.size}
//               height={h.size}
//               style={{ transform: `rotate(${h.rotate}deg)` }}
//             >
//               <path
//                 fill={h.color}
//                 d="M12.1 21.35l-1.1-.95C5.14 15.36 2 12.28 2 8.5 2 6 3.99 4 6.5 4c1.74 0 3.41.81 4.5 2.09C12.09 4.81 13.76 4 15.5 4 18.01 4 20 6 20 8.5c0 3.78-3.14 6.86-8.9 11.9l-1 0z"
//               />
//             </svg>
//           </motion.div>
//         ))}
//       </div>

//       {/* CARD */}
//       <div className="relative max-w-lg w-full rounded-3xl bg-white/80 backdrop-blur-md shadow-2xl p-8 text-center border border-pink-200 z-10">
//         <motion.h1
//           initial={{ y: -20, opacity: 0 }}
//           animate={{ y: 0, opacity: 1 }}
//           transition={{ type: "spring", stiffness: 100, damping: 12 }}
//           className="text-4xl font-extrabold text-pink-600"
//         >
//           Sorry <span className="text-pink-700">{name}</span>,
//         </motion.h1>

//         <motion.p
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ delay: 0.15 }}
//           className="mt-3 text-gray-600"
//         >
//           I love you 💗
//         </motion.p>

//         {/* HEART BUTTON */}
//         <div className="mt-6">
//           <motion.button
//             whileTap={{ scale: 0.9 }}
//             onClick={handleClick}
//             className={`relative inline-flex items-center justify-center gap-3 px-6 py-3 rounded-full shadow-lg 
//               ${
//                 popped
//                   ? "bg-pink-600 text-white"
//                   : "bg-white text-pink-600 border border-pink-300"
//               }`}
//             style={{
//               transition:
//                 "background-color 220ms, color 220ms, transform 220ms",
//             }}
//           >
//             <svg
//               className={`w-7 h-7 ${popped ? "scale-110" : ""}`}
//               viewBox="0 0 24 24"
//               fill="#ff80ab"
//             >
//               <path d="M12 21s-7-4.35-9-7.5C-0.5 7.5 5 3 7.5 6.5 9 8.5 12 10 12 10s3-1.5 4.5-3.5C19 3 24.5 7.5 21 13.5 19 16.5 12 21 12 21z" />
//             </svg>

//             <span className="font-semibold">Press the Heart</span>
//           </motion.button>
//         </div>

//         {/* MESSAGE — only first click */}
//         <AnimatePresence>
//           {showMessage && (
//             <motion.div
//               initial={{ opacity: 0, scale: 0.9, y: 10 }}
//               animate={{ opacity: 1, scale: 1, y: 0 }}
//               exit={{ opacity: 0, scale: 0.9 }}
//               transition={{ duration: 0.35 }}
//               className="mt-6"
//             >
//               <div className="inline-block bg-pink-50 border border-pink-100 px-4 py-2 rounded-full shadow-sm">
//                 <strong className="text-pink-600 mr-2">I love you</strong>
//                 <span className="text-gray-500">— and I always will 💗</span>
//               </div>
//             </motion.div>
//           )}
//         </AnimatePresence>

//         {/* PINK HEARTS INSIDE CARD */}
//         <div className="pointer-events-none absolute inset-0 overflow-hidden">
//           {pinkHearts.map((h) => (
//             <motion.div
//               key={h.id}
//               initial={{ y: 0, opacity: 0, scale: 0.8 }}
//               animate={{
//                 y: -240 - Math.random() * 180,
//                 opacity: [1, 1, 0],
//                 scale: [1, 1.1],
//               }}
//               transition={{ duration: h.duration / 1000, ease: "easeOut" }}
//               style={{
//                 left: `${50 + h.left}%`,
//                 transformOrigin: "center bottom",
//               }}
//               className="absolute bottom-20"
//             >
//               <svg
//                 viewBox="0 0 24 24"
//                 width={h.size}
//                 height={h.size}
//                 style={{ transform: `rotate(${h.rotate}deg)` }}
//               >
//                 <path
//                   fill={h.color}
//                   d="M12.1 21.35l-1.1-.95C5.14 15.36 2 12.28 2 8.5 2 6 3.99 4 6.5 4c1.74 0 3.41.81 4.5 2.09C12.09 4.81 13.76 4 15.5 4 18.01 4 20 6 20 8.5c0 3.78-3.14 6.86-8.9 11.9l-1 0z"
//                 />
//               </svg>
//             </motion.div>
//           ))}
//         </div>

//         <div className="mt-6 text-sm text-gray-400">
//           Click it again and create waves✨💗
//         </div>
//       </div>
//     </div>
//   );
// }
"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LovePage() {
  const name = "Shubhra";

  const [popped, setPopped] = useState(false);
  const [pinkHearts, setPinkHearts] = useState([]);
  const [redHearts, setRedHearts] = useState([]);
  const [showMessage, setShowMessage] = useState(false);
  const [messageShownOnce, setMessageShownOnce] = useState(false);

  function makeHearts(count, color, spread = 120) {
    const now = Date.now();
    return Array.from({ length: count }).map((_, i) => ({
      id: `${now}-${color}-${i}`,
      left: Math.random() * spread - spread / 2,
      size: 26 + Math.floor(Math.random() * 32),
      duration: 1600 + Math.floor(Math.random() * 1200),
      rotate: Math.random() * 60 - 30,
      color,
    }));
  }

  function handleClick() {
    setPopped(true);

    if (!messageShownOnce) {
      setShowMessage(true);
      setMessageShownOnce(true);
      setTimeout(() => setShowMessage(false), 4500);
    }

    setPinkHearts((h) => [...h, ...makeHearts(18, "#ff80ab")]);
    setTimeout(() => {
      setPinkHearts((h) => [...h, ...makeHearts(10, "#ff80ab")]);
    }, 220);

    setRedHearts((h) => [...h, ...makeHearts(26, "#ff4b4b", 260)]);
    setTimeout(() => {
      setRedHearts((h) => [...h, ...makeHearts(18, "#ff4b4b", 280)]);
    }, 220);
  }

  useEffect(() => {
    const all = [...pinkHearts, ...redHearts];
    if (!all.length) return;

    const maxDur = Math.max(...all.map((h) => h.duration));
    const timer = setTimeout(() => {
      setPinkHearts([]);
      setRedHearts([]);
    }, maxDur + 300);

    return () => clearTimeout(timer);
  }, [pinkHearts, redHearts]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-b from-pink-50 to-pink-200 p-6 relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 overflow-hidden z-0">
        {redHearts.map((h) => (
          <motion.div
            key={h.id}
            initial={{ y: 0, opacity: 0, scale: 0.9 }}
            animate={{
              y: -260 - Math.random() * 220,
              opacity: [1, 1, 0],
              scale: [1, 1.15],
            }}
            transition={{ duration: h.duration / 1000, ease: "easeOut" }}
            style={{
              left: `${50 + h.left}%`,
              transformOrigin: "center bottom",
            }}
            className="absolute bottom-10"
          >
            <svg
              viewBox="0 0 24 24"
              width={h.size}
              height={h.size}
              style={{ transform: `rotate(${h.rotate}deg)` }}
            >
              <path
                fill={h.color}
                d="M12.1 21.35l-1.1-.95C5.14 15.36 2 12.28 2 8.5 2 6 3.99 4 6.5 4c1.74 0 3.41.81 4.5 2.09C12.09 4.81 13.76 4 15.5 4 18.01 4 20 6 20 8.5c0 3.78-3.14 6.86-8.9 11.9l-1 0z"
              />
            </svg>
          </motion.div>
        ))}
      </div>

      <div className="relative max-w-lg w-full rounded-3xl bg-white/80 backdrop-blur-md shadow-2xl p-8 text-center border border-pink-200 z-10">
        <motion.h1
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 100, damping: 12 }}
          className="text-4xl font-extrabold text-pink-600"
        >
          Sorry <span className="text-pink-700">{name}</span>,
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.15 }}
          className="mt-3 text-gray-600"
        >
          I love you 💗  <br />Shh❤️❤️
        </motion.p>

        <div className="mt-6">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={handleClick}
            className={`relative inline-flex items-center justify-center gap-3 px-6 py-3 rounded-full shadow-lg ${
              popped
                ? "bg-pink-600 text-white"
                : "bg-white text-pink-600 border border-pink-300"
            }`}
            style={{
              transition:
                "background-color 220ms, color 220ms, transform 220ms",
            }}
          >
            <svg
              className={`w-7 h-7 ${popped ? "scale-110" : ""}`}
              viewBox="0 0 24 24"
              fill="#ff80ab"
            >
              <path d="M12 21s-7-4.35-9-7.5C-0.5 7.5 5 3 7.5 6.5 9 8.5 12 10 12 10s3-1.5 4.5-3.5C19 3 24.5 7.5 21 13.5 19 16.5 12 21 12 21z" />
            </svg>
            <span className="font-semibold">Press the Heart</span>
          </motion.button>
        </div>

        <AnimatePresence>
          {showMessage && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.35 }}
              className="mt-6"
            >
              <div className="inline-block bg-pink-50 border border-pink-100 px-4 py-2 rounded-full shadow-sm">
                <strong className="text-pink-600 mr-2">I love you</strong>
                <span className="text-gray-500">— and I always will 💗</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {pinkHearts.map((h) => (
            <motion.div
              key={h.id}
              initial={{ y: 0, opacity: 0, scale: 0.8 }}
              animate={{
                y: -240 - Math.random() * 180,
                opacity: [1, 1, 0],
                scale: [1, 1.1],
              }}
              transition={{ duration: h.duration / 1000, ease: "easeOut" }}
              style={{
                left: `${50 + h.left}%`,
                transformOrigin: "center bottom",
              }}
              className="absolute bottom-20"
            >
              <svg
                viewBox="0 0 24 24"
                width={h.size}
                height={h.size}
                style={{ transform: `rotate(${h.rotate}deg)` }}
              >
                <path
                  fill={h.color}
                  d="M12.1 21.35l-1.1-.95C5.14 15.36 2 12.28 2 8.5 2 6 3.99 4 6.5 4c1.74 0 3.41.81 4.5 2.09C12.09 4.81 13.76 4 15.5 4 18.01 4 20 6 20 8.5c0 3.78-3.14 6.86-8.9 11.9l-1 0z"
                />
              </svg>
            </motion.div>
          ))}
        </div>

        <div className="mt-6 text-sm text-gray-400">
          Click it again and create waves✨💗
        </div>
      </div>
    </div>
  );
}