"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { fetchSchedule, ErgastResponse } from "@/lib/api";

export default function Page() {
  const [data, setData] = useState<ErgastResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const result = await fetchSchedule(2025);
        setData(result);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  if (loading) {
    return (
      <>
        <Navbar />
        <main className="pt-32 pb-20 min-h-screen flex items-center justify-center">
          <div className="text-primary text-xl font-bold uppercase tracking-widest">Loading...</div>
        </main>
        <Footer />
      </>
    );
  }

  const races = data?.MRData?.RaceTable?.Races || [];
  const nextRace = races.find(r => new Date(r.date) > new Date()) || races[0];

  return (
    <>
      <Navbar />
      <main className="pt-32 pb-20 min-h-screen">
        <div className="max-w-[1440px] mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-12 relative overflow-hidden bg-surface-container p-12 clipped-br border-l-4 border-primary"
          >
            <div className="relative z-10">
              <h2 className="font-headline text-sm font-bold uppercase tracking-[0.3em] text-primary mb-2">Technical Dossier</h2>
              <h1 className="font-headline text-6xl md:text-8xl font-black uppercase tracking-tighter leading-none italic mb-4">
                {data?.MRData?.RaceTable?.season || 2025} SEASON<br />
                <span className="text-on-surface-variant">CALENDAR</span>
              </h1>
              <p className="max-w-xl text-on-surface-variant/80 font-medium tracking-wide">
                A comprehensive 24-round itinerary engineered for peak performance. From the street circuits of Jeddah to the heritage track of Silverstone.
              </p>
            </div>
            <div className="absolute right-0 top-0 opacity-10 pointer-events-none">
              <span className="material-symbols-outlined text-[300px]" style={{ fontVariationSettings: "'wght' 100" }}>route</span>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="lg:col-span-2 group"
            >
              <div className="bg-primary-container p-1 clipped-br transition-transform duration-300 hover:scale-[1.01]">
                <div className="bg-surface-container-lowest p-8 clipped-br h-full relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4">
                    <span className="bg-primary text-on-primary font-headline text-xs font-bold px-4 py-1 uppercase tracking-widest italic clipped-tl">Next Race</span>
                  </div>
                  <div className="flex flex-col md:flex-row gap-8">
                    <div className="md:w-1/3">
                      <span className="font-headline text-8xl font-black italic text-primary/20 leading-none">R04</span>
                    </div>
                    <div className="flex-1 space-y-4">
                      <div>
                        <span className="text-primary font-bold text-sm uppercase tracking-widest">{nextRace?.date}</span>
                        <h3 className="text-4xl font-black uppercase italic mt-2">{nextRace?.raceName}</h3>
                        <p className="text-slate-400 font-medium uppercase tracking-widest text-sm mt-2">{nextRace?.Circuit?.circuitName}</p>
                      </div>
                      <div className="flex gap-4">
                        <div className="bg-surface-container p-3">
                          <span className="text-[10px] uppercase text-slate-500 block">Laps</span>
                          <span className="font-bold text-xl">53</span>
                        </div>
                        <div className="bg-surface-container p-3">
                          <span className="text-[10px] uppercase text-slate-500 block">Distance</span>
                          <span className="font-bold text-xl">307.4km</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-surface-container p-8 kinetic-clip"
            >
              <div className="flex items-center gap-2 mb-4">
                <span className="material-symbols-outlined text-primary">calendar_month</span>
                <h3 className="font-bold uppercase tracking-wider">Race Calendar</h3>
              </div>
              <div className="space-y-3">
                {races.slice(0, 4).map((race, i) => (
                  <div key={i} className="flex justify-between items-center p-3 bg-surface-container-low hover:bg-surface-container-high transition-colors cursor-pointer">
                    <div className="flex items-center gap-3">
                      <span className="text-primary font-bold text-sm">R{i + 1}</span>
                      <span className="font-bold uppercase text-sm">{race.raceName}</span>
                    </div>
                    <span className="text-slate-500 text-xs">{race.date}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          <div className="mt-12 flex justify-center">
            <button className="bg-surface-container-highest text-on-surface font-headline font-bold uppercase tracking-[0.2em] px-12 py-4 clipped-br hover:bg-primary hover:text-on-primary transition-all duration-300">
              Load Remaining Rounds
            </button>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}