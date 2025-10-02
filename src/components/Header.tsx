import { ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import DropdownMenu from "./DropdownMenu";
import { constants } from "../constants";

const Header = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [mobileDropdowns, setMobileDropdowns] = useState<{ [key: string]: boolean }>({
        products: false,
        company: false,
        support: false,
    });

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const toggleMobileDropdown = (key: string) => {
        setMobileDropdowns((prev) => ({
            ...prev,
            [key]: !prev[key],
        }));
    };

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
                isScrolled ? "bg-white/95 backdrop-blur-sm shadow-lg" : "bg-transparent"
            }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <div className="flex-shrink-0">
                        <h1
                            className={`text-2xl font-bold transition-colors duration-300 ${
                                isScrolled ? "text-blue-900" : "text-white"
                            }`}
                        >
                            FOLEPOINT
                        </h1>
                    </div>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center space-x-8">
                        <DropdownMenu
                            title="Products"
                            items={constants.products}
                            isScrolled={isScrolled}
                        />
                        <DropdownMenu
                            title="Company"
                            items={constants.company}
                            isScrolled={isScrolled}
                        />
                        <DropdownMenu
                            title="Support"
                            items={constants.support}
                            isScrolled={isScrolled}
                        />
                        <a
                            href="#calculator"
                            className={`text-sm font-medium hover:text-blue-400 transition-colors duration-200 ${
                                isScrolled ? "text-gray-700 hover:text-blue-600" : "text-white"
                            }`}
                        >
                            Calculator
                        </a>
                    </nav>

                    {/* Action Buttons */}
                    <div className="hidden md:flex items-center space-x-4">
                        <button
                            className={`px-4 py-2 text-sm font-medium rounded-md transition-all duration-200 ${
                                isScrolled
                                    ? "text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                                    : "text-white hover:text-blue-200"
                            }`}
                        >
                            Log In
                        </button>
                        <button className="px-6 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 transition-colors duration-200 shadow-lg hover:shadow-xl">
                            Get Started
                        </button>
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden">
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className={`p-2 rounded-md transition-colors duration-200 ${
                                isScrolled
                                    ? "text-gray-700 hover:bg-gray-100"
                                    : "text-white hover:bg-white/10"
                            }`}
                        >
                            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile menu */}
            {isMobileMenuOpen && (
                <div className="md:hidden bg-white border-t shadow-lg animate-fade-in-up">
                    <div className="px-4 pt-2 pb-3 space-y-1">
                        {/* Products Dropdown */}
                        <div className="space-y-1">
                            <button
                                onClick={() => toggleMobileDropdown("products")}
                                className="w-full flex items-center justify-between px-3 py-2 text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-all duration-200"
                            >
                                <span>Products</span>
                                <ChevronDown
                                    className={`w-4 h-4 transition-transform duration-200 ${
                                        mobileDropdowns.products ? "rotate-180" : ""
                                    }`}
                                />
                            </button>
                            <div
                                className={`overflow-hidden transition-all duration-300 ${
                                    mobileDropdowns.products
                                        ? "max-h-96 opacity-100"
                                        : "max-h-0 opacity-0"
                                }`}
                            >
                                <div className="pl-6 space-y-1">
                                    {constants.products.map((item, index) => (
                                        <a
                                            key={index}
                                            href={item.link}
                                            className="flex items-start space-x-3 px-3 py-2 text-sm text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors duration-200"
                                        >
                                            <div className="flex-shrink-0 mt-0.5">
                                                {item.icon && (
                                                    <div className="w-6 h-6 bg-blue-100 rounded-md flex items-center justify-center text-blue-600">
                                                        {item.icon}
                                                    </div>
                                                )}
                                            </div>
                                            <div>
                                                <div className="font-medium">{item.title}</div>
                                                {item.subtitle && (
                                                    <div className="text-xs text-gray-500 mt-0.5">
                                                        {item.subtitle}
                                                    </div>
                                                )}
                                            </div>
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Company Dropdown */}
                        <div className="space-y-1">
                            <button
                                onClick={() => toggleMobileDropdown("company")}
                                className="w-full flex items-center justify-between px-3 py-2 text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-all duration-200"
                            >
                                <span>Company</span>
                                <ChevronDown
                                    className={`w-4 h-4 transition-transform duration-200 ${
                                        mobileDropdowns.company ? "rotate-180" : ""
                                    }`}
                                />
                            </button>
                            <div
                                className={`overflow-hidden transition-all duration-300 ${
                                    mobileDropdowns.company
                                        ? "max-h-96 opacity-100"
                                        : "max-h-0 opacity-0"
                                }`}
                            >
                                <div className="pl-6 space-y-1">
                                    {constants.company.map((item, index) => (
                                        <a
                                            key={index}
                                            href={item.link}
                                            className="flex items-start space-x-3 px-3 py-2 text-sm text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors duration-200"
                                        >
                                            <div className="flex-shrink-0 mt-0.5">
                                                {item.icon && (
                                                    <div className="w-6 h-6 bg-blue-100 rounded-md flex items-center justify-center text-blue-600">
                                                        {item.icon}
                                                    </div>
                                                )}
                                            </div>
                                            <div>
                                                <div className="font-medium">{item.title}</div>
                                                {item.subtitle && (
                                                    <div className="text-xs text-gray-500 mt-0.5">
                                                        {item.subtitle}
                                                    </div>
                                                )}
                                            </div>
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Support Dropdown */}
                        <div className="space-y-1">
                            <button
                                onClick={() => toggleMobileDropdown("support")}
                                className="w-full flex items-center justify-between px-3 py-2 text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-all duration-200"
                            >
                                <span>Support</span>
                                <ChevronDown
                                    className={`w-4 h-4 transition-transform duration-200 ${
                                        mobileDropdowns.support ? "rotate-180" : ""
                                    }`}
                                />
                            </button>
                            <div
                                className={`overflow-hidden transition-all duration-300 ${
                                    mobileDropdowns.support
                                        ? "max-h-96 opacity-100"
                                        : "max-h-0 opacity-0"
                                }`}
                            >
                                <div className="pl-6 space-y-1">
                                    {constants.support.map((item, index) => (
                                        <a
                                            key={index}
                                            href={item.link}
                                            className="flex items-start space-x-3 px-3 py-2 text-sm text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors duration-200"
                                        >
                                            <div className="flex-shrink-0 mt-0.5">
                                                {item.icon && (
                                                    <div className="w-6 h-6 bg-blue-100 rounded-md flex items-center justify-center text-blue-600">
                                                        {item.icon}
                                                    </div>
                                                )}
                                            </div>
                                            <div>
                                                <div className="font-medium">{item.title}</div>
                                                {item.subtitle && (
                                                    <div className="text-xs text-gray-500 mt-0.5">
                                                        {item.subtitle}
                                                    </div>
                                                )}
                                            </div>
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Calculator Link */}
                        <a
                            href="#calculator"
                            className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors duration-200"
                        >
                            Calculator
                        </a>

                        <div className="flex flex-col space-y-2 pt-4 border-t">
                            <button className="w-full px-3 py-2 text-left text-blue-600 hover:bg-blue-50 rounded-md transition-colors duration-200">
                                Log In
                            </button>
                            <button className="w-full px-3 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors duration-200">
                                Get Started
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </header>
    );
};

export default Header;
