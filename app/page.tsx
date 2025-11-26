import Banner from "@/components/page/home/Banner";
import BlogItems from "@/components/page/home/BlogItems";
import CategoryItems from "@/components/page/home/CategoryItems";
import CategoryMenu from "@/components/page/home/CategoryMenu";
import DiscoverMaldivesItems from "@/components/page/home/DiscoverMaldivesItems";
import PropertyExpectationsItems from "@/components/page/home/PropertyExpectationsItems";
import PropertyList from "@/components/page/home/PropertyItems";
import PropertyTypeSlider from "@/components/page/home/PropertyTypeSectionItems";
import SearchBar from "@/components/page/home/SearchBar";
import TestimonialSlider from "@/components/page/home/TestimonialSlider";
import TopDestinationsItems from "@/components/page/home/TopDestinationsItems";
import MarginSection from "@/components/ui/sections/MarginSection";
import React from "react";

function page() {
  return (
    <MarginSection>
      <Banner />
      <div className="lg:mt-[-65px] mt-[-120px]">
        <SearchBar />
      </div>
      <div className="mt-32">
        <CategoryMenu />
        <div className="mt-4">
          <CategoryItems />
        </div>
        <PropertyList />
      </div>
      <div className="my-4">
        <TopDestinationsItems />
      </div>
      <div className="mt-32">
        <PropertyExpectationsItems />
      </div>
      <div className="mt-32">
        <DiscoverMaldivesItems />
      </div>
      <div className="mt-32">
        <TestimonialSlider />
      </div>
      <div className="mt-32">
        <PropertyTypeSlider />
      </div>
      <div className="mt-32">
        <BlogItems />
      </div>
    </MarginSection>
  );
}

export default page;
