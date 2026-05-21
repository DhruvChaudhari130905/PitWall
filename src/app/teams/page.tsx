"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { fetchConstructorStandings, ErgastResponse } from "@/lib/api";
import Link from "next/link";
import { teamLogos } from "@/lib/constants";

export default function Page() {
  const [standingsData, setStandingsData] = useState<ErgastResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const standings = await fetchConstructorStandings(2025);
        setStandingsData(standings);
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
            <div className="text-xs text-slate-500 uppercase tracking-widest font-bold">Constructing Grid</div>
          </motion.div>
        </main>
        <Footer />
      </div>
    );
  }

  const constructorStandings = standingsData?.MRData?.StandingsTable?.StandingsLists?.[0]?.ConstructorStandings || [];
  const currentYear = new Date().getFullYear();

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
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="bg-background text-on-background">
      <Navbar />
      <main className="pt-24 pb-20">
        {/* Epic Hero Section */}
        <div className="relative h-[50vh] min-h-[500px] flex items-center overflow-hidden mb-16">
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,180,168,0.1)_0%,transparent_70%)] z-0" />
            <div className="absolute left-0 bottom-0 w-full h-full opacity-5 pointer-events-none select-none overflow-hidden">
               <div className="text-[30rem] font-black italic text-white whitespace-nowrap -ml-20 -mb-20">CONSTRUCTORS</div>
            </div>
          </div>

          <div className="max-w-[1440px] mx-auto px-6 relative z-10 w-full">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-0.5 bg-primary" />
                <span className="text-sm font-black uppercase tracking-[0.4em] text-primary">The Engineering Elite</span>
              </div>
              <h1 className="text-7xl md:text-9xl font-black uppercase italic leading-none mb-8">
                TEAM <br />
                <span className="text-primary text-stroke-sm">MASTERS</span>
              </h1>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl">
                <div>
                   <div className="text-4xl font-black italic">{constructorStandings.length}</div>
                   <div className="text-xs text-slate-500 uppercase font-bold tracking-widest">Active Constructors</div>
                </div>
                <div>
                   <div className="text-4xl font-black italic">{currentYear}</div>
                   <div className="text-xs text-slate-500 uppercase font-bold tracking-widest">Championship Year</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="max-w-[1440px] mx-auto px-6">
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {constructorStandings.map((team, i) => (
              <motion.div
                key={team.Constructor.constructorId}
                variants={itemVariants}
                whileHover={{ y: -10 }}
                className="premium-card group bg-surface-container/50 backdrop-blur-sm border border-white/5 p-8 flex flex-col h-full"
              >
                <Link href={`/teams/${team.Constructor.constructorId}`} title={`View ${team.Constructor.name} details`} className="absolute inset-0 z-20" />
                
                {/* Pos background */}
                <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none group-hover:opacity-10 transition-opacity">
                   <div className="text-8xl font-black italic">{team.position}</div>
                </div>

                <div className="flex items-center justify-between mb-12">
                  <div className="relative group-hover:scale-110 transition-transform duration-500">
                    <div className="absolute -inset-4 bg-primary/20 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="relative w-20 h-20 bg-white p-4 rounded-xl flex items-center justify-center group-hover:rotate-3 transition-transform shadow-xl">
                      {teamLogos[team.Constructor.constructorId] ? (
                        <img src={teamLogos[team.Constructor.constructorId]} alt={team.Constructor.name} className="w-full h-full object-contain" />
                      ) : (
                        <span className="material-symbols-outlined text-background text-4xl">directions_car</span>
                      )}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-4xl font-black italic text-primary leading-none mb-1">P{team.position}</div>
                    {i < 3 && (
                      <div className="flex items-center gap-1 justify-end text-primary">
                        <span className="material-symbols-outlined text-sm">emoji_events</span>
                        <span className="text-[10px] font-black uppercase">Top contender</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex-1 mb-8">
                  <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">{team.Constructor.nationality} Base</div>
                  <h3 className="text-3xl font-black uppercase italic tracking-tighter leading-none group-hover:text-primary transition-colors">
                    {team.Constructor.name}
                  </h3>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div className="glass-surface p-4 text-center rounded-lg border border-white/5 group-hover:border-primary/20 transition-colors">
                    <div className="text-2xl font-black italic">{team.points}</div>
                    <div className="text-[8px] uppercase tracking-[0.2em] font-bold text-slate-500 mt-1">Pts</div>
                  </div>
                  <div className="glass-surface p-4 text-center rounded-lg border border-white/5 group-hover:border-primary/20 transition-colors">
                    <div className="text-2xl font-black italic">{team.wins}</div>
                    <div className="text-[8px] uppercase tracking-[0.2em] font-bold text-slate-500 mt-1">Wins</div>
                  </div>
                  <div className="glass-surface p-4 text-center rounded-lg border border-white/5 group-hover:border-primary/20 transition-colors">
                    <div className="text-2xl font-black italic">{parseInt(team.points) > 0 ? Math.floor(parseInt(team.points) / 20) : 0}</div>
                    <div className="text-[8px] uppercase tracking-[0.2em] font-bold text-slate-500 mt-1">Podiums</div>
                  </div>
                </div>

                <div className="mt-8 flex items-center justify-between">
                  <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Championship Status</span>
                  <div className="flex gap-1">
                     {[...Array(5)].map((_, idx) => (
                       <div key={idx} className={`w-3 h-1 ${idx < (5 - i/2) ? 'bg-primary' : 'bg-white/5'}`} />
                     ))}
                  </div>
                </div>

                {/* Hover progress bar */}
                <div className="absolute bottom-0 left-0 h-1 bg-primary w-0 group-hover:w-full transition-all duration-700" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
}