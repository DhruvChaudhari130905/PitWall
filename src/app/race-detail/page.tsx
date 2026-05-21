"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <>
      <Navbar />
      <main className="pt-32 pb-20 min-h-screen">
        <div className="max-w-[1440px] mx-auto px-6">
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="relative mb-12"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 overflow-hidden">
              <div className="lg:col-span-8 bg-surface-container p-8 kinetic-clip-br relative">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-3">
                    <span className="font-label font-bold text-primary-container tracking-[0.2em] uppercase text-sm">Round 4 - Season 2024</span>
                    <span className="h-px w-12 bg-outline-variant opacity-30"></span>
                  </div>
                  <h1 className="text-5xl md:text-7xl font-headline font-black italic uppercase tracking-tighter leading-none mb-4">Japanese Grand Prix</h1>
                  <div className="flex flex-wrap items-center gap-6 text-on-surface-variant font-medium">
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-primary">location_on</span>
                      <span className="uppercase tracking-widest text-xs">Suzuka International Racing Course</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-primary">calendar_month</span>
                      <span className="uppercase tracking-widest text-xs">05 - 07 APR</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-4 bg-surface-container-high relative min-h-[200px] flex items-center justify-center">
                <div className="absolute inset-0 opacity-20 grayscale mix-blend-overlay">
                  <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCH0CYumqyCLw7mi1TDfV1ipA8-WdfjS09N1hIG4xOZLH-JF5n0AVHP413qZoIL83cW1kv1UlMCDtTPwujZzSgej5zSsxIWSJRW6GvflNL_E_Wv4PxJVJwi5NTJPQfoAPFlRNTIeKnPwCJSIeKtQ5jNDq70DIExBmZZ8bOJpXv_dY-8noP_pziJ_NXrZAs01-N8EZs3z5SVSGkCRaGUDUtjPeeMagqABIp89uzTzbARCZMBh3mUx9JO38UG1lHobMqeu_SRAxmxSRzt" alt="Track" />
                </div>
                <div className="relative z-10 p-8 w-full">
                  <div className="flex justify-between items-end border-b border-outline-variant/20 pb-4 mb-4">
                    <div>
                      <p className="font-label text-[10px] uppercase text-outline tracking-widest">Weather</p>
                      <p className="font-headline font-bold text-2xl uppercase">Sunny 18C</p>
                    </div>
                    <span className="material-symbols-outlined text-4xl text-primary">light_mode</span>
                  </div>
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="font-label text-[10px] uppercase text-outline tracking-widest">Track Temp</p>
                      <p className="font-headline font-bold text-2xl uppercase">24.2C</p>
                    </div>
                    <div className="text-right">
                      <p className="font-label text-[10px] uppercase text-outline tracking-widest">Humidity</p>
                      <p className="font-headline font-bold text-2xl uppercase">38%</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.section>

          <div className="bg-surface-container shadow-2xl overflow-hidden mb-12">
            <div className="grid grid-cols-12 gap-4 px-6 py-4 bg-surface-container-low border-b border-outline-variant/10">
              <div className="col-span-1 font-label text-[10px] uppercase text-outline tracking-[0.2em]">Pos</div>
              <div className="col-span-4 font-label text-[10px] uppercase text-outline tracking-[0.2em]">Driver / Team</div>
              <div className="col-span-1 text-center font-label text-[10px] uppercase text-outline tracking-[0.2em]">Grid</div>
              <div className="col-span-1 text-center font-label text-[10px] uppercase text-outline tracking-[0.2em]">Laps</div>
              <div className="col-span-3 text-right font-label text-[10px] uppercase text-outline tracking-[0.2em]">Time / Gap</div>
              <div className="col-span-2 text-right font-label text-[10px] uppercase text-outline tracking-[0.2em]">Pts</div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}