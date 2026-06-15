import React from "react";

export default function TopicsCoveredSection() {
  const topics = [
    {
      icon: "📗",
      title: "End-User Training",
      subtitle: "(1 month - ECC / S/4 HANA)",
      color: "from-green-100 to-emerald-100",
      iconBg: "bg-green-100",
    },
    {
      icon: "🪄",
      title: "Configuration Training",
      subtitle: "(2 months - ECC / S/4 HANA)",
      color: "from-orange-100 to-amber-100",
      iconBg: "bg-orange-100",
    },
    {
      icon: "📁",
      title: "Project Work",
      subtitle: "(1 month)",
      color: "from-yellow-100 to-orange-100",
      iconBg: "bg-yellow-100",
    },
    // {
    //   icon: "📊",
    //   title: "Advanced Excel and Tally",
    //   subtitle: "",
    //   color: "from-emerald-100 to-teal-100",
    //   iconBg: "bg-emerald-100",
    // },
    {
      icon: "📋",
      title: "Resume Preparation",
      subtitle: "Professionally Crafted",
      color: "from-red-100 to-pink-100",
      iconBg: "bg-red-100",
    },
    // {
    //   icon: "👨‍💻",
    //   title: "Interview Practice",
    //   subtitle: "",
    //   color: "from-purple-100 to-pink-100",
    //   iconBg: "bg-purple-100",
    // },
    // {
    //   icon: "👨‍💼",
    //   title: "Internship",
    //   subtitle: "(6 months real-world exposure)",
    //   color: "from-blue-100 to-indigo-100",
    //   iconBg: "bg-blue-100",
    // },
    {
      icon: "💼",
      title: "Open Job Opportunities",
      subtitle: "Career Program",
      color: "from-indigo-100 to-purple-100",
      iconBg: "bg-indigo-100",
    },
    {
      icon: "🌐",
      title: "Global Certification",
      subtitle: "Guidance",
      color: "from-cyan-100 to-blue-100",
      iconBg: "bg-cyan-100",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            All the <span className="text-blue-600">Topics</span> Will Be
            Covered in <span className="text-blue-600">Detail</span> and{" "}
            <span className="text-blue-600">Also Include</span>
          </h2>
        </div>

        {/* Topics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {topics.map((topic, index) => (
            <div
              key={index}
              className={`bg-gradient-to-br ${topic.color} rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group`}
            >
              {/* Icon */}
              <div
                className={`w-20 h-20 ${topic.iconBg} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-sm`}
              >
                <span className="text-4xl">{topic.icon}</span>
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {topic.title}
              </h3>

              {/* Subtitle */}
              {topic.subtitle && (
                <p className="text-gray-700 text-sm font-medium">
                  {topic.subtitle}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
