import React from "react";
import { Link } from "react-router-dom";

export default function KeyFeaturesSection() {
  const features = [
    {
      icon: "💻",
      title: "Instructor-Led Training",
      description: "Constructive Practical Learning and Training.",
      color: "from-blue-100 to-blue-200",
      iconBg: "bg-blue-100",
    },
    // {
    //   icon: "🎬",
    //   title: "38 Hrs Self-Placed Videos",
    //   description:
    //     "Learn anytime, anywhere with structured self-paced video learning.",
    //   color: "from-purple-100 to-purple-200",
    //   iconBg: "bg-purple-100",
    // },
    {
      icon: "📜",
      title: "Certificate Guidance",
      description: "End-to-end corporation in getting your Certification.",
      color: "from-pink-100 to-pink-200",
      iconBg: "bg-pink-100",
    },
    {
      icon: "👤",
      title: "Job Assistance",
      description:
        "Get guidance to land the right role in your career journey.",
      color: "from-indigo-100 to-indigo-200",
      iconBg: "bg-indigo-100",
    },
    {
      icon: "👨‍🏫",
      title: "Mentor Support",
      description: "Access expert mentors to solve doubts and gain clarity.",
      color: "from-green-100 to-green-200",
      iconBg: "bg-green-100",
    },
    {
      icon: "🗓️",
      title: "Free Demo Class Available",
      description:
        "An intriguing Demo class to make you acquainted with the educational aspects.",
      color: "from-red-100 to-red-200",
      iconBg: "bg-red-100",
    },
    {
      icon: "📝",
      title: "Resume Editing",
      description: "Stand out with a professionally polished resume.",
      color: "from-cyan-100 to-cyan-200",
      iconBg: "bg-cyan-100",
    },
    {
      icon: "💰",
      title: "Affordable Fees Structure",
      description: "Quality learning that fits your budget.",
      color: "from-orange-100 to-orange-200",
      iconBg: "bg-orange-100",
    },
    // {
    //   icon: "💻",
    //   title: "52 Hrs Project & Exercises",
    //   description: "Gain hands-on experience with real-world projects.",
    //   color: "from-teal-100 to-teal-200",
    //   iconBg: "bg-teal-100",
    // },
    {
      icon: "📅",
      title: "Flexible Schedule",
      description: "Learn at your convenience with schedules that suits you.",
      color: "from-violet-100 to-violet-200",
      iconBg: "bg-violet-100",
    },
    {
      icon: "💼",
      title: "100% Job-Oriented Training",
      description: "Comprehensive assistance in placements and Job training.",
      color: "from-rose-100 to-rose-200",
      iconBg: "bg-rose-100",
    },
    // {
    //   icon: "👥",
    //   title: "Completed 1500+ Batches",
    //   description: "Prominently completed 1500+ batches and counting more.",
    //   color: "from-amber-100 to-amber-200",
    //   iconBg: "bg-amber-100",
    // },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Key Features of <span className="text-blue-600">SAP Training</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive training designed to give you real-world skills
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group border border-gray-100"
            >
              {/* Icon */}
              <div
                className={`w-16 h-16 ${feature.iconBg} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
              >
                <span className="text-3xl">{feature.icon}</span>
              </div>

              {/* Title */}
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 text-sm leading-relaxed">
                {feature.description}
              </p>

              {/* Learn More Link */}
              <button className="mt-4 text-blue-600 font-semibold text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
                Learn more
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="text-center mt-16">
          <Link
            to="/enrollment"
            className="bg-gradient-to-r from-blue-500 to-purple-500  text-white px-10 py-4 rounded-xl font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all inline-flex items-center gap-2"
          >
            <span>✨</span>
            Enroll Now
          </Link>
          <p className="text-gray-600 mt-4 text-sm">
            Limited slots available. Enroll today!
          </p>
        </div>
      </div>
    </section>
  );
}
