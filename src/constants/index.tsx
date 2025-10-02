import {
    Bitcoin,
    CreditCard,
    MessageSquare,
    Smartphone,
    Building,
    Users,
    BookOpen,
    HelpCircle,
    Phone,
    HeadphonesIcon,
    LogIn,
    Navigation,
    MessageCircle,
} from "lucide-react";

export const constants = {
    products: [
        {
            title: "Digital Assets",
            subtitle: "Save, Buy/Sell & Send/Receive Digital Assets",
            icon: <Bitcoin className="w-4 h-4" />,
            link: "#digital-assets",
        },
        {
            title: "Giftcards",
            subtitle: "Redeem unused Giftcards for Cash",
            icon: <CreditCard className="w-4 h-4" />,
            link: "#giftcards",
        },
        {
            title: "Utility Bills",
            subtitle: "Airtime top up & Data",
            icon: <Smartphone className="w-4 h-4" />,
            link: "#utility-bills",
        },
        {
            title: "E-funds - Trade Chat",
            subtitle: "Secured OTC Transactions for Unlisted Assets",
            icon: <MessageSquare className="w-4 h-4" />,
            link: "#e-funds",
        },
    ],
    company: [
        {
            title: "About Us",
            subtitle: "Learn about our mission and values",
            icon: <Building className="w-4 h-4" />,
            link: "#about",
        },
        {
            title: "Careers",
            subtitle: "Join our growing team",
            icon: <Users className="w-4 h-4" />,
            link: "#careers",
        },
        {
            title: "Blog",
            subtitle: "Latest news and insights",
            icon: <BookOpen className="w-4 h-4" />,
            link: "#blog",
        },
        {
            title: "Press",
            subtitle: "Media resources and press releases",
            icon: <Building className="w-4 h-4" />,
            link: "#press",
        },
    ],
    support: [
        {
            title: "Help Center",
            subtitle: "Find answers to common questions",
            icon: <HelpCircle className="w-4 h-4" />,
            link: "#help",
        },
        {
            title: "Contact Us",
            subtitle: "Get in touch with our support team",
            icon: <Phone className="w-4 h-4" />,
            link: "#contact",
        },
        {
            title: "Live Chat",
            subtitle: "24/7 customer support",
            icon: <HeadphonesIcon className="w-4 h-4" />,
            link: "#chat",
        },
        {
            title: "FAQ",
            subtitle: "Frequently asked questions",
            icon: <HelpCircle className="w-4 h-4" />,
            link: "#faq",
        },
    ],
    steps: [
        {
            icon: LogIn,
            title: "Login to your Jeroid account",
            description:
                "Access your secure dashboard and explore our comprehensive trading platform with just one click.",
        },
        {
            icon: Navigation,
            title: "Navigate to the E-funds section",
            description:
                "Find the E-funds chat feature in your dashboard and click to start your trading journey.",
        },
        {
            icon: MessageCircle,
            title: "Connect to our experts for a one-on-one session",
            description:
                "Get personalized guidance from our certified trading experts through live chat support.",
        },
    ],
    faq: [
        {
            question: "What is E-Funds Chat Pro?",
            answer: "E-Funds Chat Pro is our revolutionary trading platform that connects you with certified experts for real-time crypto trading guidance. Get personalized advice, market insights, and trading strategies through our secure chat interface.",
        },
        {
            question: "How secure is the platform?",
            answer: "We use bank-level security with end-to-end encryption, multi-factor authentication, and cold storage for digital assets. Our platform is regulated and compliant with international financial standards to ensure your investments are protected.",
        },
        {
            question: "What cryptocurrencies can I trade?",
            answer: "Our platform supports major cryptocurrencies including Bitcoin (BTC), Ethereum (ETH), Litecoin (LTC), Ripple (XRP), and many other popular altcoins. We regularly add new cryptocurrencies based on market demand and regulatory approval.",
        },
        {
            question: "How do I get started with trading?",
            answer: "Getting started is simple: 1) Create your Jeroid account, 2) Complete identity verification, 3) Fund your account, 4) Navigate to E-Funds Chat Pro, and 5) Connect with our trading experts for personalized guidance.",
        },
        {
            question: "What are the trading fees?",
            answer: "We offer competitive trading fees starting from 0.1% per transaction. Premium users with E-Funds Chat Pro get reduced fees and additional benefits. Check our pricing page for detailed fee structure.",
        },
        {
            question: "Is customer support available 24/7?",
            answer: "Yes, our customer support team is available 24/7 through live chat, email, and phone. Our E-Funds Chat Pro subscribers get priority support with dedicated account managers.",
        },
        {
            question: "Can I use the platform on mobile devices?",
            answer: "Absolutely! Our platform is fully responsive and we also offer native mobile apps for iOS and Android. You can trade, chat with experts, and manage your portfolio on the go.",
        },
        {
            question: "What makes Jeroid different from other trading platforms?",
            answer: "Jeroid stands out with our unique E-Funds Chat Pro feature that provides direct access to certified trading experts. Combined with our user-friendly interface, advanced security, and comprehensive educational resources, we offer a complete trading ecosystem.",
        },
    ],
    footer: [
        {
            title: "Products",
            links: [
                { name: "Digital Assets", path: "#" },
                { name: "Crypto", path: "#" },
                { name: "Why Bot", path: "#" },
                { name: "E-Funds Chat Pro", path: "#" },
            ],
        },
        {
            title: "Company",
            links: [
                { name: "About Us", path: "#" },
                { name: "Careers", path: "#" },
                { name: "Blog", path: "#" },
                { name: "Press", path: "#" },
            ],
        },
        {
            title: "Legal",
            links: [
                { name: "Terms of use", path: "#" },
                { name: "Privacy Policy", path: "#" },
                { name: "Cookie Policy", path: "#" },
                { name: "Disclaimers", path: "#" },
                { name: "GDPR", path: "#" },
            ],
        },
        {
            title: "Support",
            links: [
                { name: "Contact Us", path: "#" },
                { name: "FAQ", path: "#" },
                { name: "Help Center", path: "#" },
                { name: "Live Chat", path: "#" },
            ],
        },
    ],
    address: {
        email: "support@jeroid.com",
        phone: "+1 (555) 123-4567",
        location: "New York, NY 10001",
    },
};
