import React from "react";
import { GraduationCap, Users, Target, Lightbulb, UserStar, BriefcaseBusiness } from "lucide-react";

export default function WhoShouldJoin() {
  const roles = [
    {
      icon: GraduationCap,
      title: "L&D Managers",
      description:
        "Leading learning initiatives and building organizational capability",
    },
    {
      icon: Users,
      title: "Instructional Designers",
      description:
        "Creating engaging learning experiences and educational content",
    },
    {
      icon: Target,
      title: "Corporate Trainers",
      description:
        "Delivering training programs and facilitating learning sessions",
    },
    {
      icon: Lightbulb,
      title: "Learning Consultants",
      description:
        "Advising organizations on learning strategy and implementation",
    },
    {
      icon: UserStar,
      title: "CHROs",
      description: "Driving strategic talent development, workforce engagement, and organizational transformation through learning and development initiatives."
    },
    {
      icon: BriefcaseBusiness,
      title: "HR Professionals",
      description: "Enhancing employee performance, managing talent, and aligning workforce learning with business goals."
    },
  ];

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Who Should Join
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto px-4 sm:px-0">
            This community is designed for learning professionals who are
            passionate about innovation, growth, and shaping the future of
            workplace learning.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {roles.map((role, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 bg-purple-100 rounded-lg mb-4">
                <role.icon className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {role.title}
              </h3>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                {role.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
