import React, { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(form);
    alert("Thank you! We received your message.");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section
      id="contact"
      className="min-h-screen flex flex-col items-center justify-center bg-gray-800 px-6 md:px-20 text-center pt-20 md:pt-30 scroll-mt-32"
    >
      <h1 className="text-4xl md:text-5xl font-bold mb-6 text-orange-500">Contact Us</h1>
      <p className="text-base md:text-lg text-gray-300 max-w-3xl mb-10">
        Have a question or want to discuss a project? Reach out to us and we'll get back to you promptly.
      </p>

      <form
        onSubmit={handleSubmit}
        className="w-full max-w-xl flex flex-col gap-4 bg-gray-900 p-6 rounded-xl shadow-lg"
      >
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={form.name}
          onChange={handleChange}
          className="p-3 rounded-lg bg-gray-700 text-white text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={form.email}
          onChange={handleChange}
          className="p-3 rounded-lg bg-gray-700 text-white text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
          required
        />
        <textarea
          name="message"
          placeholder="Your Message"
          value={form.message}
          onChange={handleChange}
          rows="4"
          className="p-3 rounded-lg bg-gray-700 text-white text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 resize-none"
          required
        ></textarea>

        <div className="flex justify-center">
          <button
            type="submit"
            className="bg-orange-500 text-black font-semibold py-2 px-6 rounded-lg hover:brightness-105 transition text-sm"
          >
            Send Message
          </button>
        </div>
      </form>
    </section>
  );
}
