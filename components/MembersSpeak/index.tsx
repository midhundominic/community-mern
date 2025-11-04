import React from "react";
import { Quote, Star } from "lucide-react";

export default function MembersSpeak() {
  const testimonials = [
    {
      name: "Sarah Chen",
      role: "Senior L&D Manager",
      company: "Microsoft",
      content:
        "This community has been a game-changer for my career. The daily discussions and expert insights have helped me stay ahead of industry trends and implement cutting-edge learning strategies.",
      rating: 5,
      avatar: "👩‍💼",
    },
    {
      name: "Marcus Rodriguez",
      role: "Instructional Designer",
      company: "Amazon",
      content:
        "The peer-to-peer support here is incredible. I've solved complex design challenges through conversations with fellow IDs and discovered tools that have transformed my workflow.",
      rating: 5,
      avatar: "👨‍💻",
    },
    {
      name: "Emily Watson",
      role: "Learning Technology Lead",
      company: "Google",
      content:
        "Being part of this community means having access to the brightest minds in L&D. The AMAs with industry leaders and early access to new tools have been invaluable for my team.",
      rating: 5,
      avatar: "👩‍🔬",
    },
    {
      name: "David Park",
      role: "Corporate Training Director",
      company: "Apple",
      content:
        "The networking opportunities are unmatched. I've built meaningful professional relationships and collaborated on projects that have significantly impacted our learning outcomes.",
      rating: 5,
      avatar: "👨‍🎓",
    },
    {
      name: "Lisa Thompson",
      role: "Learning Consultant",
      company: "Independent",
      content:
        "This community keeps me connected to the pulse of the industry. The shared resources and case studies have directly contributed to the success of my client projects.",
      rating: 5,
      avatar: "👩‍🏫",
    },
    {
      name: "James Mitchell",
      role: "VP of Learning",
      company: "Netflix",
      content:
        "The quality of discussions and the caliber of members in this community is exceptional. It's become my go-to resource for strategic learning insights and industry best practices.",
      rating: 5,
      avatar: "👨‍💼",
    },
    {
      name: "Rachel Green",
      role: "Chief Learning Officer",
      company: "Slack",
      content:
        "The collaborative spirit here is amazing. I've found mentors, mentees, and peers who challenge me to think differently about learning strategy and execution.",
      rating: 5,
      avatar: "👩‍💼",
    },
    {
      name: "Alex Johnson",
      role: "Learning Experience Designer",
      company: "Uber",
      content:
        "This community has opened doors I never knew existed. The connections I've made have led to speaking opportunities and career advancement I couldn't have imagined.",
      rating: 5,
      avatar: "👨‍🎨",
    },
  ];

  // Duplicate the array to create seamless infinite scroll
  const duplicatedTestimonials = [...testimonials, ...testimonials];

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-gray-50 to-indigo-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Members Speak
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto px-4 sm:px-0">
            Hear from L&D professionals who are already part of our thriving
            community and discover how it's transforming their careers and
            organizations.
          </p>
        </div>

        {/* Rotating Testimonials Row */}
        <div className="relative">
          <div className="flex animate-scroll space-x-4 sm:space-x-6">
            {duplicatedTestimonials.map((testimonial, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-80 sm:w-96 bg-white rounded-xl p-4 sm:p-6 shadow-sm hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
              >
                <div className="flex items-start justify-between mb-4">
                  <Quote className="w-6 h-6 sm:w-8 sm:h-8 text-indigo-600 opacity-60 flex-shrink-0" />
                  <div className="flex ml-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-400 fill-current"
                      />
                    ))}
                  </div>
                </div>

                <p className="text-gray-700 mb-4 sm:mb-6 leading-relaxed text-xs sm:text-sm line-clamp-4">
                  "{testimonial.content}"
                </p>

                <div className="flex items-center">
                  <div className="text-2xl sm:text-3xl mr-3 sm:mr-4 flex-shrink-0">
                    {testimonial.avatar}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="text-sm sm:text-base font-semibold text-gray-900 truncate">
                      {testimonial.name}
                    </h4>
                    <p className="text-xs sm:text-sm text-gray-600 truncate">
                      {testimonial.role}
                    </p>
                    <p className="text-xs sm:text-sm text-indigo-600 font-medium truncate">
                      {testimonial.company}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-8 sm:mt-12">
          <div className="flex flex-col sm:flex-row sm:items-center justify-center space-y-2 sm:space-y-0 sm:space-x-2 text-gray-600">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-400 fill-current"
                />
              ))}
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center space-y-1 sm:space-y-0 sm:space-x-2">
              <span className="text-base sm:text-lg font-medium">
                4.9/5 average rating
              </span>
              <span className="text-gray-400 hidden sm:inline">•</span>
              <span className="text-sm sm:text-base">
                1,200+ active members
              </span>
            </div>
          </div>
        </div>
      </div>
      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .animate-scroll {
          animation: scroll 30s linear infinite;
        }

        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
}
