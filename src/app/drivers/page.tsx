"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { fetchDriverStandings, fetchConstructorStandings, ErgastResponse } from "@/lib/api";
import Link from "next/link";
import { driverPhotos, teamLogos } from "@/lib/constants";

interface DriverData {
  position: string;
  points: string;
  wins: string;
  Driver: {
    driverId: string;
    code: string;
    givenName: string;
    familyName: string;
    nationality: string;
    permanentNumber?: string;
  };
  Constructors: { name: string; constructorId: string }[];
}

interface ConstructorData {
  position: string;
  points: string;
  wins: string;
  Constructor: {
    constructorId: string;
    name: string;
    nationality: string;
  };
}

export default function Page() {
  const [driverData, setDriverData] = useState<ErgastResponse | null>(null);
  const [constructorData, setConstructorData] = useState<ErgastResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const [drivers, constructors] = await Promise.all([
          fetchDriverStandings(2025),
          fetchConstructorStandings(2025),
        ]);
        setDriverData(drivers);
        setConstructorData(constructors);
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
      <div className="bg-background min-h-screen">
        <Navbar />
        <main className="pt-32 pb-20 flex items-center justify-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ repeat: Infinity, duration: 1.5, repeatType: "reverse" }}
            className="flex flex-col items-center gap-4"
          >
            <div className="w-16 h-1 bg-primary animate-pulse" />
            <div className="text-primary text-2xl font-black uppercase tracking-[0.2em] italic">Pitwall</div>
            <div className="text-xs text-slate-500 uppercase tracking-widest font-bold">Loading Grid</div>
          </motion.div>
        </main>
        <Footer />
      </div>
    );
  }

  const drivers: DriverData[] = driverData?.MRData?.StandingsTable?.StandingsLists?.[0]?.DriverStandings || [];
  const constructors: ConstructorData[] = constructorData?.MRData?.StandingsTable?.StandingsLists?.[0]?.ConstructorStandings || [];
  const currentYear = new Date().getFullYear();

  const driversByTeam = drivers.reduce((acc, driver) => {
    const teamName = driver.Constructors[0]?.name || "Unknown";
    if (!acc[teamName]) {
      acc[teamName] = [];
    }
    acc[teamName].push(driver);
    return acc;
  }, {} as Record<string, DriverData[]>);

  const top3Drivers = drivers.slice(0, 3);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="bg-background text-on-background">
      <Navbar />
      <main className="pt-24 pb-20">
        {/* Cinematic Hero */}
        <div className="relative h-[40vh] min-h-[400px] flex items-center overflow-hidden mb-16">
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent z-10" />
            <div className="absolute inset-0 bg-primary/10 mix-blend-overlay z-0" />
            <div className="absolute right-0 top-0 w-1/2 h-full hidden lg:block">
              <span className="text-[20rem] font-black italic text-stroke select-none absolute -right-20 -top-20 opacity-20">
                F1
              </span>
            </div>
          </div>

          <div className="max-w-[1440px] mx-auto px-6 relative z-10 w-full">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <span className="inline-block px-3 py-1 bg-primary text-background font-bold text-xs uppercase tracking-widest mb-4">
                The Grid {currentYear}
              </span>
              <h1 className="text-6xl md:text-8xl font-black uppercase italic leading-none mb-6">
                ELITE <br />
                <span className="text-primary">DRIVERS</span>
              </h1>
              <p className="max-w-xl text-slate-400 text-lg">
                Meet the fastest drivers in the world. 20 world-class athletes, one goal: 
                The Formula 1 World Drivers' Championship.
              </p>
            </motion.div>
          </div>
        </div>

        <div className="max-w-[1440px] mx-auto px-6">
          {/* Championship Leaders */}
          <section className="mb-24">
            <div className="flex items-end justify-between mb-12">
              <h2 className="text-3xl font-black uppercase italic flex items-center gap-3">
                <span className="w-12 h-0.5 bg-primary" />
                Champions In Waiting
              </h2>
              <div className="hidden md:block text-xs uppercase tracking-[0.3em] font-bold text-slate-500">
                Positions 1-3
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {top3Drivers.map((driver, i) => (
                <motion.div
                  key={driver.Driver.driverId}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.15, duration: 0.5 }}
                  viewport={{ once: true }}
                  className={`premium-card group relative p-1 ${i === 0 ? "bg-gradient-to-br from-primary to-primary-container" : "bg-white/5"}`}
                >
                  <Link href={`/drivers/${driver.Driver.driverId}`} className="absolute inset-0 z-20" />
                  <div className="bg-surface-container p-8 h-full">
                    {/* Background number */}
                    <span className="absolute -right-4 -bottom-10 text-9xl font-black italic text-white/5 select-none transition-all group-hover:text-primary/10 group-hover:-right-2">
                       {driver.position}
                    </span>

                    <div className="relative z-10 flex flex-col h-full">
                      <div className="flex justify-between items-start mb-8">
                        <div className="relative">
                          <div className={`absolute -inset-2 rounded-full blur-lg opacity-0 group-hover:opacity-100 transition-opacity ${i === 0 ? "bg-primary/50" : "bg-white/20"}`} />
                          <div className="relative w-28 h-28 overflow-hidden rounded-full border-2 border-white/10 group-hover:border-primary transition-colors">
                            {driverPhotos[driver.Driver.driverId] ? (
                              <img
                                src={driverPhotos[driver.Driver.driverId]}
                                alt={`${driver.Driver.givenName} ${driver.Driver.familyName}`}
                                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-110 group-hover:scale-100"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center bg-surface-container-highest">
                                <span className="material-symbols-outlined text-5xl opacity-20">person</span>
                              </div>
                            )}
                          </div>
                        </div>
                        <div className="text-right">
                          <span className="text-5xl font-black italic text-primary">{driver.position}</span>
                          {i === 0 && <div className="text-[10px] bg-primary text-background px-2 py-0.5 font-bold uppercase mt-1">Standings Leader</div>}
                        </div>
                      </div>

                      <div className="flex-1 mb-8">
                        <div className="text-sm font-bold text-slate-500 uppercase tracking-[0.2em] mb-1">{driver.Driver.givenName}</div>
                        <div className="text-4xl font-black uppercase italic leading-tight group-hover:text-primary transition-colors">{driver.Driver.familyName}</div>
                        <div className="flex items-center gap-2 mt-4">
                          <div className="w-6 h-6 rounded-sm overflow-hidden bg-white/10 flex items-center justify-center p-1">
                            {teamLogos[driver.Constructors[0]?.constructorId] && (
                              <img src={teamLogos[driver.Constructors[0]?.constructorId]} alt="" className="w-full h-full object-contain" />
                            )}
                          </div>
                          <span className="text-xs font-bold uppercase tracking-widest">{driver.Constructors[0]?.name}</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-4 border-t border-white/5 pt-6 relative overflow-hidden">
                        <div>
                          <div className="text-2xl font-black">{driver.points}</div>
                          <div className="text-[8px] uppercase tracking-widest text-slate-500">Points</div>
                        </div>
                        <div>
                          <div className="text-2xl font-black">{driver.wins}</div>
                          <div className="text-[8px] uppercase tracking-widest text-slate-500">Wins</div>
                        </div>
                        <div>
                          <div className="text-2xl font-black italic text-primary">#{driver.Driver.code}</div>
                          <div className="text-[8px] uppercase tracking-widest text-slate-500">Code</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Full Grid by Team */}
          <section>
            <div className="flex items-end justify-between mb-12">
              <h2 className="text-3xl font-black uppercase italic flex items-center gap-3">
                <span className="w-12 h-0.5 bg-primary" />
                The Lineup
              </h2>
            </div>
            
            <motion.div 
               variants={containerVariants}
               initial="hidden"
               whileInView="visible"
               viewport={{ once: true }}
               className="space-y-12"
            >
              {constructors.map((team, teamIndex) => {
                const teamDrivers = driversByTeam[team.Constructor.name] || [];
                if (teamDrivers.length === 0) return null;
                
                return (
                  <motion.div
                    key={team.Constructor.constructorId}
                    variants={itemVariants}
                    className="group"
                  >
                    <div className="flex flex-col lg:flex-row gap-8">
                      <div className="lg:w-1/3">
                        <div className="sticky top-32">
                          <div className="flex items-center gap-6 mb-4">
                            <span className="text-5xl font-black italic text-primary/30 group-hover:text-primary transition-colors">0{team.position}</span>
                            <div className="w-16 h-16 glass-surface p-3 flex items-center justify-center rounded-lg group-hover:scale-110 transition-transform bg-white">
                                {teamLogos[team.Constructor.constructorId] ? (
                                  <img src={teamLogos[team.Constructor.constructorId]} alt={team.Constructor.name} className="w-full h-full object-contain" />
                                ) : (
                                  <span className="material-symbols-outlined text-background">directions_car</span>
                                )}
                            </div>
                          </div>
                          <h3 className="text-3xl font-black uppercase italic mb-2 tracking-tight group-hover:translate-x-2 transition-transform">
                            <Link href={`/teams/${team.Constructor.constructorId}`} className="hover:text-primary transition-colors">
                              {team.Constructor.name}
                            </Link>
                          </h3>
                          <div className="flex items-center gap-3">
                              <span className="text-xs px-2 py-0.5 bg-surface-variant font-bold text-slate-300 uppercase tracking-widest">{team.Constructor.nationality}</span>
                              <span className="text-slate-500 font-bold text-xs uppercase">{team.points} Season Points</span>
                          </div>
                        </div>
                      </div>

                      <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-6">
                        {teamDrivers.map((driver, i) => (
                          <motion.div
                            key={driver.Driver.driverId}
                            whileHover={{ y: -5 }}
                            className="bg-surface-container-high/50 backdrop-blur-sm border border-white/5 p-6 hover:border-primary/50 transition-all cursor-pointer relative overflow-hidden group/driver"
                          >
                            <Link href={`/drivers/${driver.Driver.driverId}`} className="absolute inset-0 z-10" />
                            
                            <div className="relative z-0 opacity-10 absolute -right-2 -bottom-2 text-6xl font-black italic select-none group-hover/driver:opacity-20 group-hover/driver:text-primary transition-all">
                                {driver.Driver.code}
                            </div>

                            <div className="flex items-center gap-6 relative z-10">
                              <div className="w-16 h-16 rounded-full overflow-hidden border border-white/10 group-hover/driver:border-primary transition-colors">
                                {driverPhotos[driver.Driver.driverId] ? (
                                  <img src={driverPhotos[driver.Driver.driverId]} alt="" className="w-full h-full object-cover grayscale group-hover/driver:grayscale-0 transition-all" />
                                ) : (
                                  <div className="w-full h-full flex items-center justify-center bg-surface-container-highest">
                                    <span className="material-symbols-outlined text-xl opacity-20">person</span>
                                  </div>
                                )}
                              </div>
                              <div className="flex-1">
                                <div className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mb-0.5">P{driver.position}</div>
                                <div className="text-xl font-bold uppercase">{driver.Driver.givenName} <span className="font-black italic">{driver.Driver.familyName}</span></div>
                              </div>
                              <div className="text-right">
                                <div className="text-xl font-black leading-none">{driver.points}</div>
                                <div className="text-[8px] uppercase tracking-widest text-slate-500">PTS</div>
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                    {teamIndex < constructors.length - 1 && <div className="h-px w-full bg-white/5 mt-12" />}
                  </motion.div>
                );
              })}
            </motion.div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}