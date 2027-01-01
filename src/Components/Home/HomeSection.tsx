'use client'

import Link from 'next/link'
import Column from '@/Components/core/Column'
import ConstrainedBox from '@/Components/core/constrained-box'
import ResponsiveBox from '@/Components/core/ResponsiveBox'
import Row from '@/Components/core/Row'
import socialLinks from '@/data/importantLinks'
import { NameAnimation } from '@/Components/common/nameAnimation'
// TEMP-HIDE-BG: particles hidden for now — uncomment these lines and the block below to restore.
// import dynamic from 'next/dynamic';
import { BsArrowRight } from 'react-icons/bs';
import HeroOrnaments from '@/Components/seasonal/christmas/HeroOrnaments';
import HeroTreeline from '@/Components/seasonal/christmas/HeroTreeline';
import HeroSnow from '@/Components/seasonal/christmas/HeroSnow';
import SantaSleigh from '@/Components/seasonal/christmas/SantaSleigh';
import ChristmasGreeting from '@/Components/seasonal/christmas/ChristmasGreeting';
// const ParticlesBackground = dynamic(() => import('@/Components/common/ParticlesBackground'), { ssr: false });

const HomeSection = ({ id, isOpenToWork }: Readonly<{ id: string, isOpenToWork: boolean }>) => {

  return (
    // min-h-svh: phones count the area behind the address bar in 100vh, which pushed the bottom
    // of the hero (treeline) off screen. min-h-screen stays as the fallback for older browsers.
    <ResponsiveBox
      classNames="min-h-screen min-h-svh items-center justify-center relative overflow-hidden rounded-md bg-[var(--bgColor)]"
      id={id}
    >
      {/* TEMP-HIDE-BG: particle background hidden for now.
      <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-screen h-full z-0 pointer-events-none">
        <ParticlesBackground />
      </div>
      */}
      <HeroTreeline />
      <SantaSleigh />
      <HeroSnow />
      <HeroOrnaments />

      <ConstrainedBox classNames="px-4 py-8 pt-16 z-10 items-center justify-center my-auto">
        <Column classNames="w-full items-center justify-center">
          <ChristmasGreeting />
          {isOpenToWork && (
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 mb-8 scale-in">
              <div className="relative flex h-2 w-2">
                <span className="animate-soft-pulse absolute inline-flex h-full w-full rounded-full bg-emerald-400 z-0"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500 z-10"></span>
              </div>
              <p className="text-xs font-medium text-emerald-500 tracking-wide uppercase">
                Available for New Opportunities
              </p>
            </div>
          )}
          <div className="inline-flex items-center mx-auto pb-4">
            <h1 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-center text-(--textColor)">
              Hi, I&apos;m
              <NameAnimation
                words={['Utkarsh Sorathia.', 'Full Stack Developer.', 'Mobile App Developer.']}
                className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-center text-(--primaryColor)"
              />
            </h1>
          </div>
          <h2 className="sr-only">
            Full Stack & Mobile Developer specializing in MERN, Next.js and React Native — with many apps shipped to Google Play and the App Store.
          </h2>
          <p className="text-sm md:text-base text-(--textColorLight) mx-auto text-wrap max-w-2xl text-center">
            I build fast, scalable web apps with Next.js and the <span className="whitespace-nowrap">MERN stack</span> — 2+ years turning ideas into production-ready products.
          </p>
        </Column>

        <div className="mt-10 flex flex-wrap gap-4 justify-center z-10">
          <Link
            href="#contact"
            className="xmas-btn bg-(--primaryColor) text-white px-8 py-3 rounded-full font-bold shadow-lg hover:scale-105 transition-all duration-300 flex items-center gap-2"
          >
            Hire Me
            <BsArrowRight size={20} />
          </Link>
          <Link
            href="#projects"
            className="xmas-btn border border-(--primaryColor) text-(--primaryColor) px-8 py-3 rounded-full font-bold hover:bg-(--primaryColor) hover:text-white transition-all duration-300"
          >
            View Projects
          </Link>
        </div>


        <div className="mt-12 lg:mt-16 w-full flex flex-col items-center">
          <Row classNames="mt-2 gap-4 md:gap-6">
            {socialLinks.map((link, index) => (
              <Link
                key={`social-link-${index}`}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${link.name}`}
                className="flex items-center text-2xl hover:scale-110 transition duration-200"
              >
                {typeof link.icon === 'string' ? (
                  <i className={link.icon} />
                ) : (
                  link.icon
                )}
              </Link>
            ))}
          </Row>
        </div>
      </ConstrainedBox>
    </ResponsiveBox>
  )
}

export default HomeSection
