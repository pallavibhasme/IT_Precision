import React from "react";
import { useNavigate } from "react-router-dom";
import { courses } from "../data/courses";
import { CheckCircle, ChevronRight, BookOpen, Users, Star } from "lucide-react";
import { Phone, Mail, MapPin } from "lucide-react";
import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import WhyChooseUs from "../components/WhyChooseUs";

import {
  AcademicCapIcon,
  ComputerDesktopIcon,
  CubeIcon,
  UserGroupIcon,
} from "@heroicons/react/24/solid";
import CourseList from "./CourseList";
import Footer from "./Footer";
import FeatureCards from "../components/FeatureCards";
import AboutTrainer from "../components/AboutTrainer";
import Testimonial from "../components/Testimonial";
import KeyFeaturesSection from "../components/KeyFeaturesSection";
//  import { ChevronRight } from "lucide-react";
//  import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  const outcomes = [
    "Expert Trainers with Real-World Experience",
    "Hands-On Learning with Live Projects",
    "Industry-Aligned Curriculum",
    "100% Placement Assistance",
  ];

  function getCourseIcon(title) {
    switch (title) {
      case "SAP Finance":
        return <AcademicCapIcon className="w-12 h-12" />;
      case "SAP Logistics":
        return <CubeIcon className="w-12 h-12" />;
      case "SAP Development":
        return <ComputerDesktopIcon className="w-12 h-12" />;
      case "SAP HR":
        return <UserGroupIcon className="w-12 h-12" />;
      default:
        return <AcademicCapIcon className="w-12 h-12" />;
    }
  }

  return (
    <div className="min-h-screen font-sans bg-gradient-to-br from-white to-purple-50 text-gray-800">
      {/* Navbar */}
      {/* <Navbar /> */}

      {/* Hero Section */}
      <HeroSection />
      <div className="flex gap-4 justify-center bg-[#FAF6FF] pt-16">
        <button className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold rounded-lg shadow-lg hover:scale-105  transform transition-all duration-300">
          Explore Courses
        </button>

        <button className="px-6 py-3 border-2 border-blue-500 text-blue-900 font-semibold rounded-lg hover:bg-gradient-to-r from-blue-500 to-purple-500 hover:text-white transition-all duration-300">
          Learn More
        </button>
      </div>

      {/* Courses Section */}
      <section id="courses" className="relative bg-[#FAF6FF] overflow-hidden">
        {/* Content */}
        <div className="relative w-[90vw] mx-auto max-w-7xl py-24 px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-4 font-[Poppins] tracking-tight">
              Explore Our{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-800 to-purple-500">
                SAP
              </span>{" "}
              Courses
            </h2>
            <p className="text-lg md:text-xl bg-gradient-to-r from-blue-800 via-purle-500 to-blue-800 inline-block text-transparent bg-clip-text  font-extrabold  max-w-3xl mx-auto italic font-[Inter] leading-relaxed">
              Learn from certified professionals through structured, hands-on
              SAP training programs.
            </p>
          </div>

          {/* Course Cards */}
          <CourseList />
        </div>
      </section>

      <WhyChooseUs />

      {/* Learning Outcomes */}
      {/* <section className="bg-gradient-to-br from-blue-50 to-purple-50 py-24 px-6">
        <div className="max-w-6xl mx-auto text-center mb-12 space-y-3">
          <h2 className="text-4xl font-bold text-gray-900">
            Why Choose IT Precision Institute?
          </h2>
          <p className="text-gray-600 text-lg">
            We focus on real skills that prepare you for your dream tech career.
          </p>
        </div>
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
          {outcomes.map((item, idx) => (
            <div
              key={idx}
              className="bg-white p-10 rounded-3xl shadow-lg text-center hover:bg-gradient-to-br hover:from-blue-500 hover:to-purple-500 hover:text-white transition-all transform hover:-translate-y-2"
            >
              <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" />
              <p className="font-semibold text-lg">{item}</p>
            </div>
          ))}
        </div>
      </section> */}
      <FeatureCards />
      {/* About Trainer Section */}
      <AboutTrainer />

      <KeyFeaturesSection />

      {/* Testimonials Section */}
      {/* <Testimonial /> */}

      {/* Footer */}
      <Footer />
    </div>
  );
}
