"use client";

import React from "react";

import BlogCard, { BlogType } from "@/components/ui/card/BlogCard";
import ImageOne from "@/public/p1.jpeg";
import ImageTow from "@/public/p3.jpeg";
import ImageThree from "@/public/p4.jpeg";
import ImageFour from "@/public/p5.jpeg";
import ImageFive from "@/public/p6.jpeg";
import TitleSection from "@/components/ui/sections/TitleSection";
export const blogs: BlogType[] = [
  {
    title: "Holiday Activities for Families",
    image: ImageOne,
    excerpt:
      "Located just 30 minutes from the Seychelles International Airport and 45 minutes from Victoria city center, this holiday destination is perfect for families seeking relaxation and adventure.",
    publishedDate: "October 31, 2022",
  },
  {
    title: "Romantic Getaways in Seychelles",
    image: ImageTow,
    excerpt:
      "Discover the best spots for couples to enjoy private beaches, luxury resorts, and unforgettable experiences in Seychelles.",
    publishedDate: "November 10, 2022",
  },
  {
    title: "Adventure Sports and Activities",
    image: ImageThree,
    excerpt:
      "From diving to sailing, explore a wide range of activities for thrill seekers visiting Seychelles.",
    publishedDate: "December 5, 2022",
  },
  {
    title: "Romantic Getaways in Seychelles",
    image: ImageFour,
    excerpt:
      "Discover the best spots for couples to enjoy private beaches, luxury resorts, and unforgettable experiences in Seychelles.",
    publishedDate: "November 10, 2022",
  },
  {
    title: "Adventure Sports and Activities",
    image: ImageFive,
    excerpt:
      "From diving to sailing, explore a wide range of activities for thrill seekers visiting Seychelles.",
    publishedDate: "December 5, 2022",
  },
   {
    title: "Holiday Activities for Families",
    image: ImageOne,
    excerpt:
      "Located just 30 minutes from the Seychelles International Airport and 45 minutes from Victoria city center, this holiday destination is perfect for families seeking relaxation and adventure.",
    publishedDate: "October 31, 2022",
  },
  {
    title: "Romantic Getaways in Seychelles",
    image: ImageTow,
    excerpt:
      "Discover the best spots for couples to enjoy private beaches, luxury resorts, and unforgettable experiences in Seychelles.",
    publishedDate: "November 10, 2022",
  },
  {
    title: "Adventure Sports and Activities",
    image: ImageThree,
    excerpt:
      "From diving to sailing, explore a wide range of activities for thrill seekers visiting Seychelles.",
    publishedDate: "December 5, 2022",
  },
  {
    title: "Romantic Getaways in Seychelles",
    image: ImageFour,
    excerpt:
      "Discover the best spots for couples to enjoy private beaches, luxury resorts, and unforgettable experiences in Seychelles.",
    publishedDate: "November 10, 2022",
  },
  {
    title: "Adventure Sports and Activities",
    image: ImageFive,
    excerpt:
      "From diving to sailing, explore a wide range of activities for thrill seekers visiting Seychelles.",
    publishedDate: "December 5, 2022",
  },
   {
    title: "Holiday Activities for Families",
    image: ImageOne,
    excerpt:
      "Located just 30 minutes from the Seychelles International Airport and 45 minutes from Victoria city center, this holiday destination is perfect for families seeking relaxation and adventure.",
    publishedDate: "October 31, 2022",
  },
  {
    title: "Romantic Getaways in Seychelles",
    image: ImageTow,
    excerpt:
      "Discover the best spots for couples to enjoy private beaches, luxury resorts, and unforgettable experiences in Seychelles.",
    publishedDate: "November 10, 2022",
  },
  {
    title: "Adventure Sports and Activities",
    image: ImageThree,
    excerpt:
      "From diving to sailing, explore a wide range of activities for thrill seekers visiting Seychelles.",
    publishedDate: "December 5, 2022",
  },
  {
    title: "Romantic Getaways in Seychelles",
    image: ImageFour,
    excerpt:
      "Discover the best spots for couples to enjoy private beaches, luxury resorts, and unforgettable experiences in Seychelles.",
    publishedDate: "November 10, 2022",
  },
  {
    title: "Adventure Sports and Activities",
    image: ImageFive,
    excerpt:
      "From diving to sailing, explore a wide range of activities for thrill seekers visiting Seychelles.",
    publishedDate: "December 5, 2022",
  },
   {
    title: "Holiday Activities for Families",
    image: ImageOne,
    excerpt:
      "Located just 30 minutes from the Seychelles International Airport and 45 minutes from Victoria city center, this holiday destination is perfect for families seeking relaxation and adventure.",
    publishedDate: "October 31, 2022",
  },
  {
    title: "Romantic Getaways in Seychelles",
    image: ImageTow,
    excerpt:
      "Discover the best spots for couples to enjoy private beaches, luxury resorts, and unforgettable experiences in Seychelles.",
    publishedDate: "November 10, 2022",
  },
  {
    title: "Adventure Sports and Activities",
    image: ImageThree,
    excerpt:
      "From diving to sailing, explore a wide range of activities for thrill seekers visiting Seychelles.",
    publishedDate: "December 5, 2022",
  },
  {
    title: "Romantic Getaways in Seychelles",
    image: ImageFour,
    excerpt:
      "Discover the best spots for couples to enjoy private beaches, luxury resorts, and unforgettable experiences in Seychelles.",
    publishedDate: "November 10, 2022",
  },
  {
    title: "Adventure Sports and Activities",
    image: ImageFive,
    excerpt:
      "From diving to sailing, explore a wide range of activities for thrill seekers visiting Seychelles.",
    publishedDate: "December 5, 2022",
  },
];

function BlogPageItems() {
  return (
    <>
      <div className="">
        <TitleSection
          Title="Celebrating the Splendor of Maldives"
          Description="Discover Maldives with Our Blog"
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 py-6">
        {blogs.map((blog, index) => (
          <BlogCard key={index} blog={blog} />
        ))}
      </div>
    </>
  );
}

export default BlogPageItems;
