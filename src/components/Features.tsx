import { Shield, TrendingUp, User } from "lucide-react";
import { useEffect, useRef } from "react";

const Features = () => {
    const sectionRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const elements = entry.target.querySelectorAll(".feature-element");
                        elements.forEach((element, index) => {
                            setTimeout(() => {
                                element.classList.add("animate-fade-in-up");
                            }, index * 150);
                        });
                    }
                });
            },
            { threshold: 0.2 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <section ref={sectionRef} className="py-20 bg-gradient-to-br from-blue-50 to-indigo-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Left Content */}
                    <div className="feature-element opacity-0 transform translate-y-10">
                        <div className="relative">
                            {/* Testimonial Card */}
                            <div className="bg-white p-8 rounded-2xl shadow-xl mb-8">
                                <div className="flex items-start space-x-4">
                                    <img
                                        src="https://images.pexels.com/photos/3778876/pexels-photo-3778876.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop"
                                        alt="Sarah Johnson"
                                        className="w-16 h-16 rounded-full object-cover"
                                    />
                                    <div>
                                        <p className="text-gray-600 mb-4">
                                            "The E-Funds chat feature transformed my trading
                                            experience. Getting real-time expert advice has
                                            significantly improved my investment decisions."
                                        </p>
                                        <div>
                                            <h4 className="font-semibold text-gray-900">
                                                Sarah Johnson
                                            </h4>
                                            <p className="text-sm text-gray-500">
                                                Professional Trader
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Background decoration */}
                            <div className="absolute -top-8 -right-8 w-32 h-32 bg-blue-200 rounded-full opacity-20 -z-10"></div>
                        </div>
                    </div>

                    {/* Right Content */}
                    <div className="space-y-8">
                        <div className="feature-element opacity-0 transform translate-y-10">
                            <h2 className="text-4xl font-bold text-gray-900 mb-6">
                                Experience Revolutionary
                                <span className="block text-blue-600">
                                    Crypto Trading with E-Funds Chat Pro!
                                </span>
                            </h2>
                            <p className="text-gray-600 text-lg mb-8">
                                Our platform is designed to make you 10x and grow your trading
                                success. Try our services for three different features. E-Funds Chat
                                Pro supports you to trade with confidence.
                            </p>
                        </div>

                        {/* Feature Cards */}
                        <div className="grid sm:grid-cols-2 gap-6">
                            <div className="feature-element opacity-0 transform translate-y-10">
                                <div className="bg-blue-900 text-white p-6 rounded-xl">
                                    <TrendingUp className="w-10 h-10 mb-4" />
                                    <h3 className="font-bold text-lg mb-2">Easy Trading</h3>
                                    <p className="text-blue-200">
                                        Simplified interface for a seamless trading experience.
                                    </p>
                                </div>
                            </div>

                            <div className="feature-element opacity-0 transform translate-y-10">
                                <div className="bg-emerald-500 text-white p-6 rounded-xl">
                                    <Shield className="w-10 h-10 mb-4" />
                                    <h3 className="font-bold text-lg mb-2">Secure</h3>
                                    <p className="text-emerald-100">
                                        Bank-level security to protect your crypto investments.
                                    </p>
                                </div>
                            </div>

                            <div className="feature-element opacity-0 transform translate-y-10 sm:col-span-2">
                                <div className="bg-cyan-400 text-white p-6 rounded-xl">
                                    <User className="w-10 h-10 mb-4" />
                                    <h3 className="font-bold text-lg mb-2">
                                        Personalised Experience
                                    </h3>
                                    <p className="text-cyan-100">
                                        Get personalized recommendations and insights based on your
                                        trading goals and preferences for optimal decision making
                                        and portfolio growth.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Features;
