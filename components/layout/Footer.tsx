"use client";

import Image from "next/image";
import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";
import ImageOne from '../../public/f1.jpeg'
import ImageTwo from '../../public/f2.jpeg'
export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-200 py-16 px-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* About Section */}
        <div>
          <h2 className="text-xl font-bold mb-4">About</h2>
          <p className="text-gray-400 text-sm">
            WP RENTALS is committed to delivering a high level of expertise,
            customer service, and attention to detail to the market of
            accommodation booking.
            <br />
            We built the most featured WordPress theme for such a project. Test
            and convince yourself. You can modify text widgets from admin
            appearance widgets area.
            <br />
            Simply the best rental solution for your home.
          </p>
        </div>

        {/* Contact Section */}
        <div>
          <h2 className="text-xl font-bold mb-4">Contact</h2>
          <p className="text-gray-400 text-sm mb-2">
            5842 Gilberto Row*, 19020, Addu Atoll, Hithadhoo
          </p>
          <p className="text-gray-400 text-sm mb-2">(305) 555-4446</p>
          <p className="text-gray-400 text-sm mb-2">(305) 555-4446</p>
          <p className="text-gray-400 text-sm mb-2">email@yourdomain.com</p>
          <p className="text-gray-400 text-sm">@maldivesrentals</p>
        </div>

        {/* Featured Listings */}
        <div>
          <h2 className="text-xl font-bold mb-4">Featured Listings</h2>

          <div className="flex items-center mb-4">
            <div className="w-16 h-16 relative mr-3">
              <Image
                src={ImageOne}
                alt="Paradisos Sea View"
                fill
                className="rounded-lg object-cover"
              />
            </div>
            <div>
              <h3 className="text-sm font-semibold">Paradisos Sea View</h3>
              <p className="text-gray-400 text-xs">Vilimalé, Malé</p>
              <p className="text-teal-500 font-semibold text-sm">€ 23 /night</p>
            </div>
          </div>

          <div className="flex items-center mb-4">
            <div className="w-16 h-16 relative mr-3">
              <Image
                src={ImageTwo}
                alt="Modern Boutique House"
                fill
                className="rounded-lg object-cover"
              />
            </div>
            <div>
              <h3 className="text-sm font-semibold">Modern Boutique House</h3>
              <p className="text-gray-400 text-xs">Thilafushi, Malé</p>
              <p className="text-teal-500 font-semibold text-sm">
                € 159 /night
              </p>
            </div>
          </div>
        </div>

        {/* Currency & Social */}
        <div>
          <h2 className="text-xl font-bold mb-4">Change Your Currency</h2>
          <select className="w-full p-2 rounded-lg bg-gray-800 text-gray-200">
            <option value="EUR">€ Euro</option>
            <option value="USD">$ USD</option>
            <option value="GBP">£ GBP</option>
          </select>

          <h2 className="text-xl font-bold mt-6 mb-4">Social Links</h2>
          <div className="flex space-x-4">
            <a
              href="#"
              className="text-gray-400 hover:text-teal-500 transition text-2xl"
              aria-label="Facebook"
            >
              <FaFacebookF />
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-teal-500 transition text-2xl"
              aria-label="Instagram"
            >
              <FaInstagram />
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-teal-500 transition text-2xl"
              aria-label="Twitter"
            >
              <FaTwitter />
            </a>
          </div>
        </div>
      </div>

      <div className="mt-12 border-t border-gray-700 pt-6 text-center text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} Maldives Rentals. All rights reserved.
      </div>
    </footer>
  );
}
