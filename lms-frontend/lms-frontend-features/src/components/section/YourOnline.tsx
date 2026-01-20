'use client';

import React, { useEffect, useRef, useState } from "react";

const StepsSection: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const steps = [
    {
      number: "01",
      title: "Choose Your Course",
      description: "Egestas faucibus nisl et ultricies. Tempus lectus condimentum tristique.",
      hasLineRight: true,
      hasLineLeft: false,
    },
    {
      number: "02",
      title: "Sign Up and Pay",
      description: "Egestas faucibus nisl et ultricies. Tempus lectus condimentum tristique.",
      hasLineRight: true,
      hasLineLeft: true,
    },
    {
      number: "03",
      title: "Learn and Engage",
      description: "Egestas faucibus nisl et ultricies. Tempus lectus condimentum tristique.",
      hasLineRight: false,
      hasLineLeft: true,
    },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      {
        threshold: 0.2,
        rootMargin: '0px 0px -100px 0px',
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section ref={sectionRef} className="bg-white py-16 px-6 md:px-8 lg:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Header Section - Left Aligned */}
        <div className={`mb-12 md:mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Your Online Learning Journey Made Easy
          </h2>
          <p className="text-gray-500 text-sm md:text-base max-w-2xl">
            Egestas faucibus nisl et ultricies. Tempus lectus condimentum tristique mauris id vitae.
            Id pulvinar a eget vitae pellentesque ridiculus platea. Vulputate cursus.
          </p>
        </div>

        {/* Steps Section */}
        <div className="relative flex flex-col md:flex-row items-start justify-between gap-8 md:gap-4 lg:gap-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className={`relative flex-1 flex flex-col ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
              style={{
                animationDelay: `${index * 0.2}s`,
              }}
            >
              {/* Step Circle and Dotted Lines */}
              <div className="flex items-center mb-6">
                {/* Left dotted line */}
                {step.hasLineLeft && (
                  <div
                    className={`flex-1 h-0 border-t-2 border-dashed border-gray-400 mr-2 ${isVisible ? 'animate-draw-line' : 'scale-x-0'} origin-right`}
                    style={{
                      animationDelay: `${index * 0.2 + 0.3}s`,
                    }}
                  ></div>
                )}
                
                {/* Step Circle */}
                <div
                  className={`flex items-center justify-center w-16 h-16 md:w-20 md:h-20 bg-green-800 text-white text-xl md:text-2xl font-bold rounded-full flex-shrink-0 transition-all duration-500 hover:scale-110 hover:shadow-lg ${isVisible ? 'animate-bounce-in' : 'opacity-0'}`}
                  style={{
                    animationDelay: `${index * 0.2 + 0.1}s`,
                  }}
                >
                  {step.number}
                </div>
                
                {/* Right dotted line */}
                {step.hasLineRight && (
                  <div
                    className={`flex-1 h-0 border-t-2 border-dashed border-gray-400 ml-2 ${isVisible ? 'animate-draw-line' : 'scale-x-0'} origin-left`}
                    style={{
                      animationDelay: `${index * 0.2 + 0.3}s`,
                    }}
                  ></div>
                )}
              </div>

              {/* Step Content */}
              <div
                className={`flex flex-col ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
                style={{
                  animationDelay: `${index * 0.2 + 0.4}s`,
                }}
              >
                <h3 className="font-bold text-lg md:text-xl text-gray-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-gray-500 text-sm md:text-base leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StepsSection;
