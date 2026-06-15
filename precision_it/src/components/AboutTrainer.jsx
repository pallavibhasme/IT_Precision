import React from "react";

const AboutTrainer = () => {
  const trainerInfo = [
    {
      id: 1,
      text: "Our training programs are delivered by certified IT Precision trainers with over 15+ years of industry expertise, currently working with top MNCs.",
      boldText: "Our training programs",
    },
    {
      id: 2,
      text: "Trainers actively work on live projects and incorporate real-world scenarios into sessions for practical, industry-relevant learning.",
      boldText: null,
    },
    {
      id: 3,
      text: "Industry experts passionate about education, dedicated to providing exceptional training tailored to each student's career growth.",
      boldText: "exceptional training",
    },
    {
      id: 4,
      text: "IT Precision has received multiple awards for training excellence, reflecting our commitment to quality education.",
      boldText: null,
    },
  ];

  const renderText = (text, boldText) => {
    if (!boldText) {
      return <span>{text}</span>;
    }

    const parts = text.split(boldText);
    return (
      <>
        {parts[0]}
        <strong className="font-semibold text-purple-800">{boldText}</strong>
        {parts[1]}
      </>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 sm:py-16 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-10 sm:mb-14 text-gray-800">
          About <span className="text-purple-700">Our Trainer</span>
        </h1>

        {/* Info Boxes */}
        <div className="space-y-5">
          {trainerInfo.map((item) => (
            <div
              key={item.id}
              className="bg-gradient-to-r from-indigo-50 via-purple-50 to-pink-50 border-l-4 border-purple-800 rounded-lg p-6 shadow-sm hover:shadow-md hover:translate-x-1 transition-all duration-200 ease-in-out"
            >
              <p className="text-purple-900 leading-relaxed text-sm sm:text-base">
                {renderText(item.text, item.boldText)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AboutTrainer;
