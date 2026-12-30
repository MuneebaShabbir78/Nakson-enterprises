import React from "react";
import RestaurantHero from "../Components/RestaurantHero";
import RestaurantAbout from "../Components/RestaurantAbout";
import RestaurantOffer from "../Components/RestaurantOffer";
import RestaurantExpertise from "../Components/RestaurantExpertise";
import Testimonial from "../Components/Testimonial";
import FinalCta from "../Components/FinalCta";
import RestaurantGallery from "../Components/RestaurantGallery";
const Restaurant = () => {
  return (
    <>
      <RestaurantHero />
      <RestaurantAbout />
      <RestaurantOffer />
      <RestaurantExpertise />
      <RestaurantGallery />
      <Testimonial />
      <FinalCta />
    </>
  );
};

export default Restaurant;
