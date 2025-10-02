import { useEffect, useRef } from "react";
import { constants } from "../constants";

const HowItWorks = () => {
    const sectionRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const cards = entry.target.querySelectorAll(".step-card");
                        cards.forEach((card, index) => {
                            setTimeout(() => {
                                card.classList.add("animate-fade-in-up");
                            }, index * 200);
                        });
                    }
                });
            },
            { threshold: 0.4 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <section ref={sectionRef} className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-gray-900 mb-4 animate-fade-in-up">
                        How it works
                    </h2>
                    <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
                </div>

                <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
                    {constants.steps.map((step, index) => {
                        const IconComponent = step.icon;

                        return (
                            <div
                                key={index}
                                className="step-card opacity-0 transform translate-y-10 text-center group"
                            >
                                <div className="relative mb-8">
                                    <div className="w-24 h-24 bg-blue-600 rounded-full mx-auto flex items-center justify-center mb-6 group-hover:bg-blue-700 transition-colors duration-300 shadow-lg">
                                        <IconComponent className="w-12 h-12 text-white" />
                                    </div>
                                    {index < constants.steps.length - 1 && (
                                        <div className="hidden md:block absolute top-1/2 left-full transform -translate-y-1/2 translate-x-8 z-10">
                                            {/* Modern Arrow */}
                                            <svg
                                                width="60"
                                                height="20"
                                                viewBox="0 0 60 20"
                                                className="text-blue-500 drop-shadow-sm"
                                            >
                                                <defs>
                                                    <linearGradient
                                                        id={`arrow-gradient-${index}`}
                                                        x1="0%"
                                                        y1="0%"
                                                        x2="100%"
                                                        y2="0%"
                                                    >
                                                        <stop
                                                            offset="0%"
                                                            stopColor="rgb(59 130 246)"
                                                        />
                                                        <stop
                                                            offset="100%"
                                                            stopColor="rgb(37 99 235)"
                                                        />
                                                    </linearGradient>
                                                </defs>
                                                <path
                                                    d="M5 10 L45 10 M40 5 L50 10 L40 15"
                                                    stroke={`url(#arrow-gradient-${index})`}
                                                    strokeWidth="2.5"
                                                    fill="none"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    className="animate-pulse"
                                                />
                                            </svg>
                                        </div>
                                    )}
                                </div>

                                <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors duration-300">
                                    {step.title}
                                </h3>
                                <p className="text-gray-600 leading-relaxed max-w-sm mx-auto">
                                    {step.description}
                                </p>
                            </div>
                        );
                    })}
                </div>

                <div className="text-center mt-12">
                    <button className="px-8 py-4 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                        Get Started
                    </button>
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
