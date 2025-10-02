import FAQ from "./components/FAQ";
import Features from "./components/Features";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import HowItWorks from "./components/HowItWorks";
import { Building } from "lucide-react";

function App() {
  return (
    <div className="min-h-screen w-full overflow-x-hidden">
      <Header />
      <Hero />
      <HowItWorks />
      <Features />
      <FAQ />
      <Footer />
    </div>
  );
}

export default App;

const links = [
  {
    title: "About Us",
    subtitle: "Learn about our mission and values",
    icon: <Building className="w-4 h-4" />,
    link: "/about",
  },
  // ...and so on for other links...
];
