import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { courses } from "../data/courses";
import Footer from "./Footer";
import {
  ChevronRight,
  CheckCircle,
  Clock,
  Video,
  ArrowLeft,
  Award,
  Users,
  TrendingUp,
  BookOpen,
  Target,
  Briefcase,
  Download,
  Star,
  PlayCircle,
  Calendar,
  Lightbulb,
  Globe,
  Zap,
} from "lucide-react";
import TopicsCoveredSection from "../components/TopicsCoveredSection";

const courseImages = {
  "SAP MM S/4HANA":
    "https://images.unsplash.com/photo-1553413077-190dd305871c?w=800&q=80",
  "SAP FICO S/4HANA":
    "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800&q=80",
  "SAP Ariba S/4HANA":
    "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=800&q=80",
  "SAP EWM S/4HANA":
    "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80",
  "SAP ABAP S/4HANA":
    "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&q=80",
  "SAP SD S/4HANA":
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
  "SAP PP S/4HANA":
    "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&q=80",
  "SAP PS S/4HANA":
    "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80",
  "SAP PM S/4HANA":
    "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&q=80",
  "SAP QM S/4HANA":
    "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80",
  "SAP TMS S/4HANA":
    "https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?w=800&q=80",
  "SAP HCM S/4HANA":
    "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80",
};

export default function CoursePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const course = courses.find((c) => c.id === parseInt(id));
  const [activeTab, setActiveTab] = useState("overview");

  if (!course) return <p className="p-8 text-center">Course not found</p>;

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
  const courseImage =
    courseImages[course.title] || courseImages["SAP MM S/4HANA"];

  const scrollToContact = () => {
    navigate("/");
    scrollToTop();
    setTimeout(() => {
      document
        .getElementById("contact")
        ?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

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
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Hero Section with Diagonal Layout */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100">
        {/* Decorative Background Elements */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse delay-1000"></div>

        <div className="relative max-w-7xl mx-auto px-6 py-12">
          <button
            onClick={() => {
              navigate("/");
              scrollToTop();
            }}
            className="flex items-center text-gray-700 hover:text-blue-600 mb-8 transition-colors group bg-white/50 backdrop-blur-sm px-4 py-2 rounded-lg"
          >
            <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
            <span className="text-sm font-medium">Back to Courses</span>
          </button>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
                <Star className="w-4 h-4 fill-current" />
                Most Popular Course
              </div>

              <div className="space-y-4">
                {/* <div className="text-6xl">{course.icon}</div> */}
                <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                  {course.title}
                </h1>
                <p className="text-xl text-gray-600 font-medium">
                  {course.subtitle}
                </p>
                <p className="text-lg text-gray-500 leading-relaxed">
                  {course.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                {[
                  { icon: Clock, text: course.duration, color: "blue" },
                  { icon: Video, text: "Live Training", color: "purple" },
                  { icon: Award, text: "Certificate", color: "pink" },
                  { icon: Users, text: "Job Support", color: "indigo" },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className={`flex items-center gap-2 bg-${item.color}-50 text-${item.color}-700 px-4 py-2 rounded-lg border border-${item.color}-200`}
                  >
                    <item.icon className="w-4 h-4" />
                    <span className="text-sm font-medium">{item.text}</span>
                  </div>
                ))}
              </div>

              <button
                onClick={scrollToContact}
                className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-8 py-4 rounded-xl font-semibold hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center gap-2 group"
              >
                Enroll Now - Limited Seats
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Right Image with Overlay Cards */}
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl transform hover:scale-105 transition-all duration-500">
                <img
                  src={courseImage}
                  alt={course.title}
                  className="w-full h-[400px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>

                {/* Floating Card */}
              </div>

              {/* Floating Badge */}
              <div className="absolute -top-4 -right-4 bg-gradient-to-br from-yellow-400 to-orange-500 text-white p-4 rounded-full shadow-xl">
                <div className="text-center">
                  <div className="text-xl font-bold">4.9</div>
                  <div className="text-xs">Rating</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Animated Stats Bar */}
      <section className="bg-white/70 backdrop-blur-sm shadow-sm border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: CheckCircle,
                value: "100%",
                label: "Job Assistance",
                color: "green",
              },
              {
                icon: PlayCircle,
                value: "Real-time",
                label: "Live Projects",
                color: "blue",
              },
              {
                icon: Award,
                value: "15+ Years",
                label: "Expert Trainers",
                color: "purple",
              },
              {
                icon: Globe,
                value: "Global",
                label: "Certification",
                color: "pink",
              },
            ].map((stat, idx) => (
              <div
                key={idx}
                className={`text-center p-6 bg-${stat.color}-50 rounded-xl hover:shadow-lg transition-all hover:scale-105`}
              >
                <stat.icon
                  className={`w-8 h-8 mx-auto mb-2 text-${stat.color}-600`}
                />
                <div
                  className={`text-3xl font-bold text-${stat.color}-600 mb-1`}
                >
                  {stat.value}
                </div>
                <div className="text-sm text-gray-600 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tab Navigation with Pills */}
      <section className="bg-white/50 backdrop-blur-sm sticky top-0 z-40 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex gap-3 overflow-x-auto">
            {[
              { id: "overview", label: "Overview", icon: BookOpen },
              { id: "outcomes", label: "What You'll Learn", icon: Target },
              { id: "careers", label: "Career Paths", icon: Briefcase },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-full font-semibold whitespace-nowrap transition-all ${
                  activeTab === tab.id
                    ? "bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg scale-105"
                    : "bg-white text-gray-600 hover:bg-gray-50 hover:shadow-md"
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content with Zigzag Layout */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {activeTab === "overview" && (
              <>
                {/* Alternating Layout Cards */}
                <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200">
                  <div className="bg-gradient-to-r from-blue-100 to-purple-100 p-8">
                    <div className="flex items-center gap-4">
                      <div className="bg-white p-3 rounded-xl shadow-md">
                        <BookOpen className="w-8 h-8 text-blue-600" />
                      </div>
                      <h2 className="text-3xl font-bold text-gray-900">
                        About This Training
                      </h2>
                    </div>
                  </div>
                  <div className="p-8 space-y-4">
                    {course.details.data.map((paragraph, idx) => (
                      <p
                        key={idx}
                        className="text-gray-700 leading-relaxed text-lg"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>

                {/* Image Card with Text Overlay */}
                <div className="relative rounded-2xl overflow-hidden shadow-xl h-64">
                  <img
                    src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80"
                    alt="Learning"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-purple-900/90 flex items-center justify-center">
                    <div className="text-center text-white p-8">
                      <h3 className="text-3xl font-bold mb-4">
                        Course Overview
                      </h3>
                      <p className="text-lg text-blue-100">
                        {course.details.overview}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Highlighted Card */}
                <div className="bg-gradient-to-br from-purple-100 via-pink-100 to-blue-100 rounded-2xl p-8 border-2 border-purple-200 shadow-lg">
                  <div className="flex items-start gap-4">
                    <div className="bg-white p-3 rounded-xl shadow-md">
                      <Zap className="w-8 h-8 text-purple-600" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-4">
                        Why Learn This Course?
                      </h3>
                      <p className="text-gray-700 leading-relaxed text-lg">
                        {course.details.why}
                      </p>
                    </div>
                  </div>
                </div>
              </>
            )}

            {activeTab === "outcomes" && (
              <div className="space-y-4">
                {course.details.outcomes.map((outcome, idx) => (
                  <div
                    key={idx}
                    className={`flex items-start gap-4 p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 ${
                      idx % 2 === 0
                        ? "bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200"
                        : "bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200"
                    }`}
                  >
                    <div
                      className={`p-2 rounded-lg ${
                        idx % 2 === 0 ? "bg-blue-500" : "bg-purple-500"
                      }`}
                    >
                      <CheckCircle className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-gray-800 text-lg leading-relaxed font-medium">
                      {outcome}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "careers" && (
              <div className="grid sm:grid-cols-2 gap-4">
                {course.details.careers.map((career, idx) => (
                  <div
                    key={idx}
                    className="group relative overflow-hidden bg-gradient-to-br from-white to-blue-50 p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 border border-blue-100"
                  >
                    <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-blue-200 to-purple-200 rounded-bl-full opacity-50"></div>
                    <div className="relative flex items-center gap-3">
                      <Briefcase className="w-6 h-6 text-blue-600 group-hover:scale-110 transition-transform" />
                      <span className="text-gray-800 font-semibold text-base">
                        {career}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Sticky Sidebar */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 sticky top-24">
              <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <Star className="w-5 h-5 text-yellow-500 fill-current" />
                Course Highlights
              </h3>
              <div className="space-y-4">
                {[
                  {
                    icon: Clock,
                    label: "Duration",
                    value: course.duration,
                    color: "blue",
                  },
                  {
                    icon: Video,
                    label: "Training Mode",
                    value: "Live Online",
                    color: "purple",
                  },
                  {
                    icon: Award,
                    label: "Certification",
                    value: "Professional",
                    color: "green",
                  },
                  {
                    icon: Users,
                    label: "Placement",
                    value: "100% Support",
                    color: "pink",
                  },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className={`flex items-center gap-4 p-4 bg-${item.color}-50 rounded-xl border border-${item.color}-200`}
                  >
                    <div className={`bg-${item.color}-100 p-2.5 rounded-lg`}>
                      <item.icon className={`w-5 h-5 text-${item.color}-600`} />
                    </div>
                    <div>
                      <div className="font-bold text-gray-900 text-sm">
                        {item.value}
                      </div>
                      <div className="text-xs text-gray-600">{item.label}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 space-y-3">
                <button
                  onClick={() => {
                    navigate("/enrollment");
                    scrollToTop();
                  }}
                  className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-4 rounded-xl font-semibold hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
                >
                  Enroll Now
                  <ChevronRight className="w-5 h-5" />
                </button>
                <button className="w-full bg-gray-100 text-gray-700 px-6 py-3 rounded-xl font-semibold hover:bg-gray-200 transition-all flex items-center justify-center gap-2">
                  <Download className="w-4 h-4" />
                  Download Brochure
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <TopicsCoveredSection />

      <div className="mb-16 ml-10 mr-10">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 pt-8 text-gray-800">
          What We Offer
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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

      {/* CTA Section */}
      <section className="relative overflow-hidden bg-gradient-to-r from-blue-100 via-purple-100 to-pink-100 py-16">
        <div className="absolute top-0 left-0 w-full h-full opacity-20">
          <div className="absolute top-10 left-10 w-72 h-72 bg-blue-300 rounded-full filter blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-72 h-72 bg-purple-300 rounded-full filter blur-3xl"></div>
        </div>
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Ready to Transform Your Career?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Join thousands of successful professionals who have mastered SAP
            with our expert-led training
          </p>
          <button
            onClick={scrollToContact}
            className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-10 py-5 rounded-xl font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 inline-flex items-center gap-3"
          >
            Get Started Today
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
