"use client";
import React from "react";
import TextInput from "../ui/input/TextInput";
import Button from "../ui/button/Button";

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function LoginModal({ isOpen, onClose }: LoginModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
      <div className="bg-white rounded-xl p-8 w-full max-w-md relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-800"
        >
          X
        </button>

        <h2 className="text-2xl font-bold mb-6">Login</h2>

        <form className="space-y-4">
          <TextInput
            type="email"
            placeholder="Email"
            className=" outline-none focus:ring-2 focus:ring-teal-500"
          />
          <TextInput
            type="password"
            placeholder="Password"
            className="  outline-none focus:ring-2 focus:ring-teal-500"
          />
          <Button className="w-full">Login</Button>
        </form>
      </div>
    </div>
  );
}
