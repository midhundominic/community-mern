import React from "react";
import Image from "next/image";

export default function TrustedBy() {
  const companies = [
    { name: "Microsoft", logo: "/logos/microsoft.svg" },
    { name: "Google", logo: "/logos/google.svg" },
    { name: "Amazon", logo: "/logos/amazon.svg" },
    { name: "Apple", logo: "/logos/apple.svg" },
    { name: "Meta", logo: "/logos/meta.svg" },
    { name: "Netflix", logo: "/logos/netflix.svg" },
  ];

  return (
    <section className="py-12 sm:py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-4">
            Trusted by L&D Teams at Leading Companies
          </h2>
          <p className="text-sm sm:text-base text-gray-600 px-4 sm:px-0">
            Join professionals from organizations that are setting the standard
            for workplace learning
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 sm:gap-8 items-center">
          {companies.map((company, index) => (
            <div key={index} className="flex flex-col items-center text-center">
              <div className="mb-2 w-10 h-10 sm:w-15 sm:h-15 relative">
                <Image
                  src={company.logo}
                  alt={company.name + " Logo"}
                  fill
                  className="object-contain"
                />
              </div>
              <span className="text-xs sm:text-sm text-gray-600 font-medium">
                {company.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
