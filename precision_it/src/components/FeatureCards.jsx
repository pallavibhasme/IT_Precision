import React from "react";
export default function FeatureCards() {
  const features = [
    {
      icon: "👨‍🏫",
      bgColor: "bg-blue-100",
      iconBgColor: "bg-blue-200",
      title: "Expert Instructors",
      description:
        "Learn from industry professionals with years of practical experience.",
    },
    {
      icon: "📚",
      bgColor: "bg-purple-100",
      iconBgColor: "bg-purple-200",
      title: "Project-based Learning",
      description:
        "Gain hands-on experience by working on real-world projects.",
    },
    {
      icon: "💼",
      bgColor: "bg-green-100",
      iconBgColor: "bg-green-200",
      title: "Internship Opportunities",
      description: "Get placed in top companies with our internship programs.",
    },
    {
      icon: "🏅",
      bgColor: "bg-yellow-100",
      iconBgColor: "bg-yellow-200",
      title: "Certification Programs",
      description:
        "Earn recognized certifications to boost your career prospects.",
    },
  ];

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-blue-50 to-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl font-extrabold text-center bg-clip-text text-transparent bg-gradient-to-r from-blue-800 to-purple-500 mb-12 relative">
          Learning Outcomes
          <span className="block w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mt-4 rounded"></span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`${feature.bgColor} rounded-3xl p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-2`}
            >
              {/* Icon Circle */}
              <div className="flex justify-center mb-6">
                <div
                  className={`${feature.iconBgColor} w-24 h-24 rounded-full flex items-center justify-center text-4xl`}
                >
                  {feature.icon}
                </div>
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-gray-900 mb-3 text-center">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-gray-700 text-center leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
