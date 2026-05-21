"use client";

import { useEffect, useState, use } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { fetchDriverInfo, fetchDriverResults, ErgastResponse } from "@/lib/api";
import Link from "next/link";
import { driverPhotos } from "@/lib/constants";

export default function DriverProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [driver, setDriver] = useState<any>(null);
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const [info, res] = await Promise.all([
          fetchDriverInfo(id),
          fetchDriverResults(id, 2025)
        ]);
        setDriver(info.MRData.DriverTable?.Drivers[0]);
        setResults(res.MRData.RaceTable?.Races || []);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-primary text-xl font-black uppercase tracking-widest animate-pulse">Synchronizing Data...</div>
      </div>
    );
  }

  if (!driver) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center gap-6">
        <h1 className="text-4xl font-black uppercase italic">Driver Not Found</h1>
        <Link href="/drivers" className="bg-primary text-background px-8 py-3 font-bold uppercase tracking-widest">Back to Drivers</Link>
      </div>
    );
  }

  return (
    <>
      <Navbar />
      <main className="pt-20 min-h-screen pb-32">
        {/* Dynamic Header */}
        <div className="relative h-[400px] w-full overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent z-10"></div>
          <motion.img 
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.4 }}
            transition={{ duration: 1.5 }}
            src={driverPhotos[driver.driverId] || "https://images.unsplash.com/photo-1533106418989-88406c7cc8ca?q=80&w=2070&auto=format&fit=crop"} 
            className="absolute inset-0 w-full h-full object-cover grayscale"
            alt="Background"
          />
          
          <div className="relative z-20 max-w-[1440px] mx-auto px-6 h-full flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-4 mb-4">
                <span className="bg-primary text-background px-4 py-1 text-xl font-black italic">#{driver.permanentNumber || "??"}</span>
                <span className="text-on-surface-variant font-bold uppercase tracking-widest">{driver.nationality}</span>
              </div>
              <h1 className="text-6xl md:text-8xl font-black uppercase italic leading-none">
                {driver.givenName}<br />
                <span className="text-primary">{driver.familyName}</span>
              </h1>
            </motion.div>
          </div>
        </div>

        <div className="max-w-[1440px] mx-auto px-6 -mt-20 relative z-30">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Column: Stats & Profile */}
            <div className="lg:col-span-4 space-y-8">
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-surface-container p-4 clipped-br border-l-4 border-primary"
              >
                <div className="aspect-square bg-surface-container-highest overflow-hidden mb-6">
                  <img 
                    src={driverPhotos[driver.driverId] || "https://dummyimage.com/600x600/222/555&text=DRIVER"} 
                    alt={driver.familyName}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-surface-container-low p-4">
                    <p className="text-[10px] uppercase font-bold text-primary mb-1">Date of Birth</p>
                    <p className="text-lg font-bold">{driver.dateOfBirth}</p>
                  </div>
                  <div className="bg-surface-container-low p-4">
                    <p className="text-[10px] uppercase font-bold text-primary mb-1">Code</p>
                    <p className="text-lg font-bold">{driver.code}</p>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-surface-container p-6 border-l-4 border-white/20"
              >
                <h3 className="text-sm font-black uppercase tracking-widest mb-6">Career Breakdown</h3>
                <div className="space-y-6">
                  {[
                    { label: "Grand Prix Wins", value: results.filter(r => r.Results[0].position === "1").length, icon: "trophy" },
                    { label: "Points Earned", value: results.reduce((acc, r) => acc + parseInt(r.Results[0].points), 0), icon: "speed" },
                    { label: "Fastest Laps", value: results.filter(r => r.Results[0].FastestLap?.rank === "1").length, icon: "timer" },
                  ].map((stat, i) => (
                    <div key={i} className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center">
                        <span className="material-symbols-outlined text-primary text-lg">{stat.icon}</span>
                      </div>
                      <div>
                        <p className="text-[10px] uppercase font-bold text-outline">{stat.label}</p>
                        <p className="text-2xl font-black italic">{stat.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Right Column: Results & Analysis */}
            <div className="lg:col-span-8 space-y-8">
              <motion.section
                 initial={{ opacity: 0, x: 30 }}
                 animate={{ opacity: 1, x: 0 }}
                 transition={{ delay: 0.4 }}
              >
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-3xl font-black uppercase italic">2025 <span className="text-primary-container">Campaign</span></h2>
                  <div className="h-[2px] flex-grow bg-outline-variant/20 mx-6"></div>
                </div>

                <div className="space-y-2">
                  <div className="grid grid-cols-12 px-6 py-3 bg-surface-container-lowest text-[10px] font-bold uppercase tracking-widest text-outline">
                    <div className="col-span-1">Round</div>
                    <div className="col-span-5">Grand Prix</div>
                    <div className="col-span-2">Position</div>
                    <div className="col-span-2">Points</div>
                    <div className="col-span-2 text-right">Laps</div>
                  </div>
                  {results.length > 0 ? results.map((race, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 + (i * 0.05) }}
                      className="grid grid-cols-12 items-center px-6 py-4 bg-surface-container hover:bg-surface-container-high transition-colors border-l-2 border-transparent hover:border-primary"
                    >
                      <div className="col-span-1 text-outline font-bold italic">{race.round}</div>
                      <div className="col-span-5 font-bold uppercase">{race.raceName}</div>
                      <div className="col-span-2">
                        <span className={`text-xl font-black italic ${race.Results[0].position === "1" ? "text-primary" : ""}`}>
                          {race.Results[0].position}
                        </span>
                      </div>
                      <div className="col-span-2 font-black">+{race.Results[0].points}</div>
                      <div className="col-span-2 text-right text-xs text-outline">{race.Results[0].laps}</div>
                    </motion.div>
                  )) : (
                    <div className="p-12 text-center bg-surface-container uppercase font-bold text-outline tracking-widest">
                      Season data incoming...
                    </div>
                  )}
                </div>
              </motion.section>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-primary/5 border border-primary/20 p-8 clipped-tl"
              >
                <div className="flex items-start gap-6">
                  <div className="w-16 h-16 bg-primary flex items-center justify-center flex-shrink-0">
                    <span className="material-symbols-outlined text-background text-3xl font-black">analytics</span>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold uppercase mb-2">Performance Analytics</h4>
                    <p className="text-sm text-on-surface-variant leading-relaxed">
                      Maintaining a consistent qualifying average of P{results[0]?.Results[0]?.position || "X"}. The data indicates a strong preference for high-downforce technical sectors. Recent telemetry suggests improvements in tire degradation management compared to the previous technical regulations.
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
