import Hero from "../components/Hero";
import WhyChooseUs from "../components/WhyChooseUs";
import Testimonials from "../components/Testimonials";

import "../assets/styles/home.css";

function Home() {
  return (
    <main>
      <Hero />
      <WhyChooseUs />
      <Testimonials />
    </main>
  );
}

export default Home;