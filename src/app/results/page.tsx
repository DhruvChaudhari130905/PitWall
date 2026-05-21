"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { fetchRaceResults, ErgastResponse } from "@/lib/api";

export default function Page() {
  const [data, setData] = useState<ErgastResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const result = await fetchRaceResults(2025);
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
  const latestRace = races[races.length - 1];
  const results = latestRace?.Results || [];

  return (
    <>
      <Navbar />
      <main className="pt-32 pb-20 min-h-screen">
        <div className="max-w-[1440px] mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-8 bg-primary/10 border-l-4 border-primary px-4 py-3 flex items-center justify-between"
          >
            <div className="flex items-center gap-4">
              <div className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
              </div>
              <div className="flex flex-col">
                <span className="font-['Rubik'] text-xs font-black uppercase tracking-widest text-primary">FP1 LIVE SESSION</span>
                <span className="text-[10px] text-slate-400 font-mono uppercase">JAPANESE GRAND PRIX - TRACK TEMP: 32C - HUMIDITY: 45%</span>
              </div>
            </div>
            <button className="bg-primary text-white px-4 py-1.5 text-[10px] font-black tracking-widest uppercase hover:bg-primary/90 transition-colors kinetic-chip">
              Switch to Telemetry
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
          >
            <div>
              <h1 className="text-5xl md:text-7xl font-['Rubik'] font-black uppercase tracking-tighter italic text-white leading-none">
                2025 Race Results
              </h1>
              <p className="font-['Rubik'] text-sm uppercase tracking-[0.3em] text-primary-container mt-4 font-bold">Kinetic Precision Telemetry Feed</p>
            </div>
            <div className="relative group">
              <div className="bg-surface-container border-b-2 border-primary-container px-6 py-3 flex items-center gap-8 cursor-pointer hover:bg-surface-container-high transition-colors">
                <span className="font-['Rubik'] font-bold text-lg">SEASON: 2025</span>
                <span className="material-symbols-outlined">expand_more</span>
              </div>
            </div>
          </motion.div>

          <section className="bg-surface-container-lowest kinetic-clip p-1">
            <div className="bg-surface-container p-8">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-4">
                  <span className="text-5xl font-['Rubik'] font-black italic text-primary">Q3</span>
                  <div>
                    <h3 className="font-['Rubik'] font-bold text-2xl uppercase">Final Qualifying</h3>
                    <p className="text-xs uppercase tracking-widest text-slate-500">Lap Times</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[10px] uppercase tracking-widest text-slate-500">Weather</p>
                  <p className="font-bold">DRY 24C</p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="grid grid-cols-12 gap-4 py-3 text-[10px] uppercase tracking-widest text-slate-500 border-b border-white/10">
                  <div className="col-span-1">Pos</div>
                  <div className="col-span-4">Driver</div>
                  <div className="col-span-3">Team</div>
                  <div className="col-span-2 text-right">Time</div>
                  <div className="col-span-2 text-right">Gap</div>
                </div>

                {results.slice(0, 5).map((driver, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + i * 0.1 }}
                    className="grid grid-cols-12 gap-4 py-4 items-center hover:bg-surface-container-high transition-colors cursor-pointer"
                  >
                    <div className="col-span-1">
                      <span className={`text-2xl font-black italic ${i === 0 ? 'text-primary' : ''}`}>{driver.position}</span>
                    </div>
                    <div className="col-span-4 font-bold uppercase">{driver.Driver.givenName[0]}. {driver.Driver.familyName}</div>
                    <div className="col-span-3 text-slate-400 uppercase text-sm">{driver.Constructor.name}</div>
                    <div className="col-span-2 text-right font-mono">{driver.Time?.time || '--'}</div>
                    <div className="col-span-2 text-right text-slate-500">{i === 0 ? '-' : `+${i * 0.1}s`}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-surface-container p-6"
            >
              <div className="flex items-center gap-2 mb-4">
                <span className="material-symbols-outlined text-primary">local_gas_station</span>
                <h3 className="font-bold uppercase">Tire Strategy</h3>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-400">Soft</span>
                  <span className="font-bold">12 laps avg</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-400">Medium</span>
                  <span className="font-bold">22 laps avg</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-400">Hard</span>
                  <span className="font-bold">32 laps avg</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-surface-container p-6"
            >
              <div className="flex items-center gap-2 mb-4">
                <span className="material-symbols-outlined text-primary">speed</span>
                <h3 className="font-bold uppercase">Top Speed</h3>
              </div>
              <div className="text-4xl font-black mb-2">328<span className="text-sm font-normal">km/h</span></div>
              <p className="text-xs text-slate-500">Verstappen, Turn 15</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-surface-container p-6"
            >
              <div className="flex items-center gap-2 mb-4">
                <span className="material-symbols-outlined text-primary-container">timer</span>
                <h3 className="font-bold uppercase">Next Event</h3>
              </div>
              <div>
                <div className="font-bold uppercase text-sm leading-tight">Suzuka, Japan</div>
                <div className="text-primary font-mono text-xs mt-1">IN 12D 04H 21M</div>
              </div>
            </motion.div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}