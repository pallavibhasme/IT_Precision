import React from "react";
import {
  BookOpen,
  Award,
  Users,
  TrendingUp,
  Target,
  Briefcase,
} from "lucide-react";

export default function MeaningfulHeroIllustration() {
  return (
    <div className="relative hidden lg:flex justify-center items-center">
      <div className="relative w-full max-w-md">
        {/* Animated gradient orbs */}
        <div className="absolute top-10 left-10 w-32 h-32 bg-yellow-400 opacity-20 rounded-full blur-2xl animate-pulse" />
        <div
          className="absolute bottom-10 right-10 w-40 h-40 bg-pink-400 opacity-20 rounded-full blur-2xl animate-pulse"
          style={{ animationDelay: "1s" }}
        />

        {/* Main illustration card */}
        <div className="relative z-10 bg-white bg-opacity-10 backdrop-blur-lg rounded-3xl p-8 border border-white border-opacity-20 shadow-2xl">
          {/* SAP Learning Journey Visualization */}
          <div className="space-y-6">
            {/* Header */}
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl mb-4 shadow-lg">
                <BookOpen className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-white font-bold text-xl">Your SAP Journey</h3>
              <p className="text-white text-opacity-70 text-sm mt-1">
                From Learning to Career Success
              </p>
            </div>

            {/* Learning Path Steps */}
            <div className="space-y-4">
              {/* Step 1: Learn */}
              <div className="flex items-center gap-4 bg-white bg-opacity-10 rounded-xl p-4 backdrop-blur-sm border border-white border-opacity-20 hover:bg-opacity-20 transition-all">
                <div className="flex-shrink-0 w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center shadow-lg">
                  <BookOpen className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <div className="text-white font-semibold text-sm">
                    Expert Training
                  </div>
                  <div className="text-white text-opacity-60 text-xs">
                    Live sessions & hands-on practice
                  </div>
                </div>
                <div className="text-white text-opacity-40 text-2xl font-bold">
                  01
                </div>
              </div>

              {/* Connecting line */}
              <div className="flex justify-center">
                <div className="w-0.5 h-6 bg-gradient-to-b from-white to-transparent opacity-30"></div>
              </div>

              {/* Step 2: Practice */}
              <div className="flex items-center gap-4 bg-white bg-opacity-10 rounded-xl p-4 backdrop-blur-sm border border-white border-opacity-20 hover:bg-opacity-20 transition-all">
                <div className="flex-shrink-0 w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center shadow-lg">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <div className="text-white font-semibold text-sm">
                    Real Projects
                  </div>
                  <div className="text-white text-opacity-60 text-xs">
                    Industry-based scenarios
                  </div>
                </div>
                <div className="text-white text-opacity-40 text-2xl font-bold">
                  02
                </div>
              </div>

              {/* Connecting line */}
              <div className="flex justify-center">
                <div className="w-0.5 h-6 bg-gradient-to-b from-white to-transparent opacity-30"></div>
              </div>

              {/* Step 3: Certify */}
              <div className="flex items-center gap-4 bg-white bg-opacity-10 rounded-xl p-4 backdrop-blur-sm border border-white border-opacity-20 hover:bg-opacity-20 transition-all">
                <div className="flex-shrink-0 w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center shadow-lg">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <div className="text-white font-semibold text-sm">
                    Get Certified
                  </div>
                  <div className="text-white text-opacity-60 text-xs">
                    Professional recognition
                  </div>
                </div>
                <div className="text-white text-opacity-40 text-2xl font-bold">
                  03
                </div>
              </div>

              {/* Connecting line */}
              <div className="flex justify-center">
                <div className="w-0.5 h-6 bg-gradient-to-b from-white to-transparent opacity-30"></div>
              </div>

              {/* Step 4: Career */}
              <div className="flex items-center gap-4 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-xl p-4 shadow-xl border border-yellow-400 border-opacity-30">
                <div className="flex-shrink-0 w-12 h-12 bg-white rounded-lg flex items-center justify-center shadow-lg">
                  <Briefcase className="w-6 h-6 text-orange-500" />
                </div>
                <div className="flex-1">
                  <div className="text-white font-semibold text-sm">
                    Launch Career
                  </div>
                  <div className="text-white text-opacity-80 text-xs">
                    100% placement support
                  </div>
                </div>
                <div className="text-white text-opacity-60 text-2xl font-bold">
                  04
                </div>
              </div>
            </div>

            {/* Stats footer */}
            <div className="grid grid-cols-3 gap-3 mt-6 pt-6 border-t border-white border-opacity-20">
              <div className="text-center">
                <div className="text-white font-bold text-2xl">500+</div>
                <div className="text-white text-opacity-60 text-xs">
                  Students
                </div>
              </div>
              <div className="text-center">
                <div className="text-white font-bold text-2xl">95%</div>
                <div className="text-white text-opacity-60 text-xs">
                  Success Rate
                </div>
              </div>
              <div className="text-center">
                <div className="text-white font-bold text-2xl">12+</div>
                <div className="text-white text-opacity-60 text-xs">
                  Courses
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Floating elements */}
        <div
          className="absolute -top-4 -right-4 bg-yellow-400 w-12 h-12 rounded-full flex items-center justify-center shadow-lg animate-bounce"
          style={{ animationDuration: "3s" }}
        >
          <TrendingUp className="w-6 h-6 text-white" />
        </div>

        <div
          className="absolute -bottom-4 -left-4 bg-pink-500 w-12 h-12 rounded-full flex items-center justify-center shadow-lg animate-bounce"
          style={{ animationDuration: "3s", animationDelay: "1.5s" }}
        >
          <Users className="w-6 h-6 text-white" />
        </div>
      </div>
    </div>
  );
}
