// import React from "react";

// export default function Testimonial() {
//   const testimonials = [
//     {
//       name: "John Doe",
//       role: "Web Developer",
//       feedback:
//         "This institute transformed my career. The courses are detailed, practical, and taught by experts.",
//       avatar: "/src/assets/avatar1.jpg",
//     },
//     {
//       name: "Jane Smith",
//       role: "Data Scientist",
//       feedback:
//         "Amazing experience! The mentors are supportive and the curriculum is up-to-date with industry standards.",
//       avatar: "/src/assets/avatar2.jpg",
//     },
//     {
//       name: "Alex Johnson",
//       role: "Mobile App Developer",
//       feedback:
//         "The hands-on approach helped me build real-world projects and secure a job quickly.",
//       avatar: "/src/assets/avatar3.jpg",
//     },
//   ];

//   return (
//     <div className="bg-gradient-to-r from-[#F5F8FF] to-[#EAF0FF] py-16">
//       <div className="max-w-7xl mx-auto px-6">
//         <h2 className="text-4xl font-bold text-center text-[#0E4A82] mb-12">
//           What Our Students Say
//         </h2>

//         <div className="grid md:grid-cols-3 gap-8">
//           {testimonials.map((t, index) => (
//             <div
//               key={index}
//               className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center text-center transform hover:scale-105 transition-transform duration-300"
//             >
//               <img
//                 src={t.avatar}
//                 alt={t.name}
//                 className="w-20 h-20 rounded-full border-4 border-gradient-to-r from-[#0E4A82] via-[#3F2B96] to-[#A45DE9] mb-4"
//               />
//               <p className="text-gray-700 mb-4">"{t.feedback}"</p>
//               <h3 className="text-lg font-bold text-[#0E4A82]">{t.name}</h3>
//               <span className="text-sm text-gray-500">{t.role}</span>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }


import React, { useState, useEffect } from "react";

export default function Testimonial() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: "RITIKA NAGLE",
      image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
      review:
        "SAP Fiori training at IT Accurate Institute was an enriching experience. The instructors were not just educators: they were mentors, guiding us.",
      rating: 4,
    },
    {
      name: "VANI JAIN",
      image:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop",
      review:
        "The SAP PP course exceeded my expectations. The course materials were up-to-date, and the instructors were always available to clarify doubts. The interactive learning environment...",
      rating: 5,
    },
    {
      name: "RAHUL SHARMA",
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop",
      review:
        "Excellent training program with real-world scenarios. The hands-on approach helped me gain practical knowledge that I use daily in my job.",
      rating: 5,
    },
    {
      name: "PRIYA DESAI",
      image:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop",
      review:
        "Best SAP training institute in Nagpur. The placement assistance was outstanding, and I got placed within 2 months of course completion.",
      rating: 5,
    },
  ];

  // Auto-scroll testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [testimonials.length]);

  const getVisibleTestimonials = () => {
    const visible = [];
    for (let i = 0; i < 2; i++) {
      visible.push(testimonials[(currentIndex + i) % testimonials.length]);
    }
    return visible;
  };

  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-blue-100 px-4 py-2 rounded-full mb-4">
            <span className="text-blue-600 font-bold text-sm">
              Google Review
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            What Our Students Say
          </h2>
          <div className="flex items-center justify-center gap-8 mt-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900">Rating</div>
              <div className="flex items-center justify-center gap-1 mt-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg
                    key={star}
                    className="w-8 h-8 text-yellow-400 fill-current"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                137
              </div>
              <div className="text-gray-600 font-medium mt-1">
                Students Enrolled
              </div>
            </div>
          </div>
        </div>

        {/* Testimonials Cards - Moving */}
        <div className="relative overflow-hidden">
          <div className="flex gap-6 transition-transform duration-700 ease-in-out">
            {getVisibleTestimonials().map((testimonial, index) => (
              <div
                key={`${testimonial.name}-${index}`}
                className="min-w-full md:min-w-[calc(50%-12px)] bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all"
              >
                {/* Header with Profile */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-full overflow-hidden ring-4 ring-blue-100">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-blue-600">
                      {testimonial.name}
                    </h3>
                  </div>
                </div>

                {/* Review Text */}
                <p className="text-gray-700 text-base leading-relaxed mb-6 italic">
                  "{testimonial.review}"
                </p>

                {/* Rating and Google Logo */}
                <div className="flex items-center justify-between">
                  <div className="flex gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <svg
                        key={i}
                        className="w-6 h-6 text-yellow-400 fill-current"
                        viewBox="0 0 24 24"
                      >
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                      </svg>
                    ))}
                  </div>
                  <svg className="w-8 h-8" viewBox="0 0 24 24">
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    />
                  </svg>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentIndex
                    ? "bg-blue-600 w-8"
                    : "bg-gray-300 hover:bg-gray-400"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}