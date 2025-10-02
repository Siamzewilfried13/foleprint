import { Mail, MapPin, Phone } from "lucide-react";
import { constants } from "../constants";

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-8">
                    {/* Company Info */}
                    <div className="lg:col-span-2">
                        <h2 className="text-2xl font-bold mb-4">Folepoint</h2>
                        <p className="text-gray-400 mb-6 leading-relaxed">
                            Experience revolutionary crypto trading with our advanced E-Funds Chat
                            Pro platform. Get expert guidance and secure trading solutions.
                        </p>
                        <div className="space-y-2">
                            <div className="flex items-center space-x-3">
                                <Mail className="w-5 h-5 text-blue-400" />
                                <span className="text-sm text-gray-400">
                                    {constants.address.email}
                                </span>
                            </div>
                            <div className="flex items-center space-x-3">
                                <Phone className="w-5 h-5 text-blue-400" />
                                <span className="text-sm text-gray-400">
                                    {constants.address.phone}
                                </span>
                            </div>
                            <div className="flex items-center space-x-3">
                                <MapPin className="w-5 h-5 text-blue-400" />
                                <span className="text-sm text-gray-400">
                                    {constants.address.location}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Footer Links */}
                    {constants.footer.map((section) => (
                        <div key={section.title}>
                            <h3 className="font-semibold mb-4 text-white">{section.title}</h3>
                            <ul className="space-y-2">
                                {section.links.map((link) => (
                                    <li key={link.name}>
                                        <a
                                            href={link.path}
                                            className="text-gray-400 hover:text-white transition-colors duration-200 text-sm"
                                        >
                                            {link.name}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="border-t border-gray-800 mt-12 pt-8">
                    <div className="flex flex-col md:flex-row justify-between items-center">
                        <div className="text-gray-400 text-sm mb-4 md:mb-0">
                            © Jeroid {new Date().getFullYear()}. All rights reserved.
                        </div>
                        <div className="text-gray-400 text-sm">
                            Certified Trading Platform
                            <br />
                            <span className="text-xs">
                                Licensed and Regulated by Financial Authorities
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
