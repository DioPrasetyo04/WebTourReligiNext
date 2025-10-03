"use client";
import AccordionSection from "@/Components/AccordionSection";
import Footer from "@/Components/Footer";
import Navbar from "@/Components/Navbar";
import Link from "next/link";
import idTranslation from "../../public/resources/translation/id.json";
import enTranslation from "../../public/resources/translation/en.json";
import { useEffect, useState } from "react";
import { Lang, TranslationContent } from "@/interface/Language";
import { useLanguageContext } from "../Hooks/languageContext";

export default function Home() {
  // record untuk language dan content languagenya
  // const translations: Record<Lang, TranslationContent> = {
  // key dan content language
  //   id: idTranslation,
  //   en: enTranslation,
  // };

  // const [lang, setLang] = useState<Lang>("id");

  // const content = translations[lang];

  // const handleLanguageChange = () => {
  //   setLang((prevLang) => (prevLang === "id" ? "en" : "id"));
  // };

  // useEffect(() => {
  //   document.documentElement.lang = lang;
  // }, [lang]);

  const { record } = useLanguageContext();
  return (
    <>
      {/* header */}
      <section className="relative flex flex-col w-full gap-y-5 bg-white overflow-hidden left-0 right-0">
        <Navbar></Navbar>
        <header className="relative flex flex-col justify-center items-center w-full">
          <div className="carousel rounded-xl lg:h-[650px] md:h-[600px] h-[600px] w-full overflow-hidden">
            <div id="slide1" className="carousel-item relative w-full h-full">
              <img
                src="/assets/images/gereja.jpg"
                className="h-full w-full object-cover object-center"
              />
              <div className="absolute flex justify-between transform -translate-y-[-25px] md:-translate-y-[40px] lg:-translate-y-1/2 top-1/2  left-5 right-5 z-99">
                <a
                  href="#slide3"
                  className="text-orange-500 bg-white btn btn-circle h-[50px] w-[50px] text-2xl transform shadow-md"
                >
                  ❮
                </a>
                <a
                  href="#slide2"
                  className="text-orange-500 bg-white btn btn-circle h-[50px] w-[50px] text-2xl transform shadow-md"
                >
                  ❯
                </a>
              </div>
            </div>
            <div id="slide2" className="carousel-item relative w-full">
              <img
                src="/assets/images/gereja2.jpg"
                className="h-full w-full object-cover object-center"
              />
              <div className="absolute flex justify-between transform -translate-y-[-25px] md:-translate-y-[40px] lg:-translate-y-1/2 top-1/2 left-5 right-5 z-99">
                <a
                  href="#slide1"
                  className="text-orange-500 bg-white btn btn-circle h-[50px] w-[50px] text-2xl transform shadow-md"
                >
                  ❮
                </a>
                <a
                  href="#slide3"
                  className="text-orange-500 bg-white btn btn-circle h-[50px] w-[50px] text-2xl transform shadow-md"
                >
                  ❯
                </a>
              </div>
            </div>
            <div id="slide3" className="carousel-item relative w-full">
              <img
                src="assets/images/katedral.jpg"
                className="h-full w-full object-cover object-center"
              />
              <div className="absolute flex justify-between transform -translate-y-[-25px] md:-translate-y-[40px] lg:-translate-y-1/2 top-1/2 left-5 right-5 z-99">
                <a
                  href="#slide2"
                  className="text-orange-500 bg-white btn btn-circle h-[50px] w-[50px] text-2xl transform shadow-md"
                >
                  ❮
                </a>
                <a
                  href="#slide1"
                  className="text-orange-500 bg-white btn btn-circle h-[50px] w-[50px] text-2xl transform sahdow-md"
                >
                  ❯
                </a>
              </div>
            </div>
          </div>
          {/* title Header */}
          <div className="absolute w-full flex flex-col items-center justify-center text-center mt-[200px] z-10">
            <h1 className="font-bold text-white lg:text-[3.5rem] text-[2.5rem] w-full leading-[3rem]">
              {record?.header?.header_title || "Header Title"}
            </h1>
            <p className=" max-w-[600px] mt-[5rem] text-[20px] text-white">
              {record?.header?.header_paragraph || "Header Description"}
            </p>
          </div>
          {/* dot navigation */}
          <div className="absolute bottom-3 right-0 left-0 flex justify-center gap-2 z-15">
            <Link
              href="#slide1"
              className="w-4 h-4 bg-gray-400 rounded-full hover:bg-orange-500 transition-colors"
            ></Link>
            <Link
              href="#slide2"
              className="w-4 h-4 bg-gray-400 rounded-full hover:bg-orange-500 transition-colors"
            ></Link>
            <Link
              href="#slide3"
              className="w-4 h-4 bg-gray-400 rounded-full hover:bg-orange-500 transition-colors"
            ></Link>
          </div>
        </header>

        {/* section jadwal keberangkatan */}
        <section className="flex flex-col justify-center items-center mx-auto lg:py-8 py-5">
          <h2 className="lg:text-4xl text-2xl font-bold text-tosca-gelap">
            {record?.featured_tours?.featured_tours_title}
          </h2>
        </section>
        <section className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 px-4 py-2 gap-x-5 gap-y-5 justify-center items-center mx-auto">
          {record?.featured_tours?.data_tours?.map((tour: any) => (
            <div
              key={tour.id}
              className="card w-full bg-white transform transition duration-300 ease-in-out hover:-translate-y-2 hover:shadow-4xl border border-gray-400 rounded-3xl shadow-md px-2 py-3"
            >
              <div className="flex flex-col justify-center items-center gap-y-2">
                <img
                  src="/assets/images/tour_israel.png"
                  alt="tour israel"
                  className="h-[150px] w-full rounded-2xl object-cover object-center"
                />

                <div className="flex flex-col justify-center gap-y-3 px-2 py-2">
                  <h3 className="text-xl text-tosca-gelap font-semibold w-full">
                    {tour?.title}
                  </h3>
                  <div className="flex justify-between items-center w-full gap-x-5">
                    <div className="flex items-center justify-center gap-x-3">
                      <img
                        src="/assets/logo/map.png"
                        alt="map location"
                        className="w-8 h-8 object-cover object-center"
                      />
                      <p className="text-md text-tosca-gelap font-semibold">
                        {tour?.location}
                      </p>
                    </div>
                    <div className="flex justify-center items-center gap-x-3">
                      <img
                        src="/assets/logo/clock.png"
                        alt="time"
                        className="w-8 h-8 object-cover object-center"
                      />
                      <p className="text-md text-tosca-gelap font-semibold">
                        {tour?.duration}
                      </p>
                    </div>
                  </div>
                  <p className="text-md text-tosca-gelap font-semibold lg:w-[330px] w-full text-justify">
                    {tour?.description}
                  </p>
                  <h3 className="text-2xl text-tosca-gelap font-bold">
                    {tour?.price}
                  </h3>
                  <button className="bg-tosca hover:bg-tosca-gelap text-white font-bold py-2 px-4 rounded-full">
                    {tour?.book_now_button}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </section>
        <section className="flex flex-col justify-center items-center mx-auto lg:py-8 py-5">
          <h2 className="lg:text-4xl text-2xl font-bold text-tosca-gelap">
            {record?.schedule?.schedule_title}
          </h2>
        </section>
        <section className="w-full overflow-x-auto lg:overflow-x-hidden left-0 right-0 mx-auto lg:flex lg:justify-center lg:items-center md:flex md:justify-center md:items-center pt-5 pb-8">
          <div className="min-w-max left-0 right-0 mx-auto lg:flex lg:justify-center lg:items-center md:flex md:justify-center md:items-center">
            <table className="border-collapse box-shadow-[0_4px_15px_rgba(0,0,0,0.1)] rounded-[8px]">
              <thead className="bg-tosca-gelap text-white">
                <tr className="border-b border-solid border-[1px] border-abu">
                  <th className="px-[15px] py-[20px] text-left whitespace-nowrap">
                    {record?.schedule?.table_package}
                  </th>
                  <th className="px-[15px] py-[20px] text-left whitespace-nowrap">
                    {record?.schedule?.table_departure_date}
                  </th>
                  <th className="px-[15px] py-[20px] text-left whitespace-nowrap">
                    {record?.schedule?.table_status}
                  </th>
                  <th className="px-[15px] py-[20px] text-left whitespace-nowrap">
                    {record?.schedule?.table_action}
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white text-abu">
                {record?.schedule?.data_package?.map((content: any) => (
                  <tr className="border-b border-solid border-[1px] border-abu bg-white">
                    <td className="px-[15px] py-[20px] text-black whitespace-nowrap min-w-[200px]">
                      {content.package}
                    </td>
                    <td className="px-[15px] py-[20px] text-black whitespace-nowrap min-w-[150px]">
                      {content.package_date}
                    </td>
                    <td className="px-[15px] py-[20px]">
                      <span
                        className={`text-white px-2 py-1 rounded-full font-bold ${
                          content.status_limited === "Limited Seats" ||
                          content.status_limited === "Kursi Terbatas"
                            ? "bg-red-500"
                            : "bg-green-500"
                        }`}
                      >
                        {content.status_content}
                      </span>
                    </td>
                    <td className="px-[15px] py-[20px]">
                      <span className="bg-tosca text-white px-3 py-2 rounded-xl font-bold cursor-pointer">
                        {content.book_now_button}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* section testimoni */}
        <div className="bg-tosca-gelap px-5 py-5">
          <section className="flex flex-col justify-center items-center mx-auto lg:py-8 py-5">
            <h2 className="lg:text-5xl text-3xl font-bold text-white">
              Testimoni Client
            </h2>
          </section>
          <section id="testimonials" className="mt-[50px] w-full pb-[66px]">
            <div
              id="testimonial-slide"
              className="w-full flex flex-nowrap overflow-x-hidden"
            >
              <div className="slide-container flex gap-5 pl-5 flex-nowrap animate-translatex">
                <div className="testimonial-card flex flex-col w-[359px] shrink-0 rounded-[20px] border border-gray-500 p-5 gap-4 bg-white shadow-xl">
                  <div className="flex gap-x-5">
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                  </div>
                  <p className="leading-7 text-tosca-gelap">
                    Asik banget belajar di sini dapat contoh kasus sesuai
                    kebutuhan perusahaan saat ini proses adaptasi jadi lebih
                    cepat dan produktif.
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="flex w-[50px] h-[50px] shrink-0 rounded-full overflow-hidden bg-obito-grey">
                      <img
                        src="/assets/images/anggaphoto.png"
                        className="w-full h-full object-cover"
                        alt="photo profile"
                      />
                    </div>
                    <div>
                      <p className="font-semibold text-tosca">Angga Risky</p>
                      <p className="text-sm text-tosca-gelap">
                        Full Stack Developer
                      </p>
                    </div>
                  </div>
                </div>
                <div className="testimonial-card flex flex-col w-[359px] shrink-0 rounded-[20px] border border-gray-500 p-5 gap-4 bg-white shadow-xl">
                  <div className="flex gap-x-5">
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                  </div>
                  <p className="leading-7 text-tosca">
                    Asik banget belajar di sini dapat contoh kasus sesuai
                    kebutuhan perusahaan saat ini proses adaptasi jadi lebih
                    cepat dan produktif.
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="flex w-[50px] h-[50px] shrink-0 rounded-full overflow-hidden bg-obito-grey">
                      <img
                        src="assets/images/sami.png"
                        className="w-full h-full object-cover"
                        alt="photo profile"
                      />
                    </div>
                    <div>
                      <p className="font-semibold text-tosca">Angga Risky</p>
                      <p className="text-sm text-tosca-gelap">
                        Full Stack Developer
                      </p>
                    </div>
                  </div>
                </div>
                <div className="testimonial-card flex flex-col w-[359px] shrink-0 rounded-[20px] border border-gray-500 p-5 gap-4 bg-white shadow-xl">
                  <div className="flex gap-x-5">
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                  </div>
                  <p className="leading-7 text-tosca">
                    Asik banget belajar di sini dapat contoh kasus sesuai
                    kebutuhan perusahaan saat ini proses adaptasi jadi lebih
                    cepat dan produktif.
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="flex w-[50px] h-[50px] shrink-0 rounded-full overflow-hidden bg-obito-grey">
                      <img
                        src="assets/images/3rdPerson.png"
                        className="w-full h-full object-cover"
                        alt="photo profile"
                      />
                    </div>
                    <div>
                      <p className="font-semibold text-tosca">Angga Risky</p>
                      <p className="text-sm text-tosca-gelap">
                        Full Stack Developer
                      </p>
                    </div>
                  </div>
                </div>
                <div className="testimonial-card flex flex-col w-[359px] shrink-0 rounded-[20px] border border-gray-500 p-5 gap-4 bg-white shadow-xl">
                  <div className="flex gap-x-5">
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                  </div>
                  <p className="leading-7 text-tosca">
                    Asik banget belajar di sini dapat contoh kasus sesuai
                    kebutuhan perusahaan saat ini proses adaptasi jadi lebih
                    cepat dan produktif.
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="flex w-[50px] h-[50px] shrink-0 rounded-full overflow-hidden bg-obito-grey">
                      <img
                        src="assets/images/anggaphoto.png"
                        className="w-full h-full object-cover"
                        alt="photo profile"
                      />
                    </div>
                    <div>
                      <p className="font-semibold text-tosca">Angga Risky</p>
                      <p className="text-sm text-tosca-gelap">
                        Full Stack Developer
                      </p>
                    </div>
                  </div>
                </div>
                <div className="testimonial-card flex flex-col w-[359px] shrink-0 rounded-[20px] border border-gray-500 p-5 gap-4 bg-white shadow-xl">
                  <div className="flex gap-x-5">
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                  </div>
                  <p className="leading-7 text-tosca">
                    Asik banget belajar di sini dapat contoh kasus sesuai
                    kebutuhan perusahaan saat ini proses adaptasi jadi lebih
                    cepat dan produktif.
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="flex w-[50px] h-[50px] shrink-0 rounded-full overflow-hidden bg-obito-grey">
                      <img
                        src="assets/images/sami.png"
                        className="w-full h-full object-cover"
                        alt="photo profile"
                      />
                    </div>
                    <div>
                      <p className="font-semibold text-tosca">Angga Risky</p>
                      <p className="text-sm text-tosca-gelap">
                        Full Stack Developer
                      </p>
                    </div>
                  </div>
                </div>
                <div className="testimonial-card flex flex-col w-[359px] shrink-0 rounded-[20px] border border-gray-500 p-5 gap-4 bg-white shadow-xl">
                  <div className="flex gap-x-5">
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                  </div>
                  <p className="leading-7 text-tosca">
                    Asik banget belajar di sini dapat contoh kasus sesuai
                    kebutuhan perusahaan saat ini proses adaptasi jadi lebih
                    cepat dan produktif.
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="flex w-[50px] h-[50px] shrink-0 rounded-full overflow-hidden bg-obito-grey">
                      <img
                        src="assets/images/3rdPerson.png"
                        className="w-full h-full object-cover"
                        alt="photo profile"
                      />
                    </div>
                    <div>
                      <p className="font-semibold text-tosca">Angga Risky</p>
                      <p className="text-sm text-tosca-gelap">
                        Full Stack Developer
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="slide-container flex gap-5 pl-5 flex-nowrap animate-translatex">
                <div className="testimonial-card flex flex-col w-[359px] shrink-0 rounded-[20px] border border-gray-500 p-5 gap-4 bg-white shadow-xl">
                  <div className="flex gap-x-5">
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                  </div>
                  <p className="leading-7 text-tosca-gelap">
                    Asik banget belajar di sini dapat contoh kasus sesuai
                    kebutuhan perusahaan saat ini proses adaptasi jadi lebih
                    cepat dan produktif.
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="flex w-[50px] h-[50px] shrink-0 rounded-full overflow-hidden bg-obito-grey">
                      <img
                        src="/assets/images/anggaphoto.png"
                        className="w-full h-full object-cover"
                        alt="photo profile"
                      />
                    </div>
                    <div>
                      <p className="font-semibold text-tosca">Angga Risky</p>
                      <p className="text-sm text-tosca-gelap">
                        Full Stack Developer
                      </p>
                    </div>
                  </div>
                </div>
                <div className="testimonial-card flex flex-col w-[359px] shrink-0 rounded-[20px] border border-gray-500 p-5 gap-4 bg-white shadow-xl">
                  <div className="flex gap-x-5">
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                  </div>
                  <p className="leading-7 text-tosca">
                    Asik banget belajar di sini dapat contoh kasus sesuai
                    kebutuhan perusahaan saat ini proses adaptasi jadi lebih
                    cepat dan produktif.
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="flex w-[50px] h-[50px] shrink-0 rounded-full overflow-hidden bg-obito-grey">
                      <img
                        src="assets/images/sami.png"
                        className="w-full h-full object-cover"
                        alt="photo profile"
                      />
                    </div>
                    <div>
                      <p className="font-semibold text-tosca">Angga Risky</p>
                      <p className="text-sm text-tosca-gelap">
                        Full Stack Developer
                      </p>
                    </div>
                  </div>
                </div>
                <div className="testimonial-card flex flex-col w-[359px] shrink-0 rounded-[20px] border border-gray-500 p-5 gap-4 bg-white shadow-xl">
                  <div className="flex gap-x-5">
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                  </div>
                  <p className="leading-7 text-tosca">
                    Asik banget belajar di sini dapat contoh kasus sesuai
                    kebutuhan perusahaan saat ini proses adaptasi jadi lebih
                    cepat dan produktif.
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="flex w-[50px] h-[50px] shrink-0 rounded-full overflow-hidden bg-obito-grey">
                      <img
                        src="assets/images/3rdPerson.png"
                        className="w-full h-full object-cover"
                        alt="photo profile"
                      />
                    </div>
                    <div>
                      <p className="font-semibold text-tosca">Angga Risky</p>
                      <p className="text-sm text-tosca-gelap">
                        Full Stack Developer
                      </p>
                    </div>
                  </div>
                </div>
                <div className="testimonial-card flex flex-col w-[359px] shrink-0 rounded-[20px] border border-gray-500 p-5 gap-4 bg-white shadow-xl">
                  <div className="flex gap-x-5">
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                  </div>
                  <p className="leading-7 text-tosca">
                    Asik banget belajar di sini dapat contoh kasus sesuai
                    kebutuhan perusahaan saat ini proses adaptasi jadi lebih
                    cepat dan produktif.
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="flex w-[50px] h-[50px] shrink-0 rounded-full overflow-hidden bg-obito-grey">
                      <img
                        src="assets/images/anggaphoto.png"
                        className="w-full h-full object-cover"
                        alt="photo profile"
                      />
                    </div>
                    <div>
                      <p className="font-semibold text-tosca">Angga Risky</p>
                      <p className="text-sm text-tosca-gelap">
                        Full Stack Developer
                      </p>
                    </div>
                  </div>
                </div>
                <div className="testimonial-card flex flex-col w-[359px] shrink-0 rounded-[20px] border border-gray-500 p-5 gap-4 bg-white shadow-xl">
                  <div className="flex gap-x-5">
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                  </div>
                  <p className="leading-7 text-tosca">
                    Asik banget belajar di sini dapat contoh kasus sesuai
                    kebutuhan perusahaan saat ini proses adaptasi jadi lebih
                    cepat dan produktif.
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="flex w-[50px] h-[50px] shrink-0 rounded-full overflow-hidden bg-obito-grey">
                      <img
                        src="assets/images/sami.png"
                        className="w-full h-full object-cover"
                        alt="photo profile"
                      />
                    </div>
                    <div>
                      <p className="font-semibold text-tosca">Angga Risky</p>
                      <p className="text-sm text-tosca-gelap">
                        Full Stack Developer
                      </p>
                    </div>
                  </div>
                </div>
                <div className="testimonial-card flex flex-col w-[359px] shrink-0 rounded-[20px] border border-gray-500 p-5 gap-4 bg-white shadow-xl">
                  <div className="flex gap-x-5">
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                  </div>
                  <p className="leading-7 text-tosca">
                    Asik banget belajar di sini dapat contoh kasus sesuai
                    kebutuhan perusahaan saat ini proses adaptasi jadi lebih
                    cepat dan produktif.
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="flex w-[50px] h-[50px] shrink-0 rounded-full overflow-hidden bg-obito-grey">
                      <img
                        src="assets/images/3rdPerson.png"
                        className="w-full h-full object-cover"
                        alt="photo profile"
                      />
                    </div>
                    <div>
                      <p className="font-semibold text-tosca">Angga Risky</p>
                      <p className="text-sm text-tosca-gelap">
                        Full Stack Developer
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="slide-container flex gap-5 pl-5 flex-nowrap animate-translatex">
                <div className="testimonial-card flex flex-col w-[359px] shrink-0 rounded-[20px] border border-gray-500 p-5 gap-4 bg-white shadow-xl">
                  <div className="flex gap-x-5">
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                  </div>
                  <p className="leading-7 text-tosca">
                    Asik banget belajar di sini dapat contoh kasus sesuai
                    kebutuhan perusahaan saat ini proses adaptasi jadi lebih
                    cepat dan produktif.
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="flex w-[50px] h-[50px] shrink-0 rounded-full overflow-hidden bg-obito-grey">
                      <img
                        src="assets/images/anggaphoto.png"
                        className="w-full h-full object-cover"
                        alt="photo profile"
                      />
                    </div>
                    <div>
                      <p className="font-semibold text-tosca">Angga Risky</p>
                      <p className="text-sm text-tosca-gelap">
                        Full Stack Developer
                      </p>
                    </div>
                  </div>
                </div>
                <div className="testimonial-card flex flex-col w-[359px] shrink-0 rounded-[20px] border border-gray-500 p-5 gap-4 bg-white shadow-xl">
                  <div className="flex gap-x-5">
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                  </div>
                  <p className="leading-7 text-tosca">
                    Asik banget belajar di sini dapat contoh kasus sesuai
                    kebutuhan perusahaan saat ini proses adaptasi jadi lebih
                    cepat dan produktif.
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="flex w-[50px] h-[50px] shrink-0 rounded-full overflow-hidden bg-obito-grey">
                      <img
                        src="assets/images/sami.png"
                        className="w-full h-full object-cover"
                        alt="photo profile"
                      />
                    </div>
                    <div>
                      <p className="font-semibold text-tosca">Angga Risky</p>
                      <p className="text-sm text-tosca-gelap">
                        Full Stack Developer
                      </p>
                    </div>
                  </div>
                </div>
                <div className="testimonial-card flex flex-col w-[359px] shrink-0 rounded-[20px] border border-gray-500 p-5 gap-4 bg-white shadow-xl">
                  <div className="flex gap-x-5">
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                  </div>
                  <p className="leading-7 text-tosca">
                    Asik banget belajar di sini dapat contoh kasus sesuai
                    kebutuhan perusahaan saat ini proses adaptasi jadi lebih
                    cepat dan produktif.
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="flex w-[50px] h-[50px] shrink-0 rounded-full overflow-hidden bg-obito-grey">
                      <img
                        src="assets/images/3rdPerson.png"
                        className="w-full h-full object-cover"
                        alt="photo profile"
                      />
                    </div>
                    <div>
                      <p className="font-semibold text-tosca">Angga Risky</p>
                      <p className="text-sm text-tosca-gelap">
                        Full Stack Developer
                      </p>
                    </div>
                  </div>
                </div>
                <div className="testimonial-card flex flex-col w-[359px] shrink-0 rounded-[20px] border border-gray-500 p-5 gap-4 bg-white shadow-xl">
                  <div className="flex gap-x-5">
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                  </div>
                  <p className="leading-7 text-tosca">
                    Asik banget belajar di sini dapat contoh kasus sesuai
                    kebutuhan perusahaan saat ini proses adaptasi jadi lebih
                    cepat dan produktif.
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="flex w-[50px] h-[50px] shrink-0 rounded-full overflow-hidden bg-obito-grey">
                      <img
                        src="assets/images/anggaphoto.png"
                        className="w-full h-full object-cover"
                        alt="photo profile"
                      />
                    </div>
                    <div>
                      <p className="font-semibold text-tosca">Angga Risky</p>
                      <p className="text-sm text-tosca-gelap">
                        Full Stack Developer
                      </p>
                    </div>
                  </div>
                </div>
                <div className="testimonial-card flex flex-col w-[359px] shrink-0 rounded-[20px] border border-gray-500 p-5 gap-4 bg-white shadow-xl">
                  <div className="flex gap-x-5">
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                  </div>
                  <p className="leading-7 text-tosca">
                    Asik banget belajar di sini dapat contoh kasus sesuai
                    kebutuhan perusahaan saat ini proses adaptasi jadi lebih
                    cepat dan produktif.
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="flex w-[50px] h-[50px] shrink-0 rounded-full overflow-hidden bg-obito-grey">
                      <img
                        src="assets/images/sami.png"
                        className="w-full h-full object-cover"
                        alt="photo profile"
                      />
                    </div>
                    <div>
                      <p className="font-semibold text-tosca">Angga Risky</p>
                      <p className="text-sm text-tosca-gelap">
                        Full Stack Developer
                      </p>
                    </div>
                  </div>
                </div>
                <div className="testimonial-card flex flex-col w-[359px] shrink-0 rounded-[20px] border border-gray-500 p-5 gap-4 bg-white shadow-xl">
                  <div className="flex gap-x-5">
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                    <img
                      src="/assets/icon/Star1.svg"
                      className="flex shrink-0 w-5"
                      alt="star"
                    />
                  </div>
                  <p className="leading-7 text-tosca">
                    Asik banget belajar di sini dapat contoh kasus sesuai
                    kebutuhan perusahaan saat ini proses adaptasi jadi lebih
                    cepat dan produktif.
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="flex w-[50px] h-[50px] shrink-0 rounded-full overflow-hidden bg-obito-grey">
                      <img
                        src="assets/images/3rdPerson.png"
                        className="w-full h-full object-cover"
                        alt="photo profile"
                      />
                    </div>
                    <div>
                      <p className="font-semibold text-tosca">Angga Risky</p>
                      <p className="text-sm text-tosca-gelap">
                        Full Stack Developer
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* section questions */}
        <section className="flex flex-col justify-center items-center mx-auto gap-y-5">
          <h2 className="text-3xl font-bold text-tosca">Any Questions?</h2>
        </section>
        <section className="py-5 mt-5 mb-5">
          <AccordionSection
            title="Apa Benefit Yang Didapat?"
            content="Gratis Biaya Penginapan, Jalan-jalan ke spot seru dan tempat bersejarah, dan belajar bersama para mentor yang sudah berpengalaman di bidangnya."
          ></AccordionSection>
          <AccordionSection
            title="Apa Benefit Yang Didapat?"
            content="Gratis Biaya Penginapan, Jalan-jalan ke spot seru dan tempat bersejarah, dan belajar bersama para mentor yang sudah berpengalaman di bidangnya."
          ></AccordionSection>
          <AccordionSection
            title="Apa Benefit Yang Didapat?"
            content="Gratis Biaya Penginapan, Jalan-jalan ke spot seru dan tempat bersejarah, dan belajar bersama para mentor yang sudah berpengalaman di bidangnya."
          ></AccordionSection>
          <AccordionSection
            title="Apa Benefit Yang Didapat?"
            content="Gratis Biaya Penginapan, Jalan-jalan ke spot seru dan tempat bersejarah, dan belajar bersama para mentor yang sudah berpengalaman di bidangnya."
          ></AccordionSection>
        </section>
        <Footer />
      </section>
    </>
  );
}
