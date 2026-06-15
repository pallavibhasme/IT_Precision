import React from "react";
import {
  Award,
  Users,
  Target,
  Lightbulb,
  CheckCircle,
  TrendingUp,
  BookOpen,
  Briefcase,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "./Footer";
import ProfessionalJourney from "../components/ProfessionalJourney";
import { Link } from "react-router-dom";

export default function About() {
  const values = [
    {
      icon: <Users className="w-10 h-10" />,
      title: "Industry-Experienced Trainers",
      description:
        "Seasoned professionals with years of real-world SAP experience bringing practical insights and expert guidance.",
      color: "from-blue-500 to-blue-600",
    },
    {
      icon: <Target className="w-10 h-10" />,
      title: "100% Practical Training",
      description:
        "Focus on project-based learning with real-time projects, case studies, and simulations that build confidence.",
      color: "from-purple-500 to-purple-500",
    },
    {
      icon: <Award className="w-10 h-10" />,
      title: "Certification Advantage",
      description:
        "Industry-recognized certificates that enhance professional profiles and validate skills to employers.",
      color: "from-pink-500 to-pink-600",
    },
    {
      icon: <TrendingUp className="w-10 h-10" />,
      title: "Career-Focused Approach",
      description:
        "Programs designed for career growth, preparing candidates for consulting roles and technical jobs worldwide.",
      color: "from-indigo-500 to-indigo-600",
    },
  ];

  const features = [
    {
      text: "LMS Access for 24/7 Learning",
      icon: <BookOpen className="w-5 h-5" />,
    },
    {
      text: "Real SAP Project Experience",
      icon: <Briefcase className="w-5 h-5" />,
    },
    {
      text: "100% Placement Assistance",
      icon: <TrendingUp className="w-5 h-5" />,
    },
    {
      text: "Professional Resume Building",
      icon: <Award className="w-5 h-5" />,
    },
    { text: "Mock Interview Sessions", icon: <Users className="w-5 h-5" /> },
    {
      text: "Global Certification Guidance",
      icon: <Target className="w-5 h-5" />,
    },
    {
      text: "Certificate of Completion",
      icon: <CheckCircle className="w-5 h-5" />,
    },
    { text: "Post Training Support", icon: <Lightbulb className="w-5 h-5" /> },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <Navbar />
      {/* Header Section */}
      <div className="relative bg-gradient-to-br from-blue-200 via-purple-200 to-pink-200 text-black py-20 overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500 rounded-full -mr-48 -mt-48 opacity-10"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500 rounded-full -ml-48 -mb-48 opacity-10"></div>

        <div className="relative max-w-7xl mx-auto px-6 text-center mt-20">
          <h1 className="text-5xl md:text-6xl font-bold mb-5 animate-fade-in">
            About IT Precision Institute
          </h1>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto mb-10">
            Bridging the gap between learning and professional excellence
            through hands-on SAP training
          </p>
        </div>
      </div>

      {/* Main Story Section */}
      <div className="max-w-7xl mx-auto px-6 pb-20">
        <div className="bg-white rounded-2xl p-8 md:p-12 shadow-xl mb-16">
          <div className="space-y-6 text-gray-700 leading-relaxed text-lg">
            <p>
              At{" "}
              <strong className="text-blue-600">
                IT Precision Institute of Technology
              </strong>
              , we are committed to empowering candidates with industry-ready
              skills in the IT and SAP domains. Established with a vision to
              bridge the gap between learning and professional excellence, our
              institute focuses on providing hands-on, practical training that
              prepares candidates for real-world challenges.
            </p>

            <p>
              We specialize in SAP training across various modules including MM,
              FICO, SD, PP, PS, PM, QM, TMS, EWM, Ariba, HCM, and ABAP. Our
              expert trainers, with years of industry experience, bring deep
              insights, real-time project exposure, and practical knowledge to
              every session.
            </p>

            <p>
              Our mission is simple: to equip candidates with the confidence,
              expertise, and practical skills needed to excel in their SAP
              careers. Every training program is designed to offer live project
              experience, case studies, and industry-relevant learning, ensuring
              our candidates are not just trained but truly job-ready.
            </p>

            <p className="font-semibold text-gray-900 text-xl">
              At IT Precision Institute of Technology, we don't just teach SAP —
              we nurture professionals who can deliver in the dynamic world of
              enterprise technology.
            </p>
          </div>
        </div>

        {/* Vision & Mission */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          <div className="bg-gradient-to-br from-blue-500 to-blue-700 rounded-2xl p-8 text-white shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-center mb-6">
              <div className="w-14 h-14 bg-opacity-20 rounded-xl flex items-center justify-center mr-4">
                <Lightbulb className="w-8 h-8" />
              </div>
              <h3 className="text-3xl font-bold">Our Vision</h3>
            </div>
            <p className="text-blue-100 leading-relaxed text-lg">
              To become the leading SAP training institute that transforms
              aspiring professionals into industry-ready experts through
              practical, hands-on learning experiences and comprehensive skill
              development.
            </p>
          </div>

          <div className="bg-gradient-to-br from-purple-600 to-purple-700 rounded-2xl p-8 text-white shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-center mb-6">
              <div className="w-14 h-14  bg-opacity-20 rounded-xl flex items-center justify-center mr-4">
                <Target className="w-8 h-8" />
              </div>
              <h3 className="text-3xl font-bold">Our Mission</h3>
            </div>
            <p className="text-purple-100 leading-relaxed text-lg">
              To provide world-class SAP training with practical exposure,
              ensuring every candidate gains the confidence and skills to
              succeed in enterprise technology careers and contribute
              meaningfully to organizations.
            </p>
          </div>
        </div>

        {/* Why Choose Us */}
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-gray-800">
            Why Choose Us?
          </h2>
          <p className="text-center text-gray-600 mb-12 text-xl max-w-3xl mx-auto">
            Experience the difference with our comprehensive approach to SAP
            training
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
                style={{
                  animation: `slideUp 0.6s ease-out ${index * 0.1}s both`,
                }}
              >
                <div
                  className={`w-14 h-14 bg-gradient-to-r ${value.color} rounded-xl flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform`}
                >
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* What We Offer */}
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-gray-800">
            What We Offer
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {features.map((feature, index) => (
              <div
                key={index}
                className="flex items-center bg-white p-5 rounded-xl hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-2 border-transparent hover:border-blue-700"
              >
                <div className="w-10 h-10 bg-gradient-to-r from-green-400 to-green-500 rounded-lg flex items-center justify-center text-white mr-4 flex-shrink-0">
                  {feature.icon}
                </div>
                <span className="text-gray-800 font-semibold text-lg">
                  {feature.text}
                </span>
              </div>
            ))}
          </div>
        </div>

        <ProfessionalJourney />

        {/* Certifications */}

        {/* CTA Section */}
        <div className="bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 rounded-2xl p-12 text-center shadow-xl mt-16 border border-white">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Ready to Start Your SAP Journey?
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Join hundreds of successful professionals who transformed their
            careers with us
          </p>
          <Link
            to="/enrollment"
            className="bg-gradient-to-r from-blue-500 to-purple-500  text-white px-10 py-4 rounded-xl font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all inline-flex items-center gap-2"
          >
            <span>✨</span>
            Enroll Now
          </Link>
        </div>
      </div>

      <style>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        .animate-fade-in {
          animation: fade-in 0.5s ease-out;
        }
      `}</style>
      <Footer />
    </div>
  );
}
