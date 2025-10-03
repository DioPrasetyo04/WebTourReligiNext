"use client";

import React from "react";

const Footer = () => {
  return (
    <>
      <footer className="bg-[#0F172A] text-gray-300">
        <div className="max-w-8xl mx-auto px-6 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
            {/* Section1 */}
            <div>
              <h3 className="text-white font-semibold mb-4">Solutions</h3>
              <ul className="space-y-2">
                <li>
                  <a href="#">Marketing</a>
                </li>
                <li>
                  <a href="#">Analytics</a>
                </li>
                <li>
                  <a href="#">Automation</a>
                </li>
                <li>
                  <a href="#">Commerce</a>
                </li>
                <li>
                  <a href="#">Insights</a>
                </li>
              </ul>
            </div>

            {/* Section2 */}
            <div>
              <h3 className="text-white font-semibold mb-4">Support</h3>
              <ul className="space-y-2">
                <li>
                  <a href="#">Submit ticket</a>
                </li>
                <li>
                  <a href="#">Documentation</a>
                </li>
                <li>
                  <a href="#">Guides</a>
                </li>
              </ul>
            </div>

            {/* Section3 */}
            <div>
              <h3 className="text-white font-semibold mb-4">Company</h3>
              <ul className="space-y-2">
                <li>
                  <a href="#">About</a>
                </li>
                <li>
                  <a href="#">Blog</a>
                </li>
                <li>
                  <a href="#">Jobs</a>
                </li>
                <li>
                  <a href="#">Press</a>
                </li>
              </ul>
            </div>

            {/* Section4 */}
            <div>
              <h3 className="text-white font-semibold mb-4">Legal</h3>
              <ul className="space-y-2">
                <li>
                  <a href="#">Terms of service</a>
                </li>
                <li>
                  <a href="#">Privacy policy</a>
                </li>
                <li>
                  <a href="#">License</a>
                </li>
              </ul>
            </div>

            {/* Section5 */}
            <div className="w-full max-w-8xl col-span-2 flex flex-col items-center lg:col-span-1 lg:items-start md:col-span-4">
              <h3 className="text-white font-semibold mb-4">
                Subscribe to our newsletter
              </h3>
              <p className="text-sm mb-4">
                The latest news, articles, and resources, sent to your inbox
                weekly.
              </p>
              <form className="flex w-full">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full rounded-l-md px-4 py-2 text-gray-900 bg-white focus:outline-none max-w-[2000px]"
                  required
                />
                <button
                  type="submit"
                  className="bg-indigo-500 text-white px-4 py-2 rounded-r-md hover:bg-indigo-600"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="border-t border-gray-700 mt-10 pt-6 flex flex-col md:flex-row items-center justify-between">
            <div className="flex justify-center items-center gap-x-5">
              <img
                src="/assets/logo/faithjourney.png"
                alt="icon Logo Journey"
                className="h-[35px] w-[35px] object-center object-cover rounded-full"
              />
              <h1 className="font-bold text-xl text-tosca">
                FAITH{" "}
                <span className="font-bold text-xl text-tosca-gelap">
                  JOURNEY
                </span>
              </h1>
            </div>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#">
                <img
                  src="/assets/icon/instagram.svg"
                  alt="instagram"
                  className="w-10 h-10 rounded-full"
                />
              </a>
              <a href="#">
                <img
                  src="/assets/icon/youtube.svg"
                  alt="instagram"
                  className="w-10 h-10 rounded-full fill-white"
                />
              </a>
            </div>
          </div>
        </div>
      </footer>
      {/* whatsApp icon */}
      <div className="fixed flex flex-col justify-center items-center bottom-10 right-10">
        <a
          href="https://wa.me/628123456789"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            src="/assets/icon/whatsapp.svg"
            alt="whatsapp"
            className="w-16 h-16 object-cover object-center"
          ></img>
        </a>
        <h2 className="text-xl font-semibold text-tosca mt-2">WhatsApp Me</h2>
      </div>
    </>
  );
};

export default Footer;
