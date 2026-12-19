import Link from "next/link";
import { BsArrowRight } from "react-icons/bs";
import ConstrainedBox from "../../Components/core/constrained-box";
import ResponsiveBox from "../../Components/core/ResponsiveBox";
import SectionTitle from "../../Components/common/SectionTitle";
import SnowCap from "@/Components/seasonal/christmas/SnowCap";
import services from "@/data/services";
import { HoverGrid } from "../../Components/common/HoverGrid";
import { ServiceAccordion } from "../../Components/UI/ServiceAccordion";

const HomeSection2 = ({ id }: { id: string }) => {
  return (
    <ResponsiveBox
      classNames="bg-transparent items-center justify-center lg:px-12 xl:px-40"
      id={id}
    >
      <ConstrainedBox classNames="px-4 py-12 z-20">
        <SectionTitle>Services</SectionTitle>
        
        {/* Mobile Accordion */}
        <div className="md:hidden">
          <ServiceAccordion items={services} />
        </div>

        {/* Desktop Grid */}
        <div className="hidden md:block">
          <HoverGrid cards={services} />
        </div>

        {/* Short call to action. md:mx-2 lines it up with the cards, which have 8px padding around them. */}
        <div className="relative overflow-hidden mt-4 md:mt-6 md:mx-2 p-6 md:px-8 rounded-(--borderRadius) border border-(--primaryColor)/30 bg-(--primaryColor)/5 flex flex-col md:flex-row items-center justify-between gap-5 text-center md:text-left">
          <SnowCap />
          <div>
            <h3 className="text-lg md:text-xl font-semibold text-zinc-100">Not sure which one you need?</h3>
            <p className="mt-1 text-sm md:text-base text-(--textColorLight)">
              Tell me what you want to build or fix, and I&apos;ll suggest a sensible first step.
            </p>
          </div>
          <Link
            href="#contact"
            className="xmas-btn shrink-0 bg-(--primaryColor) text-white px-7 py-3 rounded-full font-bold hover:scale-105 transition-all duration-300 flex items-center gap-2"
          >
            Discuss Your Project
            <BsArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </ConstrainedBox>
    </ResponsiveBox>
  );
};

export default HomeSection2;
