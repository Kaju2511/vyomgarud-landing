import Hero from "./components/Hero";
import About from "./components/About";
import Capabilities from "./components/Capabilities";
import Highlights from "./components/Highlights";
import Contact from "./components/Contact";
import Footer from "./components/Footer";


export default function App() {
return (
<div className="bg-darkBg text-white">
<Hero />
<About />
<Capabilities />
<Highlights />
<Contact />
<Footer />
</div>
);
}