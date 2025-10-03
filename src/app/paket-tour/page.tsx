"use client";

import Footer from "@/Components/Footer";
import Navbar from "@/Components/Navbar";
import { useLanguageContext } from "@/Hooks/languageContext";

const page = () => {
  const { record } = useLanguageContext();
  return (
    <>
      {/* <Navbar currentLang="id"></Navbar> */}
      <Navbar></Navbar>
      <section className="flex flex-col justify-center items-center mx-auto gap-y-5 py-[130px] md:py-[140px] lg:py-[150px] left-0 right-0">
        <div className="flex flex-col left-0 right-0 mx-auto justify-center items-center gap-y-5">
          <h1 className="font-bold text-3xl text-tosca-gelap">
            {record?.featured_tours?.featured_tours_title}
          </h1>
          <p className="lg:text-[20px] md:text-[15px] text-[15px] text-center text-tosca font-semibold mx-auto">
            {record?.featured_tours?.featured_tours_desc}
          </p>
        </div>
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
      </section>
      <Footer></Footer>
    </>
  );
};

export default page;
