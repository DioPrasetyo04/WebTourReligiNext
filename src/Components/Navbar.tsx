"use client";
import { useLanguageContext } from "@/Hooks/languageContext";
import { languageContextProps } from "@/interface/Language";
// import { NavbarProps } from "@/interface/Language";
import Link from "next/link";
import React, { useEffect, useState } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const handleOpen = () => {
    setOpen(!open);
  };

  const { currentLang, toogleLang, record } = useLanguageContext();
  return (
    <>
      <nav className="hidden lg:flex fixed border border-gray-200 bg-white rounded-3xl px-4 py-2 my-7 w-full max-w-[1300px] left-0 right-0 mx-auto shadow-xl z-999 overflow-hidden">
        <div className=" flex flex-row justify-between items-center w-full">
          <Link href={"/"}>
            <div className="flex flex-row justify-center items-center gap-x-2">
              {/* logo */}
              <img
                src="/assets/logo/faithjourney.png"
                alt="icon Logo Journey"
                className="h-[80px] w-[80px] object-center object-cover rounded-full"
              />
              <h1 className="font-bold text-3xl text-tosca">
                FAITH{" "}
                <span className="font-bold text-3xl text-tosca-gelap">
                  JOURNEY
                </span>
              </h1>
            </div>
          </Link>
          <div className="flex flex-row justify-center items-center gap-x-2 gap-y-2 p-2">
            <ul className="flex flex-row justify-center items-center gap-x-5 list-none">
              <li>
                <Link href="/">
                  <p className="text-tosca text-xl font-semibold hover:underline hover:text-tosca-gelap">
                    {record?.navbar?.navbar_home}
                  </p>
                </Link>
              </li>
              <li>
                <Link href="/paket-tour">
                  <p className="text-tosca text-xl font-semibold hover:underline hover:text-tosca-gelap">
                    {record?.navbar?.navbar_tours}
                  </p>
                </Link>
              </li>
              <li>
                <Link href="/contact">
                  <p className="text-tosca text-xl font-semibold hover:underline hover:text-tosca-gelap">
                    {record?.navbar?.navbar_preparation}
                  </p>
                </Link>
              </li>
              <li>
                <Link href="/contact">
                  <p className="text-tosca text-xl font-semibold hover:underline hover:text-tosca-gelap">
                    {record?.navbar?.navbar_profile}
                  </p>
                </Link>
              </li>
              <li>
                <Link href="/contact">
                  <p className="text-tosca text-xl font-semibold hover:underline hover:text-tosca-gelap ">
                    {record?.navbar?.navbar_contact}
                  </p>
                </Link>
              </li>
              <li>
                <Link href="/contact">
                  <p className="text-tosca text-xl font-semibold hover:underline hover:text-tosca-gelap">
                    {record?.navbar?.navbar_testimonial}
                  </p>
                </Link>
              </li>
            </ul>
          </div>
          <div className="flex flex-row justify-center items-center gap-x-2">
            {/* Language Toggle Button */}
            <button
              onClick={toogleLang}
              className="text-white font-bold py-1 px-3 rounded-full"
            >
              {currentLang === "id" ? (
                <img
                  src="/assets/images/english.png"
                  alt="icon english"
                  className="w-[50px] h-[50px] object-cover object-center"
                />
              ) : (
                <img
                  src="/assets/images/indonesian.png"
                  alt="icon english"
                  className="w-[50px] h-[50px] object-cover object-center"
                />
              )}
            </button>
            <Link href={"/register"}>
              <div className="bg-tosca-gelap px-3 py-2 w-full rounded-full">
                <div className="flex flex-row justify-center items-center gap-x-2">
                  <img
                    src="/assets/logo/login.png"
                    alt="icon register"
                    className="h-[25px] w-[25px] object-center object-cover rounded-full"
                  />
                  <p className="text-white text-xl font-semibold">Register</p>
                </div>
              </div>
            </Link>
            <Link href={"/login"}>
              <div className="bg-tosca-gelap px-2 py-2 w-full rounded-full">
                <div className="flex flex-row justify-center items-center gap-x-2">
                  <img
                    src="/assets/logo/login.png"
                    alt="icon register"
                    className="h-[30px] w-[30px] object-center object-cover rounded-full fill-white"
                  />
                  <p className="text-white text-xl font-semibold">Login</p>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </nav>

      {/* mobile navigation */}
      <nav className="flex flex-row justify-between w-full max-w-full lg:hidden border border-gray-200 bg-white px-4 py-2 my-5 fixed rounded-3xl mx-auto left-0 right-0 top-0 shadow-xl z-[999] overflow-hidden">
        <div className="flex flex-row items-center gap-x-2 w-full">
          <Link href={"/"}>
            <div className="flex flex-row justify-center items-center gap-x-2 w-full">
              {/* logo */}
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
          </Link>
        </div>
        <div className="flex flex-row items-center md:gap-x-5 gap-x-2 md:pr-8 pr-3">
          <Link href={"/login"}>
            <div className="bg-tosca-gelap md:px-5 md:py-3 px-4 py-3 w-full rounded-full">
              <div className="flex flex-row justify-center items-center gap-x-2">
                <img
                  src="/assets/logo/login.png"
                  alt="icon register"
                  className="md:h-[30px] md:w-[30px] h-[20px] w-[20px] object-center object-cover rounded-full fill-white"
                />
                <p className="text-white text-md font-semibold">Login</p>
              </div>
            </div>
          </Link>
          <button
            id="hamburger"
            className="h-[40px] w-[50px]"
            onClick={() => handleOpen()}
          >
            <img
              src="/assets/logo/hamburger.png"
              alt="hamburger icon"
              className="h-full w-full object-cover object-center rounded-full"
            />
          </button>
        </div>
      </nav>

      {open === true && (
        <section id="menu-navigation" className="fixed inset-0 z-[9999]">
          <div
            className="absolute inset-0 bg-black/40"
            id="overlay"
            onClick={() => setOpen(false)}
          ></div>
          <div
            className={`absolute top-0 right-0 h-full w-3/4 sm:w-1/2 bg-white shadow-2x; transform transition-transform duration-300 ease-in-out ${
              open ? "translate-x-0" : "translate-x-full"
            }`}
            id="sidebar"
          >
            <div className="flex flex-col p-5 gap-y-4">
              <button
                id="close-menu"
                onClick={() => handleOpen()}
                className="flex justify-end self-end mr-4 mt-4"
              >
                <img
                  src="/assets/logo/remove.png"
                  alt="button close"
                  className="h-10 w-10 object-center object-cover rounded-full"
                />
              </button>
              <Link href={"/"} onClick={() => setOpen(false)}>
                <h1 className="text-lg text-tosca-gelap font-semibold">
                  {record.navbar_home}
                </h1>
              </Link>
              <Link href={"/about"} onClick={() => setOpen(false)}>
                <h1 className="text-lg text-tosca-gelap font-semibold">
                  About
                </h1>
              </Link>
              <Link href={"/contact"} onClick={() => setOpen(false)}>
                <h1 className="text-lg text-tosca-gelap font-semibold">
                  Contact
                </h1>
              </Link>
            </div>
          </div>
        </section>
      )}
    </>
  );
};

export default Navbar;
