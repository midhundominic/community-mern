import React from "react";
import { ExternalLink, MapPin, Calendar } from "lucide-react";

export default function NewMembers() {
  const newMembers = [
    {
      name: "Alexandra Kim",
      role: "Senior Instructional Designer",
      company: "Salesforce",
      location: "San Francisco, CA",
      joinedDate: "2 days ago",
      profileImage:
        "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
      linkedInUrl: "https://linkedin.com/in/alexandra-kim-ld",
    },
    {
      name: "Michael Chen",
      role: "L&D Manager",
      company: "Tesla",
      location: "Austin, TX",
      joinedDate: "3 days ago",
      profileImage:
        "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
      linkedInUrl: "https://linkedin.com/in/michael-chen-learning",
    },
    {
      name: "Priya Sharma",
      role: "Learning Experience Designer",
      company: "Adobe",
      location: "Seattle, WA",
      joinedDate: "4 days ago",
      profileImage:
        "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
      linkedInUrl: "https://linkedin.com/in/priya-sharma-lxd",
    },
    {
      name: "Robert Johnson",
      role: "Corporate Training Director",
      company: "IBM",
      location: "New York, NY",
      joinedDate: "5 days ago",
      profileImage:
        "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
      linkedInUrl: "https://linkedin.com/in/robert-johnson-training",
    },
    {
      name: "Emma Rodriguez",
      role: "Learning Technology Specialist",
      company: "Spotify",
      location: "Stockholm, Sweden",
      joinedDate: "6 days ago",
      profileImage:
        "https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
      linkedInUrl: "https://linkedin.com/in/emma-rodriguez-edtech",
    },
    {
      name: "David Thompson",
      role: "Chief Learning Officer",
      company: "Airbnb",
      location: "San Francisco, CA",
      joinedDate: "1 week ago",
      profileImage:
        "https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
      linkedInUrl: "https://linkedin.com/in/david-thompson-clo",
    },
    {
      name: "Sarah Williams",
      role: "Instructional Design Manager",
      company: "Zoom",
      location: "San Jose, CA",
      joinedDate: "1 week ago",
      profileImage:
        "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
      linkedInUrl: "https://linkedin.com/in/sarah-williams-idm",
    },
    {
      name: "Carlos Martinez",
      role: "Learning Consultant",
      company: "Deloitte",
      location: "Chicago, IL",
      joinedDate: "1 week ago",
      profileImage:
        "https://images.pexels.com/photos/1212984/pexels-photo-1212984.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
      linkedInUrl: "https://linkedin.com/in/carlos-martinez-learning",
    },
  ];

  const handleMemberClick = (linkedInUrl: string) => {
    window.open(linkedInUrl, "_blank", "noopener,noreferrer");
  };

  // Duplicate the array to create seamless infinite scroll
  const duplicatedMembers = [...newMembers, ...newMembers];

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            New Members
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto px-4 sm:px-0">
            Welcome our newest community members! Connect with fellow L&D
            professionals who have recently joined our growing network.
          </p>
        </div>

        {/* Rotating Members Row */}
        <div className="relative">
          <div className="flex animate-scroll space-x-4 sm:space-x-6">
            {duplicatedMembers.map((member, index) => (
              <div
                key={index}
                // onClick={() => handleMemberClick(member.linkedInUrl)}
                className="flex-shrink-0 w-72 sm:w-80 bg-white rounded-xl p-4 sm:p-6 shadow-sm hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 cursor-pointer group"
              >
                <div className="flex items-center space-x-3 sm:space-x-4">
                  <div className="relative">
                    <img
                      src={member.profileImage}
                      alt={member.name}
                      className="w-12 h-12 sm:w-16 sm:h-16 rounded-full object-cover border-4 border-white shadow-md group-hover:border-indigo-100 transition-colors"
                    />
                    <div className="absolute -top-1 -right-1 w-4 h-4 sm:w-5 sm:h-5 bg-indigo-600 rounded-full flex items-center justify-center group-hover:bg-indigo-700 transition-colors">
                      <ExternalLink className="w-2 h-2 sm:w-3 sm:h-3 text-white" />
                    </div>
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-1 group-hover:text-indigo-600 transition-colors truncate">
                      {member.name}
                    </h3>

                    <p className="text-xs sm:text-sm text-gray-600 mb-1 font-medium truncate">
                      {member.role}
                    </p>

                    <p className="text-xs sm:text-sm text-indigo-600 font-semibold mb-2 truncate">
                      {member.company}
                    </p>

                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between text-xs text-gray-500 space-y-1 sm:space-y-0">
                      <div className="flex items-center">
                        <MapPin className="w-2.5 h-2.5 sm:w-3 sm:h-3 mr-1" />
                        <span className="truncate">{member.location}</span>
                      </div>

                      <div className="flex items-center sm:ml-2">
                        <Calendar className="w-2.5 h-2.5 sm:w-3 sm:h-3 mr-1" />
                        <span className="whitespace-nowrap">
                          {member.joinedDate}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* <div className="mt-4 pt-4 border-t border-gray-100">
                  <div className="flex items-center justify-center text-xs text-indigo-600 font-medium group-hover:text-indigo-700 transition-colors">
                    <span className="text-xs">View LinkedIn Profile</span>
                    <ExternalLink className="w-2.5 h-2.5 sm:w-3 sm:h-3 ml-1" />
                  </div>
                </div> */}
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-8 sm:mt-12">
          <div className="flex flex-col sm:flex-row sm:items-center justify-center space-y-2 sm:space-y-0 sm:space-x-4 text-gray-600">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium">
                8 new members this week
              </span>
            </div>
            <span className="text-gray-400 hidden sm:inline">•</span>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span className="text-sm">1,200+ total members</span>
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
