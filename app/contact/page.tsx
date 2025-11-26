"use client";

import Button from "@/components/ui/button/Button";
import TextInput from "@/components/ui/input/TextInput";
import TextareaInput from "@/components/ui/input/TextareaInput";
import MarginSection from "@/components/ui/sections/MarginSection";
import React, { useState } from "react";
import {
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaInstagram,
} from "react-icons/fa";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    website: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log(form);
  };

  return (
    <MarginSection>
      <div className="py-20 ">
        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-10 py-12 rounded-2xl">
          {/* Contact Info */}
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Contact Us
            </h2>
            <p className="text-gray-600 mb-8">
              Have questions or looking for Maldives rentals? Reach out anytime
              — we&apos;re here to help!
            </p>

            <ul className="space-y-4 text-gray-700">
              <li className="flex items-center gap-3">
                <FaMapMarkerAlt /> Maldives Rentals Offices
              </li>
              <li className="flex items-center gap-3">
                <FaPhone /> (305) 555-4555
              </li>
              <li className="flex items-center gap-3">
                <FaEnvelope /> youremail@gmail.com
              </li>
              <li className="flex items-center gap-3">
                <FaInstagram /> @maldivesrentals
              </li>
            </ul>
          </div>

          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <TextInput
              type="text"
              name="name"
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
              className="rounded-lg focus:ring-2 focus:ring-teal-500 outline-none"
              required
            />

            <TextInput
              type="email"
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              className="rounded-lg focus:ring-2 focus:ring-teal-500 outline-none"
              required
            />

            <TextInput
              type="text"
              name="website"
              placeholder="Website (optional)"
              value={form.website}
              onChange={handleChange}
              className="rounded-lg focus:ring-2 focus:ring-teal-500 outline-none"
            />

            {/* Replace last input with TextareaInput */}
            <TextareaInput
              name="message"
              placeholder="Your message"
              value={form.message}
              onChange={handleChange}
              rows={5}
              className="rounded-lg focus:ring-2 focus:ring-teal-500 outline-none"
              required
            />

            <Button className="w-full">Send Message</Button>
          </form>
        </div>
      </div>
    </MarginSection>
  );
}
