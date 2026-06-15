// import React, { useState } from "react";
// import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from "lucide-react";
// import Footer from "./Footer";
// import Navbar from "../components/Navbar";
// import { Navigate } from "react-router-dom";
// import ScrollToTop from "../components/ScrollToTop";

// export default function ContactPage() {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     subject: "",
//     message: "",
//   });
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [isSubmitted, setIsSubmitted] = useState(false);

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     setIsSubmitting(true);

//     // Simulate API call
//     setTimeout(() => {
//       setIsSubmitting(false);
//       setIsSubmitted(true);
//       console.log("Form submitted:", formData);

//       // Reset form after 3 seconds
//       setTimeout(() => {
//         setIsSubmitted(false);
//         setFormData({
//           name: "",
//           email: "",
//           phone: "",
//           subject: "",
//           message: "",
//         });
//       }, 3000);
//     }, 1500);
//   };

//   const contactInfo = [
//     {
//       icon: <MapPin className="w-6 h-6" />,
//       title: "Visit Us",
//       details: [
//         "IT Precision Institute",
//         "123 Tech Street, Nagpur",
//         "Maharashtra 440001",
//       ],
//       color: "from-blue-500 to-blue-600",
//     },
//     {
//       icon: <Phone className="w-6 h-6" />,
//       title: "Call Us",
//       details: ["+91 98765 43210", "+91 87654 32109", "Mon-Sat: 9AM - 7PM"],
//       color: "from-purple-500 to-purple-500",
//     },
//     {
//       icon: <Mail className="w-6 h-6" />,
//       title: "Email Us",
//       details: [
//         "info@itprecision.com",
//         "support@itprecision.com",
//         "We reply within 24 hours",
//       ],
//       color: "from-pink-500 to-pink-600",
//     },
//     {
//       icon: <Clock className="w-6 h-6" />,
//       title: "Working Hours",
//       details: [
//         "Monday - Friday: 9AM - 7PM",
//         "Saturday: 10AM - 5PM",
//         "Sunday: Closed",
//       ],
//       color: "from-indigo-500 to-indigo-600",
//     },
//   ];

//   // return (
//   //   <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 ">
//   //     <Navbar />
//   //     {/* Header Section */}
//   //     <div className="relative bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 text-white py-20 overflow-hidden">
//   //       <div className="absolute inset-0 bg-black opacity-10"></div>
//   //       <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full -mr-48 -mt-48 opacity-10"></div>
//   //       <div className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full -ml-48 -mb-48 opacity-10"></div>

//   //       <div className="relative max-w-7xl mx-auto px-6 text-center mt-18">
//   //         <h1 className="text-5xl md:text-6xl font-bold mb-4 text-gray-900">
//   //           Get In Touch 
//   //         </h1>
//   //         <p className="text-xl text-blue-100 max-w-2xl mx-auto">
//   //           Have questions? We'd love to hear from you. Send us a message and
//   //           we'll respond as soon as possible.
//   //         </p>
//   //       </div>
//   //     </div>

//   //     {/* Contact Info Cards */}
//   //     <div className="max-w-7xl mx-auto px-6 -mt-12 mb-16">
//   //       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//   //         {contactInfo.map((info, index) => (
//   //           <div
//   //             key={index}
//   //             className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group"
//   //             style={{
//   //               animation: `slideUp 0.6s ease-out ${index * 0.1}s both`,
//   //             }}
//   //           >
//   //             <div
//   //               className={`w-14 h-14 bg-gradient-to-r ${info.color} rounded-xl flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform`}
//   //             >
//   //               {info.icon}
//   //             </div>
//   //             <h3 className="text-xl font-bold text-gray-800 mb-3">
//   //               {info.title}
//   //             </h3>
//   //             <div className="space-y-1">
//   //               {info.details.map((detail, idx) => (
//   //                 <p key={idx} className="text-gray-600 text-sm">
//   //                   {detail}
//   //                 </p>
//   //               ))}
//   //             </div>
//   //           </div>
//   //         ))}
//   //       </div>
//   //     </div>

//   //     {/* Main Content */}
//   //     <div className="max-w-7xl mx-auto px-6 pb-20">
//   //       <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
//   //         {/* Contact Form */}
//   //         <div className="bg-white rounded-2xl p-8 shadow-xl">
//   //           <h2 className="text-3xl font-bold text-gray-800 mb-6">
//   //             Send us a Message
//   //           </h2>

//   //           {isSubmitted ? (
//   //             <div className="flex flex-col items-center justify-center py-12 animate-fade-in">
//   //               <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-4">
//   //                 <CheckCircle className="w-12 h-12 text-green-600" />
//   //               </div>
//   //               <h3 className="text-2xl font-bold text-gray-800 mb-2">
//   //                 Message Sent!
//   //               </h3>
//   //               <p className="text-gray-600 text-center">
//   //                 Thank you for contacting us. We'll get back to you soon.
//   //               </p>
//   //             </div>
//   //           ) : (
//   //             <div onSubmit={handleSubmit} className="space-y-6">
//   //               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//   //                 <div>
//   //                   <label className="block text-gray-700 font-medium mb-2">
//   //                     Full Name *
//   //                   </label>
//   //                   <input
//   //                     type="text"
//   //                     name="name"
//   //                     value={formData.name}
//   //                     onChange={handleChange}
//   //                     placeholder="John Doe"
//   //                     className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors"
//   //                     required
//   //                   />
//   //                 </div>
//   //                 <div>
//   //                   <label className="block text-gray-700 font-medium mb-2">
//   //                     Email Address *
//   //                   </label>
//   //                   <input
//   //                     type="email"
//   //                     name="email"
//   //                     value={formData.email}
//   //                     onChange={handleChange}
//   //                     placeholder="john@example.com"
//   //                     className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors"
//   //                     required
//   //                   />
//   //                 </div>
//   //               </div>

//   //               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//   //                 <div>
//   //                   <label className="block text-gray-700 font-medium mb-2">
//   //                     Phone Number
//   //                   </label>
//   //                   <input
//   //                     type="tel"
//   //                     name="phone"
//   //                     value={formData.phone}
//   //                     onChange={handleChange}
//   //                     placeholder="+91 98765 43210"
//   //                     className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors"
//   //                   />
//   //                 </div>
//   //                 <div>
//   //                   <label className="block text-gray-700 font-medium mb-2">
//   //                     Subject *
//   //                   </label>
//   //                   <input
//   //                     type="text"
//   //                     name="subject"
//   //                     value={formData.subject}
//   //                     onChange={handleChange}
//   //                     placeholder="Course Inquiry"
//   //                     className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors"
//   //                     required
//   //                   />
//   //                 </div>
//   //               </div>

//   //               <div>
//   //                 <label className="block text-gray-700 font-medium mb-2">
//   //                   Message *
//   //                 </label>
//   //                 <textarea
//   //                   name="message"
//   //                   value={formData.message}
//   //                   onChange={handleChange}
//   //                   placeholder="Tell us more about your inquiry..."
//   //                   rows="6"
//   //                   className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors resize-none"
//   //                   required
//   //                 ></textarea>
//   //               </div>

//   //               <button
//   //                 onClick={handleSubmit}
//   //                 disabled={isSubmitting}
//   //                 className={`w-full bg-gradient-to-r from-blue-800 to-purple-500 text-white font-semibold py-4 rounded-xl hover:shadow-lg transition-all flex items-center justify-center gap-2 ${
//   //                   isSubmitting
//   //                     ? "opacity-75 cursor-not-allowed"
//   //                     : "hover:scale-105"
//   //                 }`}
//   //               >
//   //                 {isSubmitting ? (
//   //                   <>
//   //                     <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
//   //                     Sending...
//   //                   </>
//   //                 ) : (
//   //                   <>
//   //                     <Send className="w-5 h-5" />
//   //                     Send Message
//   //                   </>
//   //                 )}
//   //               </button>
//   //             </div>
//   //           )}
//   //         </div>

//   //         {/* Map & Additional Info */}
//   //         <div className="space-y-6">
//   //           <div className="bg-white rounded-2xl p-8 shadow-xl">
//   //             <h2 className="text-3xl font-bold text-gray-800 mb-6">Find Us</h2>
//   //             <div className="aspect-video bg-gradient-to-br from-blue-100 to-purple-100 rounded-xl overflow-hidden">
//   //               <iframe
//   //                 src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d119066.41710393741!2d78.99010825820312!3d21.161065700000007!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd4c0a5a31faf13%3A0x19b37d06d0bb3e2b!2sNagpur%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1234567890"
//   //                 width="100%"
//   //                 height="100%"
//   //                 style={{ border: 0 }}
//   //                 allowFullScreen=""
//   //                 loading="lazy"
//   //                 referrerPolicy="no-referrer-when-downgrade"
//   //                 title="Location Map"
//   //               ></iframe>
//   //             </div>
//   //           </div>

//   //           <div className="bg-gradient-to-br from-blue-800 to-purple-500 rounded-2xl p-8 text-white shadow-xl">
//   //             <h3 className="text-2xl font-bold mb-4">Why Choose Us?</h3>
//   //             <ul className="space-y-3">
//   //               {[
//   //                 "Expert trainers with industry experience",
//   //                 "Flexible batch timings",
//   //                 "Placement assistance",
//   //                 "Hands-on practical training",
//   //                 "Modern infrastructure",
//   //               ].map((item, index) => (
//   //                 <li key={index} className="flex items-start gap-3">
//   //                   <CheckCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
//   //                   <span>{item}</span>
//   //                 </li>
//   //               ))}
//   //             </ul>
//   //           </div>
//   //         </div>

//   //         {/* CTA Section */}
//   //         <div className="bg-gradient-to-r from-blue-800 to-purple-500 rounded-2xl p-12 text-center text-white shadow-2xl mt-10">
//   //           <h2 className="text-3xl md:text-4xl font-bold mb-4">
//   //             Ready to Start Your SAP Journey?
//   //           </h2>
//   //           <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
//   //             Join hundreds of successful professionals who transformed their
//   //             careers with us
//   //           </p>
//   //           <button
//   //             onClick={() => {
//   //               Navigate("/contact");
//   //               ScrollToTop();
//   //             }}
//   //             className="bg-white text-blue-600 px-10 py-4 rounded-xl font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300"
//   //           >
//   //             Enroll Now →
//   //           </button>
//   //         </div>
//   //         <div className="mt-10">
//   //           <img
//   //             className="rounded-2xl shadow-xl"
//   //             src="../src/assets/people.jpg"
//   //             alt="People Image"
//   //           />
//   //         </div>
//   //       </div>
//   //     </div>

//   //     <style jsx>{`
//   //       @keyframes slideUp {
//   //         from {
//   //           opacity: 0;
//   //           transform: translateY(30px);
//   //         }
//   //         to {
//   //           opacity: 1;
//   //           transform: translateY(0);
//   //         }
//   //       }

//   //       @keyframes fade-in {
//   //         from {
//   //           opacity: 0;
//   //         }
//   //         to {
//   //           opacity: 1;
//   //         }
//   //       }

//   //       .animate-fade-in {
//   //         animation: fade-in 0.5s ease-out;
//   //       }
//   //     `}</style>

//   //     <Footer />
//   //   </div>
//   // );
// }


// -------------------

import React, { useState } from "react";
import Navbar from "../components/Navbar";
import ScrollToTop from "../components/ScrollToTop";
import { Link } from "react-router-dom";
import Footer from "./Footer";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle,
  MessageCircle,
  Users,
} from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      console.log("Form submitted:", formData);

      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({
          name: "",
          email: "",
          phone: "",
          subject: "",
          message: "",
        });
      }, 3000);
    }, 1500);
  };

  const contactInfo = [
    {
      icon: <MapPin className="w-6 h-6" />,
      title: "Visit Us",
      details: [
        "Plot No. 80, Satya Sai Baba Society",
        "Wadi, Nagpur",
        "Maharashtra - 440023",
      ],
      color: "from-blue-100 to-blue-200",
      iconBg: "bg-blue-500",
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: "Call Us",
      details: ["+91-7517011323", "Mon-Sat: 9AM - 7PM", "Quick Response"],
      color: "from-purple-100 to-purple-200",
      iconBg: "bg-purple-500",
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Email Us",
      details: [
        "training@it-precision.com",
        "Reply within 24 hours",
        "Support Available",
      ],
      color: "from-pink-100 to-pink-200",
      iconBg: "bg-pink-500",
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Working Hours",
      details: [
        "Monday - Friday: 9AM - 7PM",
        "Saturday: 10AM - 5PM",
        "Sunday: Closed",
      ],
      color: "from-indigo-100 to-indigo-200",
      iconBg: "bg-indigo-500",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <Navbar />
      {/* Header Section */}
      <div className="relative bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 py-24 pb-32 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-200 rounded-full -mr-48 -mt-48 opacity-30 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-200 rounded-full -ml-48 -mb-48 opacity-30 blur-3xl"></div>

        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-white/50 backdrop-blur-sm px-4 py-2 rounded-full mb-6 shadow-sm">
            <MessageCircle className="w-5 h-5 text-blue-600" />
            <span className="text-sm font-semibold text-gray-700">
              We're Here to Help
            </span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-4 text-gray-900">
            Get In Touch
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Have questions? We'd love to hear from you. Send us a message and
            we'll respond as soon as possible.
          </p>
        </div>
      </div>

      {/* Contact Info Cards - Elevated with -mt-20 */}
      <div className="max-w-7xl mx-auto px-6 -mt-20 mb-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {contactInfo.map((info, index) => (
            <div
              key={index}
              className={`bg-gradient-to-br ${info.color} rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group border border-white`}
            >
              <div
                className={`w-14 h-14 ${info.iconBg} rounded-xl flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform shadow-md`}
              >
                {info.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {info.title}
              </h3>
              <div className="space-y-1">
                {info.details.map((detail, idx) => (
                  <p key={idx} className="text-gray-700 text-sm">
                    {detail}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-purple-100 rounded-xl flex items-center justify-center">
                <Send className="w-6 h-6 text-blue-600" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900">
                Send us a Message
              </h2>
            </div>

            {isSubmitted ? (
              <div className="flex flex-col items-center justify-center py-12">
                <div className="w-20 h-20 bg-gradient-to-br from-green-100 to-emerald-100 rounded-full flex items-center justify-center mb-4 shadow-lg">
                  <CheckCircle className="w-12 h-12 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  Message Sent!
                </h3>
                <p className="text-gray-600 text-center">
                  Thank you for contacting us. We'll get back to you soon.
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className="w-full px-4 py-3 bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-200 rounded-xl focus:border-blue-400 focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      className="w-full px-4 py-3 bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-200 rounded-xl focus:border-blue-400 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-3 bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-200 rounded-xl focus:border-blue-400 focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      Subject *
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Course Inquiry"
                      className="w-full px-4 py-3 bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-200 rounded-xl focus:border-blue-400 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us more about your inquiry..."
                    rows={6}
                    className="w-full px-4 py-3 bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-200 rounded-xl focus:border-blue-400 focus:outline-none transition-colors resize-none"
                  ></textarea>
                </div>

                <button
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className={`w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold py-4 rounded-xl hover:shadow-lg transition-all flex items-center justify-center gap-2 ${
                    isSubmitting
                      ? "opacity-75 cursor-not-allowed"
                      : "hover:scale-105"
                  }`}
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      Send Message
                    </>
                  )}
                </button>
              </div>
            )}
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Map */}
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white">
              <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <MapPin className="w-8 h-8 text-blue-600" />
                Find Us
              </h2>
              <div className="aspect-video bg-gradient-to-br from-blue-100 to-purple-100 rounded-xl overflow-hidden shadow-inner">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d119066.41710393741!2d78.99010825820312!3d21.161065700000007!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd4c0a5a31faf13%3A0x19b37d06d0bb3e2b!2sNagpur%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Location Map"
                ></iframe>
              </div>
            </div>

            {/* Why Choose Us */}
            <div className="bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 rounded-2xl p-8 shadow-xl border border-white">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <Users className="w-7 h-7 text-purple-600" />
                Why Choose Us?
              </h3>
              <ul className="space-y-4">
                {[
                  "Expert trainers with industry experience",
                  "Flexible batch timings",
                  "100% Placement assistance",
                  "Hands-on practical training",
                  "Modern infrastructure & facilities",
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckCircle className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-gray-700 font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Image */}
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <img
                className="w-full h-64 object-cover"
                src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=800&q=80"
                alt="Students learning"
              />
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 rounded-2xl p-12 text-center shadow-xl mt-16 border border-white">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Ready to Start Your SAP Journey?
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Join hundreds of successful professionals who transformed their
            careers with us
          </p>
          {/* <button className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-10 py-4 rounded-xl font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 inline-flex items-center gap-2">
            Enroll Now
            <CheckCircle className="w-5 h-5" />
          </button> */}
          <Link
            to="/enrollment"
            className="bg-gradient-to-r from-blue-500 to-purple-500  text-white px-10 py-4 rounded-xl font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all inline-flex items-center gap-2"
          >
            <span>✨</span>
            Enroll Now
          </Link>
        </div>
      </div>
      <Footer />
    </div>
  );
}