import { useRef } from "react";
import AppImage from "../assets/icons/app.svg";

const Hero = () => {
    const phoneRef = useRef<HTMLDivElement>(null);

    return (
        <section className="relative md:min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-600 overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-900/50 to-transparent"></div>

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
                <div className="grid lg:grid-cols-2 gap-12 items-center md:min-h-[calc(100vh-6rem)]">
                    {/* Left Content */}
                    <div className="text-center lg:text-left animate-fade-in-up">
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
                            Introducing FOLEPOINT New
                            <span className="block text-blue-300">E-Funds Chat Feature</span>
                        </h1>
                        <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto lg:mx-0">
                            The ultimate way to trade verified content with E-Funds Chat, you can
                            buy or sell content that expert based on traditional approaches.
                        </p>
                        <button className="inline-flex items-center px-8 py-4 bg-white text-blue-900 font-semibold rounded-lg hover:bg-blue-50 transition-all duration-200 shadow-xl hover:shadow-2xl transform hover:-translate-y-1">
                            Download App
                        </button>
                    </div>

                    {/* Right Content - Phone Mockup */}
                    <div className="hidden md:flex justify-center lg:justify-end " ref={phoneRef}>
                        <div className="relative animate-fade-in-up transform translate-y-10">
                            {/* Phone Frame */}
                            <div className="relative w-80 h-[600px]">
                                <img
                                    src={AppImage}
                                    alt="App"
                                    className="w-full h-full object-cover bg-transparent"
                                />
                            </div>

                            {/* Floating Elements */}
                            <div className="absolute -top-4 -left-8 bg-white/90 backdrop-blur-sm p-3 rounded-lg shadow-lg animate-float">
                                <div className="flex items-center space-x-2">
                                    <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                                        <span className="text-white text-xs">✓</span>
                                    </div>
                                    <span className="text-sm font-medium text-gray-800">
                                        Instant Response
                                    </span>
                                </div>
                            </div>

                            <div className="absolute bottom-0 -right-8 bg-white/90 backdrop-blur-sm p-3 rounded-lg shadow-lg animate-float-delay">
                                <div className="flex items-center space-x-2">
                                    <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                                        <span className="text-white text-xs">$</span>
                                    </div>
                                    <span className="text-sm font-medium text-gray-800">
                                        Expert Trading Tips
                                    </span>
                                </div>
                            </div>

                            <div className="absolute top-1/2 -translate-y-1/2 -right-16 bg-white/90 backdrop-blur-sm p-3 rounded-lg shadow-lg animate-float">
                                <div className="flex items-center space-x-2">
                                    <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center">
                                        <span className="text-white text-xs">★</span>
                                    </div>
                                    <span className="text-sm font-medium text-gray-800">
                                        Premium Features
                                    </span>
                                </div>
                            </div>

                            <div className="absolute top-2/3 -translate-y-1/2 -left-16 bg-white/90 backdrop-blur-sm p-3 rounded-lg shadow-lg animate-float-delay">
                                <div className="flex items-center space-x-2">
                                    <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
                                        <span className="text-white text-xs">⚡</span>
                                    </div>
                                    <span className="text-sm font-medium text-gray-800">
                                        Fast Trading
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
