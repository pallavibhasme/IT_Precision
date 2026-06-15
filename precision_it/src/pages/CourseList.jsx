// src/pages/CourseList.jsx
import React from "react";
import { Link } from "react-router-dom";
import { courses } from "../data/courses";

export default function CourseList() {
  return (
    <section className="bg-[#F9F5FF] py-8">
      <div className="max-w-7xl mx-auto px-6">
        {/* Course Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {courses.map((course) => (
            <div
              key={course.id}
              className="bg-white p-6 rounded-xl shadow-lg border border-transparent hover:border-blue-600 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
            >
              {/* Icon */}
              <div className="flex justify-center items-center mb-4 text-4xl text-blue-600">
                {course.icon}
              </div>

              {/* Title */}
              <h2 className="text-xl font-bold text-gray-900 mb-2 font-[Poppins]">
                {course.title}
              </h2>

              {/* Subtitle */}
              <p className="text-gray-600 mb-4 font-[Inter]">
                {course.subtitle}
              </p>

              {/* Duration */}
              <p className="text-sm text-gray-500 mb-6">
                <span className="font-semibold">Duration:</span>{" "}
                {course.duration}
              </p>

              {/* Button */}
              <Link
                to={`/course/${course.id}`}
                className="inline-block bg-gradient-to-r from-blue-500 to-purple-500 text-white px-4 py-2 rounded-full font-semibold hover:from-blue-700 hover:to-purple-700 transition"
              >
                Know More
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
