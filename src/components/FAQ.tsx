import { useEffect, useRef, useState } from "react";
import { constants } from "../constants";
import { Minus, Plus } from "lucide-react";

const FAQ = () => {
    const [openItems, setOpenItems] = useState<number[]>([]);
    const sectionRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const items = entry.target.querySelectorAll(".faq-item");
                        items.forEach((item, index) => {
                            setTimeout(() => {
                                item.classList.add("animate-fade-in-up");
                            }, index * 100);
                        });
                    }
                });
            },
            { threshold: 0.25 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, []);

    const toggleItem = (index: number) => {
        setOpenItems((prev) =>
            prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
        );
    };

    return (
        <section ref={sectionRef} className="py-20 bg-white">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-gray-900 mb-4 animate-fade-in-up">
                        Frequently Asked Questions
                    </h2>
                    <p className="text-xl text-gray-600 animate-fade-in-up">
                        Get answers to common questions about our platform and services
                    </p>
                    <div className="w-24 h-1 bg-blue-600 mx-auto mt-6"></div>
                </div>

                <div className="space-y-4">
                    {constants.faq.map((item, index) => {
                        const isOpen = openItems.includes(index);

                        return (
                            <div
                                key={index}
                                className="faq-item opacity-0 cursor-pointer transform translate-y-10 bg-gray-50 rounded-lg overflow-hidden hover:shadow-md transition-all duration-200"
                            >
                                <button
                                    onClick={() => toggleItem(index)}
                                    className="w-full px-6 py-5 text-left flex justify-between items-center hover:bg-gray-100 transition-colors duration-200"
                                >
                                    <h3 className="text-lg font-semibold text-gray-900 pr-4">
                                        {item.question}
                                    </h3>
                                    <div className="flex-shrink-0">
                                        {isOpen ? (
                                            <Minus className="w-5 h-5 text-blue-600" />
                                        ) : (
                                            <Plus className="w-5 h-5 text-gray-400" />
                                        )}
                                    </div>
                                </button>

                                <div
                                    className={`overflow-hidden transition-all duration-300 ${
                                        isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                                    }`}
                                >
                                    <div className="px-6 py-5">
                                        <p className="text-gray-600 leading-relaxed">
                                            {item.answer}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                <div className="text-center mt-12">
                    <p className="text-gray-600 mb-6">Still have questions? We're here to help!</p>
                    <button className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                        Contact Support
                    </button>
                </div>
            </div>
        </section>
    );
};

export default FAQ;
