import React, { useState } from "react";

const ProfessionalJourney = () => {
  const [activeTab, setActiveTab] = useState("skill");

  const tabs = [
    { id: "skill", label: "Skill Development" },
    { id: "interview", label: "Interview Prep" },
    { id: "placement", label: "Placement Support" },
  ];

  const milestones = [
    {
      id: 1,
      icon: "🎓",
      title: "Hands-On Training with Internships",
      description:
        "Participate in internships to bridge the gap between theory and practice. Develop workplace-ready skills on real tasks.",
    },
    {
      id: 2,
      icon: "💼",
      title: "Industry-Driven Project Experience",
      description:
        "Engage in market-standard projects to strengthen your portfolio and demonstrate your expertise.",
    },
    {
      id: 3,
      icon: "📝",
      title: "Resume Writing Excellence",
      description:
        "Create an impactful, professional resume that highlights your strengths and achievements effectively.",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-purple-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-8 text-gray-800">
          Your Journey to{" "}
          <span className="text-blue-800">Professional Success</span>
        </h1>

        {/* Tabs */}
        {/* <div className="flex flex-wrap justify-center gap-4 mb-12">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-200 ${
                activeTab === tab.id
                  ? "bg-blue-600 text-white shadow-lg"
                  : "bg-white text-gray-700 border border-gray-300 hover:border-blue-400 hover:shadow-md"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div> */}

        {/* Content Section */}
        <div className="bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 rounded-3xl p-8 sm:p-12 shadow-lg">
          <h2 className="text-2xl sm:text-3xl font-bold text-blue-800 text-center mb-10">
            Achieving Course Milestones
          </h2>

          {/* Milestone Cards */}
          <div className="space-y-6">
            {milestones.map((milestone) => (
              <div
                key={milestone.id}
                className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 flex items-start gap-4"
              >
                {/* Icon */}
                <div className="text-4xl sm:text-5xl flex-shrink-0">
                  {milestone.icon}
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-2">
                    {milestone.title}
                  </h3>
                  <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                    {milestone.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfessionalJourney;
