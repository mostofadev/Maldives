"use client";

import React, { useState, useEffect } from "react";
import {
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
} from "@headlessui/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MdOutlineLock } from "react-icons/md";

import Logo from "./Logo";
import MenuBtn from "./MuneBtn";
import MarginSection from "../ui/sections/MarginSection";
import LoginModal from "../modals/LoginModal";
import SignupModal from "../modals/SignupModal";

interface NavigationItem {
  name: string;
  to: string;
  id: number;
}

const navigation: NavigationItem[] = [
  { name: "Home", to: "/", id: 1 },
  { name: "Rentals", to: "/properties-list-half-map", id: 2 },
  { name: "About Us", to: "/about", id: 3 },
  { name: "Blog", to: "/blog", id: 4 },
  { name: "Contact Us", to: "/contact", id: 5 },
];

const Menu: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const [loginOpen, setLoginOpen] = useState(false);
  const [signupOpen, setSignupOpen] = useState(false);
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 70);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <Disclosure
        as="nav"
        className={`w-full z-50 border-b border-gray-300 transition-all duration-500 ${
          isScrolled
            ? "fixed top-0 bg-white/80 backdrop-blur-md shadow-lg dark:bg-gray-900/80"
            : "relative bg-white dark:bg-gray-900"
        }`}
      >
        {({ open }) => (
          <MarginSection>
            {/* Desktop Header */}
            <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8 hidden lg:flex justify-between items-center h-20">
              {/* Left: Logo */}
              <Logo />

              {/* Center: Navigation */}
              <div className="flex space-x-4">
                {navigation.map((item) => {
                  const isActive = pathname === item.to;
                  return (
                    <Link
                      key={item.id}
                      href={item.to}
                      className={`px-4 py-2 font-bold rounded transition-colors ${
                        isActive
                          ? "text-[var(--primary-color)] "
                          : "text-[var(--text-one)] hover:text-[var(--primary-color)]"
                      }`}
                    >
                      {item.name}
                    </Link>
                  );
                })}
              </div>

              {/* Right: Login / Signup */}
              <div className="flex gap-3">
                <MenuBtn
                  Icons={<MdOutlineLock />}
                  Text="Login"
                  onClick={() => setLoginOpen(true)}
                />
                <MenuBtn
                  Icons={<MdOutlineLock />}
                  Text="Signup"
                  onClick={() => setSignupOpen(true)}
                />
              </div>
            </div>

            {/* Mobile Header */}
            <div className="flex justify-between items-center h-20 lg:hidden px-4">
              <Logo />
              <Disclosure.Button
                id="mobile-menu-button"
                className="p-3 rounded-md focus:outline-none"
              >
                <span className="text-2xl font-bold">{open ? "✕" : "☰"}</span>
              </Disclosure.Button>
            </div>

            {/* Mobile Panel */}
            <DisclosurePanel className="lg:hidden">
              <div className="flex flex-col space-y-2 px-4 pt-2 pb-4">
                {navigation.map((item) => {
                  const isActive = pathname === item.to;
                  return (
                    <Link
                      key={item.id}
                      href={item.to}
                      className={`px-4 py-2 rounded font-medium transition-colors ${
                        isActive
                          ? "text-[var(--primary-color)]"
                          : "text-[var(--text-one)] hover:text-[var(--primary-color)]"
                      }`}
                    >
                      {item.name}
                    </Link>
                  );
                })}

                {/* Login / Signup buttons */}
                <div className="flex flex-col gap-2 mt-2">
                  <MenuBtn Icons={<MdOutlineLock />} Text="Login" To="/login" />
                  <MenuBtn
                    Icons={<MdOutlineLock />}
                    Text="Signup"
                    To="/signup"
                  />
                </div>
              </div>
            </DisclosurePanel>
          </MarginSection>
        )}
      </Disclosure>

      {/* Modals */}
      <LoginModal isOpen={loginOpen} onClose={() => setLoginOpen(false)} />
      <SignupModal isOpen={signupOpen} onClose={() => setSignupOpen(false)} />
    </>
  );
};

export default Menu;
