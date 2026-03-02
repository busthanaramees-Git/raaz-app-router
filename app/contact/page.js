"use client";

import { useState } from "react";
import PageWrapper from "@/components/PageWrapper";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent successfully!");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <PageWrapper>
      <section className="max-w-3xl mx-auto py-20 px-4">

        <h1 className="text-4xl font-extrabold text-center mb-4">
          Contact <span className="text-red-600">Us</span>
        </h1>

        <p className="text-gray-500 text-center mb-10">
          Have questions or feedback? We'd love to hear from you.
        </p>

        <form
          onSubmit={handleSubmit}
          className="
            bg-white
            border
            border-gray-200
            rounded-2xl
            shadow-sm
            hover:shadow-lg
            transition
            duration-300
            p-8
            space-y-6
          "
        >
          {/* Name */}
          <div>
            <label className="block mb-2 font-medium text-gray-700">
              Full Name
            </label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              placeholder="Enter your name"
              className="
                w-full
                border
                border-gray-300
                rounded-xl
                px-4
                py-3
                focus:outline-none
                focus:ring-2
                focus:ring-red-500
                focus:border-red-500
                transition
              "
            />
          </div>

          {/* Email */}
          <div>
            <label className="block mb-2 font-medium text-gray-700">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              placeholder="Enter your email"
              className="
                w-full
                border
                border-gray-300
                rounded-xl
                px-4
                py-3
                focus:outline-none
                focus:ring-2
                focus:ring-red-500
                focus:border-red-500
                transition
              "
            />
          </div>

          {/* Message */}
          <div>
            <label className="block mb-2 font-medium text-gray-700">
              Message
            </label>
            <textarea
              name="message"
              rows={4}
              value={form.message}
              onChange={handleChange}
              required
              placeholder="Write your message..."
              className="
                w-full
                border
                border-gray-300
                rounded-xl
                px-4
                py-3
                resize-none
                focus:outline-none
                focus:ring-2
                focus:ring-red-500
                focus:border-red-500
                transition
              "
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            className="
              w-full
              bg-red-600
              text-white
              py-3
              rounded-xl
              font-semibold
              hover:bg-gray-800
              active:scale-95
              transition
              duration-200
            "
          >
            Send Message
          </button>
        </form>
      </section>
    </PageWrapper>
  );
}