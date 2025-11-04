import React from "react";
import { BookOpen, Zap, Calendar, Heart } from "lucide-react";

export default function Benefits() {
  const benefits = [
    {
      icon: BookOpen,
      title: "Exclusive Resources",
      description:
        "Access to curated learning materials, templates, and frameworks shared by community members.",
    },
    {
      icon: Zap,
      title: "Early Access to Tools",
      description:
        "Be the first to try new learning technologies and provide feedback to shape their development.",
    },
    {
      icon: Calendar,
      title: "Community Events",
      description:
        "Join virtual meetups, workshops, and networking events designed for L&D professionals.",
    },
    {
      icon: Heart,
      title: "Peer-to-Peer Support",
      description:
        "Get help with challenges, share victories, and build meaningful professional relationships.",
    },
  ];

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Benefits of Joining
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto px-4 sm:px-0">
            Membership comes with exclusive perks designed to accelerate your
            professional growth and keep you at the forefront of learning
            innovation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="flex items-start space-x-4 p-4 sm:p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
            >
              <div className="flex-shrink-0">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-indigo-100 rounded-lg">
                  <benefit.icon className="w-6 h-6 text-indigo-600" />
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {benefit.title}
                </h3>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
