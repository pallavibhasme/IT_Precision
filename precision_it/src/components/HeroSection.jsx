// import React from "react";
// import Navbar from "./Navbar";

// export default function HeroSection() {
//   return (
//     <section className="relative h-[87vh] flex items-center mt-18">
//       <Navbar />
//       {/* Background Image with Light Overlay */}
//       <div className="absolute inset-0">
//         <img
//           src="src/assets/hero1.png"
//           alt="Online learning"
//           className="w-full h-full object-cover backdrop-blur-xs"
//         />
//         {/* Light overlay for readability */}
//         <div className="absolute inset-0 "></div>
//       </div>

//       {/* Content */}
//       <div className="relative z-10 max-w-7xl mx-auto px-6 py-12 w-full ">
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
//           {/* Left Content */}
//           <div className="space-y-6">
            

//             <h1 className="text-5xl lg:text-6xl font-bold text-white leading-tight">
//               Courses that are
//               <span className="block text-white mt-2">
//                 best for your career
//               </span>
//             </h1>

//             <p className="text-xl text-white leading-relaxed">
//               Learn From The Experts, Become An Expert. Join live online classes
//               with industry professionals and get hands-on experience with
//               real-world projects.
//             </p>

//             {/* Features List */}
//             <div className="space-y-3">
//               <div className="flex items-center space-x-3">
//                 <div className="bg-green-100 rounded-full p-1">
//                   <svg
//                     className="w-5 h-5 text-green-600"
//                     fill="none"
//                     stroke="currentColor"
//                     viewBox="0 0 24 24"
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth={2}
//                       d="M5 13l4 4L19 7"
//                     />
//                   </svg>
//                 </div>
//                 <span className="text-white font-medium">
//                   Live Interactive Sessions
//                 </span>
//               </div>
//               <div className="flex items-center space-x-3">
//                 <div className="bg-green-100 rounded-full p-1">
//                   <svg
//                     className="w-5 h-5 text-green-600"
//                     fill="none"
//                     stroke="currentColor"
//                     viewBox="0 0 24 24"
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth={2}
//                       d="M5 13l4 4L19 7"
//                     />
//                   </svg>
//                 </div>
//                 <span className="text-white font-medium">
//                   Industry-Experienced Trainers
//                 </span>
//               </div>
//               <div className="flex items-center space-x-3">
//                 <div className="bg-green-100 rounded-full p-1">
//                   <svg
//                     className="w-5 h-5 text-green-600"
//                     fill="none"
//                     stroke="currentColor"
//                     viewBox="0 0 24 24"
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth={2}
//                       d="M5 13l4 4L19 7"
//                     />
//                   </svg>
//                 </div>
//                 <span className="text-white font-medium">
//                   100% Placement Assistance
//                 </span>
//               </div>
//             </div>
//           </div>

//           {/* Right side - empty for background image visibility */}
//           <div className="hidden lg:block"></div>
//         </div>
//       </div>
//     </section>
//   );
// }


import React from "react";
import Navbar from "./Navbar";
import { Phone, Mail, MapPin } from "lucide-react";

export default function HeroSection() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden -mt-4">
        {/* Background Image with Enhanced Overlay */}
        <div className="absolute inset-0">
          <img
            src="src/assets/hero2.png"
            alt="Online learning environment"
            className="w-full h-full object-cover"
          />
          {/* Multi-layer gradient overlay for better text readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/60 via-blue-900/40 to-red-300/50"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
        </div>

        {/* Content Container */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-16 w-full">
          <div className="max-w-3xl">
            {/* Badge */}
            {/* <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-4 py-2 mb-8 shadow-lg">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
              <span className="text-white/90 text-sm font-medium">
                Trusted by 10,000+ Students
              </span>
            </div> */}

            {/* Main Heading */}
            <h1 className="text-5xl lg:text-7xl font-bold text-white leading-tight mb-6 drop-shadow-2xl">
              Learn Today.
              <span className="block mt-3 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 drop-shadow-none">
                Lead Tomorrow.
              </span>
            </h1>

            {/* Subheading */}
            <p className="text-xl lg:text-2xl text-gray-100 mb-8 font-medium drop-shadow-lg max-w-2xl leading-relaxed">
              Transform your career with expert-led training and
              industry-recognized certifications
            </p>
          </div>

          {/* Floating Certification Badges - Enhanced */}
          <div className="  left-6 hidden lg:flex items-center gap-6">
            {/* MSME Badge */}
            <div className="group ">
              <img
                src="src/assets/41.png"
                alt="MSME Certified"
                className="w-26 h-26 object-contain"
              />
            </div>

            {/* ISO Badge */}
            <div className="group ml-2">
              <img
                src="src/assets/iso.png"
                alt="ISO Certified"
                className="w-32 h-32  object-contain"
              />
            </div>

            {/* IAF Badge */}
            <div className="group ">
              <img
                src="src/assets/iaf.png"
                alt="IAF Certified"
                className="w-32 h-32  object-contain"
              />
            </div>
          </div>
        </div>

        {/* Decorative gradient orbs */}
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl opacity-30 animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/3 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl opacity-30 animate-pulse delay-1000"></div>
      </section>

      {/* Contact Info Bar - Enhanced */}
      <div className="relative bg-white border-t border-gray-200 shadow-lg">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            {/* Phone */}
            <a
              href="tel:+917517011323"
              className="group flex items-center gap-3 hover:scale-105 transition-transform duration-200"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow">
                <Phone className="w-5 h-5 text-white" />
              </div>
              <div className="text-left">
                <div className="text-xs text-gray-500 font-medium">Call Us</div>
                <div className="text-gray-900 font-semibold">
                  +91 7517011323
                </div>
              </div>
            </a>

            {/* Email */}
            <a
              href="mailto:training@it-precision.com"
              className="group flex items-center gap-3 hover:scale-105 transition-transform duration-200"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow">
                <Mail className="w-5 h-5 text-white" />
              </div>
              <div className="text-left">
                <div className="text-xs text-gray-500 font-medium">
                  Email Us
                </div>
                <div className="text-gray-900 font-semibold">
                  training@it-precision.com
                </div>
              </div>
            </a>

            {/* Location */}
            <div className="group flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-pink-500 to-pink-600 flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow">
                <MapPin className="w-5 h-5 text-white" />
              </div>
              <div className="text-left">
                <div className="text-xs text-gray-500 font-medium">
                  Visit Us
                </div>
                <div className="text-gray-900 font-semibold">Nagpur, India</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
// he wants like  <nav className="bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-900 shadow-lg fixed w-full top-0 z-50">
       
// import React from "react";
// import { motion } from "framer-motion";

// export default function HeroSection() {
//   return (
//     <section className="relative overflow-hidden bg-gradient-to-r from-[#E6ECFF] to-[#F8FAFC] py-24 px-6 mt-10 lg:px-16">
//       {/* Decorative Background Image */}
//       <div
//         className="absolute w-full h-full inset-0 bg-cover bg-center opacity-70  from-bg-red-300/20 to-bg-blue-300/10"
//         style={{
//           backgroundImage:
//             "url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1400&q=80')",
//         }}
//       ></div>

//       <div className="relative max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 items-center gap-12">
//         {/* Left Text Section */}
//         <motion.div
//           className="text-left space-y-6"
//           initial={{ opacity: 0, x: -50 }}
//           animate={{ opacity: 1, x: 0 }}
//           transition={{ duration: 0.8 }}
//         >
//           <h1 className="text-5xl font-semibold bg-clip-text text-white bg-gradient-to-r from-[#1C398E] to-[#9C27B0] leading-tight">
//             Empower Your Learning Journey
//           </h1>
//           <p className="text-lg text-white max-w-md">
//             Explore, discover, and achieve your goals with powerful insights and
//             smart tools built to enhance your experience.
//           </p>

//           <div className="pt-4">
//             <motion.button
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//               className="px-8 py-3 rounded-full text-white font-semibold shadow-lg bg-gradient-to-r from-[#1C398E] to-[#9C27B0] hover:from-[#9C27B0] hover:to-[#1C398E] transition-all"
//             >
//               Get Started
//             </motion.button>
//           </div>
//         </motion.div>

//         {/* Right Animation Section */}
//         <motion.div
//           className="relative flex justify-center items-center"
//           initial={{ opacity: 0, scale: 0.9 }}
//           animate={{ opacity: 1, scale: 1 }}
//           transition={{ duration: 1 }}
//         >
//           {/* Simple animated blob */}
//           <motion.div
//             className="absolute w-80 h-80 bg-gradient-to-r from-[#1C398E] to-[#9C27B0] rounded-full blur-3xl opacity-20"
//             animate={{
//               scale: [1, 1.1, 1],
//               x: [0, 15, 0],
//               y: [0, -10, 0],
//             }}
//             transition={{
//               duration: 6,
//               repeat: Infinity,
//               ease: "easeInOut",
//             }}
//           ></motion.div>

//           <motion.img
//             src="https://cdn-icons-png.flaticon.com/512/906/906175.png"
//             alt="Hero Graphic"
//             className="relative w-64 z-10"
//             initial={{ y: 20, opacity: 0 }}
//             animate={{ y: 0, opacity: 1 }}
//             transition={{ duration: 1, delay: 0.3 }}
//           />
//         </motion.div>
//       </div>
//     </section>
//   );
// }
// ummm good but not tooo



// import React from "react";
// import { motion } from "framer-motion";

// export default function HeroSection() {
//   return (
//     <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 py-24 px-6 mt-10 lg:px-16">
//       {/* Animated gradient orbs */}
//       <div className="absolute inset-0 overflow-hidden">
//         <motion.div
//           className="absolute top-0 -left-40 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30"
//           animate={{
//             scale: [1, 1.2, 1],
//             x: [0, 50, 0],
//             y: [0, 30, 0],
//           }}
//           transition={{
//             duration: 8,
//             repeat: Infinity,
//             ease: "easeInOut",
//           }}
//         />
//         <motion.div
//           className="absolute top-40 -right-40 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30"
//           animate={{
//             scale: [1, 1.3, 1],
//             x: [0, -50, 0],
//             y: [0, -40, 0],
//           }}
//           transition={{
//             duration: 10,
//             repeat: Infinity,
//             ease: "easeInOut",
//           }}
//         />
//         <motion.div
//           className="absolute -bottom-32 left-1/2 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30"
//           animate={{
//             scale: [1, 1.15, 1],
//             x: [0, -30, 0],
//           }}
//           transition={{
//             duration: 7,
//             repeat: Infinity,
//             ease: "easeInOut",
//           }}
//         />
//       </div>

//       {/* Grid pattern overlay */}
//       <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.05)_1px,transparent_1px)] bg-[size:64px_64px]" />

//       <div className="relative max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 items-center gap-12">
//         {/* Left Text Section */}
//         <motion.div
//           className="text-left space-y-6 z-10"
//           initial={{ opacity: 0, y: 30 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8, ease: "easeOut" }}
//         >
//           <motion.h1
//             className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 leading-tight"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ duration: 1, delay: 0.2 }}
//           >
//             Empower Your Learning Journey
//           </motion.h1>
//           <motion.p
//             className="text-xl text-gray-300 max-w-md leading-relaxed"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ duration: 0.8, delay: 0.4 }}
//           >
//             Explore, discover, and achieve your goals with powerful insights and
//             smart tools built to enhance your experience.
//           </motion.p>

//           <motion.div
//             className="pt-4 flex gap-4"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ duration: 0.8, delay: 0.6 }}
//           >
//             <motion.button
//               whileHover={{
//                 scale: 1.05,
//                 boxShadow: "0 20px 60px rgba(147, 51, 234, 0.5)",
//               }}
//               whileTap={{ scale: 0.95 }}
//               className="px-8 py-4 rounded-full text-white font-semibold shadow-2xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 transition-all relative overflow-hidden group"
//             >
//               <span className="relative z-10">Get Started</span>
//               <motion.div
//                 className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20"
//                 initial={false}
//                 transition={{ duration: 0.3 }}
//               />
//             </motion.button>
//             <motion.button
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//               className="px-8 py-4 rounded-full text-white font-semibold border-2 border-purple-400 hover:bg-purple-400/10 transition-all"
//             >
//               Learn More
//             </motion.button>
//           </motion.div>
//         </motion.div>

//         {/* Right Animation Section */}
//         <motion.div
//           className="relative flex justify-center items-center h-[500px]"
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ duration: 1 }}
//         >
//           {/* Floating particles */}
//           {[...Array(12)].map((_, i) => (
//             <motion.div
//               key={i}
//               className="absolute w-2 h-2 bg-purple-400 rounded-full"
//               style={{
//                 left: `${Math.random() * 100}%`,
//                 top: `${Math.random() * 100}%`,
//               }}
//               animate={{
//                 y: [0, -30, 0],
//                 opacity: [0.2, 1, 0.2],
//                 scale: [1, 1.5, 1],
//               }}
//               transition={{
//                 duration: 3 + Math.random() * 2,
//                 repeat: Infinity,
//                 delay: Math.random() * 2,
//                 ease: "easeInOut",
//               }}
//             />
//           ))}

//           {/* Central glowing ring */}
//           <motion.div
//             className="absolute w-72 h-72 rounded-full border-4 border-purple-500/30"
//             animate={{
//               rotate: 360,
//               scale: [1, 1.1, 1],
//             }}
//             transition={{
//               rotate: { duration: 20, repeat: Infinity, ease: "linear" },
//               scale: { duration: 4, repeat: Infinity, ease: "easeInOut" },
//             }}
//           />
//           <motion.div
//             className="absolute w-80 h-80 rounded-full border-2 border-blue-500/20"
//             animate={{
//               rotate: -360,
//               scale: [1, 1.15, 1],
//             }}
//             transition={{
//               rotate: { duration: 15, repeat: Infinity, ease: "linear" },
//               scale: { duration: 5, repeat: Infinity, ease: "easeInOut" },
//             }}
//           />

//           {/* Central icon with glow */}
//           <motion.div
//             className="relative z-10 bg-gradient-to-br from-purple-600 to-pink-600 p-12 rounded-3xl shadow-2xl"
//             animate={{
//               y: [0, -20, 0],
//             }}
//             transition={{
//               duration: 4,
//               repeat: Infinity,
//               ease: "easeInOut",
//             }}
//           >
//             <motion.img
//               src="https://cdn-icons-png.flaticon.com/512/906/906175.png"
//               alt="Hero Graphic"
//               className="w-32 h-32 drop-shadow-2xl"
//               animate={{
//                 rotate: [0, 5, -5, 0],
//               }}
//               transition={{
//                 duration: 3,
//                 repeat: Infinity,
//                 ease: "easeInOut",
//               }}
//             />
//             <motion.div
//               className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl blur-2xl opacity-60"
//               animate={{
//                 scale: [1, 1.2, 1],
//                 opacity: [0.4, 0.7, 0.4],
//               }}
//               transition={{
//                 duration: 3,
//                 repeat: Infinity,
//                 ease: "easeInOut",
//               }}
//             />
//           </motion.div>
//         </motion.div>
//       </div>
//     </section>
//   );
// }
// good animtion but too much

// import React from "react";
// import { motion } from "framer-motion";

// export default function HeroSection() {
//   return (
//     <section className="relative overflow-hidden bg-white py-24 px-6 -mt-6 lg:px-16">
//       {/* Subtle background pattern */}
//       <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50" />

//       <div className="relative max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 items-center gap-16">
//         {/* Left Text Section */}
//         <motion.div
//           className="text-left space-y-8"
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6 }}
//         >
//           <h1 className="text-6xl font-bold text-gray-900 leading-tight">
//             Empower Your{" "}
//             <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
//              SAP Learning Journey
//             </span>
//           </h1>
//           <p className="text-xl text-gray-600 leading-relaxed">
//             Explore, discover, and achieve your goals with powerful insights and
//             smart tools built to enhance your experience.
//           </p>

//           <div className="flex gap-4 pt-4">
//             <motion.button
//               whileHover={{ scale: 1.02 }}
//               whileTap={{ scale: 0.98 }}
//               className="px-8 py-4 rounded-lg text-white font-semibold bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg hover:shadow-xl transition-shadow"
//             >
//               Get Started
//             </motion.button>
//             <motion.button
//               whileHover={{ scale: 1.02 }}
//               whileTap={{ scale: 0.98 }}
//               className="px-8 py-4 rounded-lg text-gray-700 font-semibold border-2 border-gray-300 hover:border-gray-400 transition-colors"
//             >
//               Learn More
//             </motion.button>
//           </div>
//         </motion.div>

//         {/* Right Illustration Section */}
//         <motion.div
//           className="relative flex justify-center items-center"
//           initial={{ opacity: 0, scale: 0.95 }}
//           animate={{ opacity: 1, scale: 1 }}
//           transition={{ duration: 0.6 }}
//         >
//           <svg
//             className="w-full max-w-lg"
//             viewBox="0 0 500 500"
//             fill="none"
//             xmlns="http://www.w3.org/2000/svg"
//           >
//             {/* Background circle */}
//             <motion.circle
//               cx="250"
//               cy="250"
//               r="200"
//               fill="url(#bgGradient)"
//               initial={{ scale: 0 }}
//               animate={{ scale: 1 }}
//               transition={{ duration: 0.8, ease: "easeOut" }}
//             />

//             {/* Laptop/Screen */}
//             <motion.g
//               initial={{ y: 20, opacity: 0 }}
//               animate={{ y: 0, opacity: 1 }}
//               transition={{ duration: 0.6, delay: 0.2 }}
//             >
//               <rect
//                 x="120"
//                 y="180"
//                 width="260"
//                 height="160"
//                 rx="8"
//                 fill="#1e293b"
//               />
//               <rect
//                 x="130"
//                 y="190"
//                 width="240"
//                 height="130"
//                 rx="4"
//                 fill="#3b82f6"
//               />

//               {/* Screen content lines */}
//               <rect
//                 x="150"
//                 y="210"
//                 width="120"
//                 height="8"
//                 rx="4"
//                 fill="white"
//                 opacity="0.8"
//               />
//               <rect
//                 x="150"
//                 y="230"
//                 width="180"
//                 height="8"
//                 rx="4"
//                 fill="white"
//                 opacity="0.6"
//               />
//               <rect
//                 x="150"
//                 y="250"
//                 width="160"
//                 height="8"
//                 rx="4"
//                 fill="white"
//                 opacity="0.6"
//               />
//               <rect
//                 x="150"
//                 y="270"
//                 width="140"
//                 height="8"
//                 rx="4"
//                 fill="white"
//                 opacity="0.4"
//               />
//             </motion.g>

//             {/* Book */}
//             <motion.g
//               initial={{ x: -30, opacity: 0 }}
//               animate={{ x: 0, opacity: 1 }}
//               transition={{ duration: 0.6, delay: 0.4 }}
//             >
//               <rect
//                 x="80"
//                 y="280"
//                 width="70"
//                 height="90"
//                 rx="4"
//                 fill="#8b5cf6"
//               />
//               <rect
//                 x="85"
//                 y="285"
//                 width="60"
//                 height="5"
//                 rx="2"
//                 fill="white"
//                 opacity="0.8"
//               />
//               <rect
//                 x="85"
//                 y="300"
//                 width="50"
//                 height="3"
//                 rx="1.5"
//                 fill="white"
//                 opacity="0.6"
//               />
//               <rect
//                 x="85"
//                 y="310"
//                 width="55"
//                 height="3"
//                 rx="1.5"
//                 fill="white"
//                 opacity="0.6"
//               />
//             </motion.g>

//             {/* Coffee cup */}
//             <motion.g
//               initial={{ x: 30, opacity: 0 }}
//               animate={{ x: 0, opacity: 1 }}
//               transition={{ duration: 0.6, delay: 0.5 }}
//             >
//               <ellipse cx="380" cy="340" rx="25" ry="8" fill="#94a3b8" />
//               <rect
//                 x="355"
//                 y="305"
//                 width="50"
//                 height="35"
//                 rx="4"
//                 fill="#ec4899"
//               />
//               <path
//                 d="M405 315 Q415 320 405 325"
//                 stroke="#ec4899"
//                 strokeWidth="4"
//                 fill="none"
//               />

//               {/* Steam */}
//               <motion.path
//                 d="M370 295 Q372 285 370 280"
//                 stroke="#94a3b8"
//                 strokeWidth="2"
//                 strokeLinecap="round"
//                 fill="none"
//                 animate={{ opacity: [0.3, 0.7, 0.3] }}
//                 transition={{ duration: 2, repeat: Infinity }}
//               />
//               <motion.path
//                 d="M380 295 Q378 285 380 280"
//                 stroke="#94a3b8"
//                 strokeWidth="2"
//                 strokeLinecap="round"
//                 fill="none"
//                 animate={{ opacity: [0.7, 0.3, 0.7] }}
//                 transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
//               />
//             </motion.g>

//             {/* Floating elements */}
//             <motion.circle
//               cx="400"
//               cy="150"
//               r="15"
//               fill="#fbbf24"
//               animate={{
//                 y: [0, -10, 0],
//               }}
//               transition={{
//                 duration: 2,
//                 repeat: Infinity,
//                 ease: "easeInOut",
//               }}
//             />
//             <motion.circle
//               cx="100"
//               cy="150"
//               r="12"
//               fill="#60a5fa"
//               animate={{
//                 y: [0, 10, 0],
//               }}
//               transition={{
//                 duration: 2.5,
//                 repeat: Infinity,
//                 ease: "easeInOut",
//               }}
//             />
//             <motion.rect
//               x="420"
//               y="250"
//               width="20"
//               height="20"
//               rx="4"
//               fill="#a78bfa"
//               animate={{
//                 rotate: [0, 180, 360],
//               }}
//               transition={{
//                 duration: 4,
//                 repeat: Infinity,
//                 ease: "linear",
//               }}
//               style={{ originX: "430px", originY: "260px" }}
//             />

//             {/* Checkmark badge */}
//             <motion.g
//               initial={{ scale: 0 }}
//               animate={{ scale: 1 }}
//               transition={{ duration: 0.5, delay: 0.8, type: "spring" }}
//             >
//               <circle cx="350" cy="220" r="30" fill="#10b981" />
//               <path
//                 d="M335 220 L345 230 L365 210"
//                 stroke="white"
//                 strokeWidth="6"
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 fill="none"
//               />
//             </motion.g>

//             <defs>
//               <linearGradient
//                 id="bgGradient"
//                 x1="0%"
//                 y1="0%"
//                 x2="100%"
//                 y2="100%"
//               >
//                 <stop offset="0%" stopColor="#dbeafe" />
//                 <stop offset="100%" stopColor="#e9d5ff" />
//               </linearGradient>
//             </defs>
//           </svg>
//         </motion.div>
//       </div>
//     </section>
//   );
// }

// box animation is good but not the rest


// import React from "react";
// import { motion } from "framer-motion";

// export default function HeroSection() {
//   const badges = [
//     {
//       id: 1,
//       name: "MSME Certified",
//       image:
//         "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Ccircle cx='100' cy='100' r='95' fill='%23f8f9fa' stroke='%23dee2e6' stroke-width='2'/%3E%3Ctext x='100' y='90' font-family='Arial' font-size='16' font-weight='bold' text-anchor='middle' fill='%23c59b42'%3EMSME%3C/text%3E%3Ctext x='100' y='110' font-family='Arial' font-size='12' text-anchor='middle' fill='%23495057'%3ECertified%3C/text%3E%3C/svg%3E",
//     },
//     {
//       id: 2,
//       name: "IAF Accredited",
//       image:
//         "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Ccircle cx='100' cy='100' r='95' fill='white' stroke='%230066b2' stroke-width='3'/%3E%3Ccircle cx='100' cy='100' r='70' fill='none' stroke='%230066b2' stroke-width='2'/%3E%3Ctext x='100' y='105' font-family='Arial' font-size='32' font-weight='bold' text-anchor='middle' fill='%230066b2'%3EIAF%3C/text%3E%3C/svg%3E",
//     },
//     {
//       id: 3,
//       name: "ISO 9001:2015",
//       image:
//         "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Ccircle cx='100' cy='100' r='95' fill='white' stroke='%23000' stroke-width='2'/%3E%3Ccircle cx='100' cy='100' r='75' fill='%230066b2'/%3E%3Ctext x='100' y='95' font-family='Arial' font-size='28' font-weight='bold' text-anchor='middle' fill='white'%3EISO%3C/text%3E%3Ctext x='100' y='115' font-family='Arial' font-size='14' text-anchor='middle' fill='white'%3E9001:2015%3C/text%3E%3C/svg%3E",
//     },
//     {
//       id: 4,
//       name: "IT Precision Institute",
//       image:
//         "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Ccircle cx='100' cy='100' r='95' fill='%23003d7a' stroke='%23c59b42' stroke-width='3'/%3E%3Ccircle cx='100' cy='100' r='75' fill='white'/%3E%3Ctext x='100' y='85' font-family='Arial' font-size='14' font-weight='bold' text-anchor='middle' fill='%23003d7a'%3EIT PRECISION%3C/text%3E%3Ctext x='100' y='105' font-family='Arial' font-size='12' text-anchor='middle' fill='%23003d7a'%3EINSTITUTE OF%3C/text%3E%3Ctext x='100' y='120' font-family='Arial' font-size='12' text-anchor='middle' fill='%23003d7a'%3ETECHNOLOGY%3C/text%3E%3C/svg%3E",
//     },
//   ];

//   return (
//     <section className="relative overflow-hidden py-20 px-6 mt-10 lg:px-16">
//       {/* Background Image with Overlay */}
//       <div
//         className="absolute inset-0 bg-cover bg-center"
//         style={{
//           backgroundImage:
//             "url('https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=2000&q=80')",
//         }}
//       />
//       <div className="absolute inset-0 bg-gradient-to-br from-blue-900/90 via-purple-900/85 to-blue-900/90" />

//       {/* Decorative elements */}
//       <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500 rounded-full blur-3xl opacity-20" />
//       <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500 rounded-full blur-3xl opacity-20" />

//       <div className="relative max-w-7xl mx-auto">
//         {/* Hero Content */}
//         <div className="text-center mb-16">
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6 }}
//             className="space-y-6"
//           >
//             <h1 className="text-5xl lg:text-6xl font-bold text-white leading-tight drop-shadow-lg">
//               Excellence in{" "}
//               <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-pink-300">
//                 Professional Training
//               </span>
//             </h1>
//             <p className="text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed drop-shadow-md">
//               Industry-leading certifications and hands-on technology training
//               to empower your career growth
//             </p>

//             <div className="flex flex-wrap justify-center gap-4 pt-6">
//               <motion.button
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.95 }}
//                 className="px-8 py-4 rounded-lg text-white font-semibold bg-gradient-to-r from-yellow-500 to-orange-500 shadow-xl hover:shadow-2xl transition-all"
//               >
//                 Explore Courses
//               </motion.button>
//               <motion.button
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.95 }}
//                 className="px-8 py-4 rounded-lg text-white font-semibold bg-white/10 backdrop-blur-sm border-2 border-white/30 hover:bg-white/20 shadow-xl transition-all"
//               >
//                 Get Certified
//               </motion.button>
//             </div>
//           </motion.div>
//         </div>

//         {/* Certification Badges */}
//         <motion.div
//           initial={{ opacity: 0, y: 40 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8, delay: 0.3 }}
//         >
//           <div className="text-center mb-8">
//             <h3 className="text-2xl font-semibold text-white mb-2 drop-shadow-lg">
//               Accredited & Certified
//             </h3>
//             <p className="text-gray-200 drop-shadow-md">
//               Recognized by leading industry standards and government bodies
//             </p>
//           </div>

//           <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 items-center justify-items-center">
//             {badges.map((badge, index) => (
//               <motion.div
//                 key={badge.id}
//                 initial={{ opacity: 0, scale: 0.8 }}
//                 animate={{ opacity: 1, scale: 1 }}
//                 transition={{
//                   duration: 0.5,
//                   delay: 0.5 + index * 0.1,
//                   type: "spring",
//                 }}
//                 whileHover={{
//                   scale: 1.1,
//                   rotate: [0, -5, 5, 0],
//                   transition: { duration: 0.3 },
//                 }}
//                 className="relative group cursor-pointer"
//               >
//                 <div className="w-32 h-32 lg:w-40 lg:h-40 rounded-full bg-white shadow-lg hover:shadow-2xl transition-shadow duration-300 flex items-center justify-center p-4 border-4 border-gray-100">
//                   <img
//                     src={badge.image}
//                     alt={badge.name}
//                     className="w-full h-full object-contain"
//                   />
//                 </div>

//                 {/* Tooltip */}
//                 <div className="absolute -bottom-12 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
//                   <div className="bg-gray-900 text-white text-sm px-4 py-2 rounded-lg shadow-xl">
//                     {badge.name}
//                     <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 rotate-45 w-2 h-2 bg-gray-900" />
//                   </div>
//                 </div>

//                 {/* Glow effect */}
//                 <motion.div
//                   className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-400 to-purple-400 opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-300"
//                   animate={{
//                     scale: [1, 1.2, 1],
//                   }}
//                   transition={{
//                     duration: 2,
//                     repeat: Infinity,
//                     ease: "easeInOut",
//                   }}
//                 />
//               </motion.div>
//             ))}
//           </div>
//         </motion.div>

//         {/* Stats Section */}
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6, delay: 0.9 }}
//           className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-8"
//         >
//           {[
//             { value: "10,000+", label: "Students Trained" },
//             { value: "50+", label: "Industry Experts" },
//             { value: "95%", label: "Placement Rate" },
//             { value: "100+", label: "Partner Companies" },
//           ].map((stat, index) => (
//             <motion.div
//               key={index}
//               whileHover={{ y: -5 }}
//               className="text-center p-6 rounded-xl bg-white shadow-md hover:shadow-lg transition-all"
//             >
//               <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
//                 {stat.value}
//               </div>
//               <div className="text-gray-600 mt-2 font-medium">{stat.label}</div>
//             </motion.div>
//           ))}
//         </motion.div>
//       </div>
//     </section>
//   );
// }
// professional but too much

// import React, { useState, useEffect } from "react";
// import { motion } from "framer-motion";
// // import MeaningfulHeroIllustration from "./MeaningfulHeroIllustration";

// export default function HeroSection() {
//   const [imageUrls, setImageUrls] = useState({
//     msme: null,
//     iaf: null,
//     iso: null,
//     institute: null,
//   });

//   useEffect(() => {
//     setImageUrls({
//       msme: "data:image/svg+xml,%3Csvg ... %3E",
//       iaf: "data:image/svg+xml,%3Csvg ... %3E",
//       iso: "data:image/svg+xml,%3Csvg ... %3E",
//       institute: "data:image/svg+xml,%3Csvg ... %3E",
//     });
//   }, []);

//   const orbs = [
//     {
//       size: 350,
//       top: "10%",
//       left: "5%",
//       color: "from-pink-500 to-purple-500",
//       delay: 0,
//     },
//     {
//       size: 280,
//       top: "60%",
//       left: "75%",
//       color: "from-blue-400 to-cyan-400",
//       delay: 2,
//     },
//     {
//       size: 300,
//       top: "75%",
//       left: "20%",
//       color: "from-indigo-500 to-blue-600",
//       delay: 4,
//     },
//     {
//       size: 220,
//       top: "25%",
//       left: "85%",
//       color: "from-yellow-400 to-orange-500",
//       delay: 6,
//     },
//   ];

//   return (
//     <section className="relative overflow-hidden bg-gradient-to-br from-blue-950 via-indigo-900 to-purple-950 py-20 px-6 lg:px-16">
//       {/* Floating Gradient Orbs Background */}
//       <div className="absolute inset-0 overflow-hidden pointer-events-none">
//         {orbs.map((orb, i) => (
//           <motion.div
//             key={i}
//             className={`absolute rounded-full bg-gradient-to-br ${orb.color} blur-2xl opacity-50 mix-blend-screen`}
//             style={{
//               width: orb.size,
//               height: orb.size,
//               top: orb.top,
//               left: orb.left,
//             }}
//             animate={{
//               y: [0, -60, 0],
//               x: [0, 40, 0],
//               scale: [1, 1.3, 1],
//               rotate: [0, 20, -20, 0],
//             }}
//             transition={{
//               duration: 10 + i * 2,
//               repeat: Infinity,
//               ease: "easeInOut",
//               delay: orb.delay,
//             }}
//           />
//         ))}
//       </div>

//       {/* Main Content */}
//       <div className="relative z-10 max-w-7xl mx-auto">
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mt-10">
//           <motion.div
//             initial={{ opacity: 0, x: -30 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ duration: 0.8 }}
//             className="space-y-6"
//           >
//             <h1 className="text-4xl lg:text-6xl font-bold text-white leading-tight drop-shadow-lg">
//               Master Your SAP Skills with{" "}
//               <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-orange-300 to-pink-300">
//                 Expert-Led Training
//               </span>
//             </h1>

//             <p className="text-lg lg:text-xl text-gray-200 leading-relaxed">
//               Get certified with industry-recognized courses. Learn from
//               experienced professionals and advance your career with hands-on
//               training in the latest technologies.
//             </p>

//             <div className="flex flex-wrap gap-4 pt-4">
//               <motion.button
//                 whileHover={{
//                   scale: 1.05,
//                   boxShadow: "0 20px 40px rgba(251, 191, 36, 0.4)",
//                 }}
//                 whileTap={{ scale: 0.95 }}
//                 className="px-8 py-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-gray-900 font-bold rounded-lg shadow-xl hover:shadow-2xl transition-all"
//               >
//                 Explore Courses
//               </motion.button>
//               <motion.button
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.95 }}
//                 className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-lg border-2 border-white/30 hover:bg-white/20 transition-all"
//               >
//                 Free Demo Class
//               </motion.button>
//             </div>

//             {/* Stats */}
//             <div className="grid grid-cols-3 gap-6 pt-8">
//               {[
//                 { value: "15+", label: "Years Experience" },
//                 { value: "50K+", label: "Students Trained" },
//                 { value: "95%", label: "Job Success" },
//               ].map((stat, index) => (
//                 <motion.div
//                   key={index}
//                   initial={{ opacity: 0, y: 20 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   transition={{ delay: 0.5 + index * 0.1 }}
//                   className="text-center"
//                 >
//                   <div className="text-3xl font-bold text-yellow-300">
//                     {stat.value}
//                   </div>
//                   <div className="text-sm text-gray-400 mt-1">{stat.label}</div>
//                 </motion.div>
//               ))}
//             </div>
//           </motion.div>
//         </div>
//       </div>
//     </section>
//   );
// }
// bubble