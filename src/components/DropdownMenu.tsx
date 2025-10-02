import { ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export interface DropdownItem {
    title: string;
    subtitle?: string;
    image?: string;
    link: string;
    icon?: React.ReactNode;
}

interface DropdownMenuProps {
    title: string;
    items: DropdownItem[];
    isScrolled: boolean;
}

const DropdownMenu = ({ title, items, isScrolled }: DropdownMenuProps) => {
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const timeoutRef = useRef<number | null>(null);

    const handleMouseEnter = () => {
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
        }

        setIsOpen(true);
    };

    const handleMouseLeave = () => {
        timeoutRef.current = setTimeout(() => {
            setIsOpen(false);
        }, 150);
    };

    useEffect(() => {
        return () => {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }
        };
    }, []);

    return (
        <div className={"relative"} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
            <button
                className={`flex items-center space-x-1 text-sm cursor-pointer font-medium hover:text-blue-400 transition-colors duration-200 ${
                    isScrolled ? "text-gray-700 hover:text-blue-600" : "text-white"
                }`}
            >
                <span>{title}</span>
                <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                    }`}
                />
            </button>

            {/* Dropdown Menu */}
            <div
                className={`absolute top-full left-0 mt-2 w-80 bg-white rounded-lg shadow-xl border border-gray-100 py-4 z-50 transition-all duration-200 ${
                    isOpen
                        ? "opacity-100 visible translate-y-0"
                        : "opacity-0 invisible -translate-y-2"
                }`}
            >
                {items.map((item, index) => (
                    <a
                        key={index}
                        href={item.link}
                        className="flex items-start space-x-4 px-6 py-3 hover:bg-gray-50 transition-colors duration-200 group"
                    >
                        {/* Icon or Image */}
                        <div className="flex-shrink-0 mt-1">
                            {item.image ? (
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="w-8 h-8 rounded-lg object-cover"
                                />
                            ) : item.icon ? (
                                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600">
                                    {item.icon}
                                </div>
                            ) : (
                                <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
                                    <div className="w-4 h-4 bg-gray-400 rounded"></div>
                                </div>
                            )}
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                            <h4 className="text-sm font-semibold text-gray-900 group-hover:text-blue-600 transition-colors duration-200">
                                {item.title}
                            </h4>
                            {item.subtitle && (
                                <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                                    {item.subtitle}
                                </p>
                            )}
                        </div>
                    </a>
                ))}
            </div>
        </div>
    );
};

export default DropdownMenu;
