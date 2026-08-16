import Hero from "../components/Hero";
import WhyUs from "../components/WhyUs";
import Categories from "../components/Categories";
import FeaturedProducts from "../components/FeaturedProducts";
import Infrastructure from "../components/Infrastructure";
import Healthcare from "../components/Healthcare";
import About from "../components/About";
import CTA from "../components/CTA";
import Contact from "../components/Contact";

function Home() {
  return (
    <>
      <Hero />
      <WhyUs />
      <Categories />
      <FeaturedProducts />
      <Infrastructure />
      <Healthcare />
      <About />
      <CTA />
      <Contact />
    </>
  );
}

export default Home;