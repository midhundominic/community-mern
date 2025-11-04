import React from "react";
import { MessageCircle, Users, TrendingUp, Calendar } from "lucide-react";

export default function About() {
  const features = [
    {
      icon: MessageCircle,
      title: "Expert Discussions",
      description:
        "Daily conversations with industry leaders and practitioners sharing insights and best practices.",
    },
    {
      icon: Users,
      title: "Networking",
      description:
        "Connect with L&D professionals from Fortune 500 companies and innovative startups worldwide.",
    },
    {
      icon: TrendingUp,
      title: "Peer Learning",
      description:
        "Learn from real-world experiences, case studies, and challenges shared by community members.",
    },
    {
      icon: Calendar,
      title: "Industry AMAs",
      description:
        "Regular Ask-Me-Anything sessions with thought leaders, authors, and learning technology innovators.",
    },
  ];

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            About The Community
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto px-4 sm:px-0">
            Our community platform brings together the brightest minds in
            learning and development to share knowledge, solve challenges, and
            shape the future of corporate education.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center group p-4 sm:p-0">
              <div className="inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 bg-indigo-100 rounded-lg mb-4 group-hover:bg-indigo-200 transition-colors">
                <feature.icon className="w-7 h-7 sm:w-8 sm:h-8 text-indigo-600" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
