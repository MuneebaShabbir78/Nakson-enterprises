import React from "react";
import Hero from "../Components/Hero";
import ClientsMarquee from "../Components/ClientsMarquee";
import AboutNakson from "../Components/AboutNakson";
import Divisions from "../Components/Divisions";
import Expertise from "../Components/Expertise";
import WhyChoose from "../Components/WhyChoose";
import Testimonial from "../Components/Testimonial";
import FinalCta from "../Components/FinalCta";
import FAQ from "../Components/FAQ";
import OurWorkingProcess from "../Components/OurWorkingProcess";
const Home = () => {
  return (
    <div>
      <Hero />
      <ClientsMarquee />
      <AboutNakson />
      <Divisions />
      <Expertise />
      <OurWorkingProcess />
      <WhyChoose />
      <Testimonial />
      <FAQ />
      <FinalCta />
      {/* <Contact /> */}
    </div>
  );
};

export default Home;
