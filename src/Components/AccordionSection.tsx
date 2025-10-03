"use client";
import { useState } from "react";

interface InterfaceAccordionSection {
  title: string;
  content: string;
}

const AccordionSection: React.FC<InterfaceAccordionSection> = ({
  title,
  content,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = () => {
    setIsOpen(!isOpen);
  };
  return (
    <section className="relative flex flex-col bg-white pb-[5px] pt-[10px] w-full max-w-3xl mx-auto rounded-2xl">
      <div
        className="flex justify-between px-5 w-full cursor-pointer"
        onClick={handleOpen}
      >
        <h2 className="font-semibold text-2xl text-tosca">{title}</h2>
        <img
          src="/assets/icon/down-arrow.svg"
          alt="icon arrow down"
          className={`w-8 h-8 object-center object-cover shrink-0 transition-transform duration-300 ${
            isOpen ? "rotate-180" : "rotate-0"
          }`}
        />
      </div>
      <hr className="w-full h-[2px] bg-tosca-gelap" />
      {isOpen && (
        <div className="w-full px-5 py-3 bg-gray-100 border-gray-300 rounded-b-2xl">
          <h3 className="font-semibold text-xl text-tosca-gelap">{content}</h3>
        </div>
      )}
    </section>
  );
};

export default AccordionSection;
