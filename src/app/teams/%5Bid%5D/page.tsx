"use client";

import { useEffect, useState, use } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { fetchConstructorInfo, fetchConstructorResults, fetchDriverStandings, ErgastResponse } from "@/lib/api";
import Link from "next/link";
import { teamLogos, teamPhotos, driverPhotos } from "@/lib/constants";

export default function TeamProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [team, setTeam] = useState<any>(null);
  const [results, setResults] = useState<any[]>([]);
  const [drivers, setDrivers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const [info, res, standings] = await Promise.all([
          fetchConstructorInfo(id),
          fetchConstructorResults(id, 2025),
          fetchDriverStandings(2025)
        ]);
        
        setTeam(info.MRData.ConstructorTable?.Constructors[0]);
        setResults(res.MRData.RaceTable?.Races || []);
        
        // Filter drivers for this team from standings
        const teamDrivers = standings.MRData.StandingsTable?.StandingsLists[0].DriverStandings.filter(
          (ds: any) => ds.Constructors[0].constructorId === id
        );
        setDrivers(teamDrivers || []);
        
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
        <div className="text-primary text-xl font-black uppercase tracking-widest animate-pulse">Scanning Factory Data...</div>
      </div>
    );
  }

  if (!team) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center gap-6">
        <h1 className="text-4xl font-black uppercase italic">Team Not Found</h1>
        <Link href="/teams" className="bg-primary text-background px-8 py-3 font-bold uppercase tracking-widest">Back to Teams</Link>
      </div>
    );
  }

  return (
    <>
      <Navbar />
      <main className="pt-20 min-h-screen pb-32">
        {/* Modern Header Section */}
        <div className="bg-surface-container-low border-b border-primary/20 py-24 relative overflow-hidden h-[500px] flex items-center">
          <div className="absolute inset-0 z-0">
            {teamPhotos[id] && (
              <>
                <div className="absolute inset-0 bg-gradient-to-r from-background via-background/60 to-transparent z-10"></div>
                <img src={teamPhotos[id]} alt={team.name} className="w-full h-full object-cover opacity-30 grayscale" />
              </>
            )}
          </div>
          
          <div className="max-w-[1440px] mx-auto px-6 relative z-10 flex flex-col md:flex-row justify-between items-end w-full gap-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-8"
            >
              <div className="w-32 h-32 bg-white rounded-sm p-4 flex items-center justify-center shrink-0">
                {teamLogos[id] ? (
                  <img src={teamLogos[id]} alt={team.name} className="w-full h-full object-contain" />
                ) : (
                  <span className="material-symbols-outlined text-background text-6xl">directions_car</span>
                )}
              </div>
              <div>
                <span className="text-primary font-black uppercase tracking-[0.3em] text-xs mb-4 block">Constructor Profile</span>
                <h1 className="text-6xl md:text-8xl font-black uppercase italic tracking-tighter leading-none">
                  {team.name}
                </h1>
              <div className="flex items-center gap-6 mt-6">
                <div className="flex flex-col">
                  <span className="text-[10px] text-outline font-bold uppercase tracking-widest">Base</span>
                  <span className="text-lg font-bold uppercase">{team.nationality}</span>
                </div>
                <div className="w-[1px] h-8 bg-outline-variant/30"></div>
                <div className="flex flex-col">
                  <span className="text-[10px] text-outline font-bold uppercase tracking-widest">Status</span>
                  <span className="text-lg font-bold text-primary italic uppercase">Active</span>
                </div>
              </div>
            </motion.div>

            <motion.div 
               initial={{ opacity: 0, scale: 0.9 }}
               animate={{ opacity: 1, scale: 1 }}
               className="bg-surface-container p-8 border-l-4 border-primary min-w-[300px]"
            >
              <div className="flex justify-between items-center mb-4">
                <span className="text-sm font-black uppercase italic">Driver Lineup</span>
                <span className="material-symbols-outlined text-primary">groups</span>
              </div>
              <div className="space-y-4">
                {drivers.map((ds, i) => (
                  <Link key={i} href={`/drivers/${ds.Driver.driverId}`} className="flex items-center gap-4 group hover:bg-surface-container-high p-2 transition-colors">
                    <div className="w-12 h-12 rounded-full overflow-hidden bg-surface-container-highest shrink-0">
                      {driverPhotos[ds.Driver.driverId] ? (
                        <img src={driverPhotos[ds.Driver.driverId]} alt={ds.Driver.familyName} className="w-full h-full object-cover" />
                      ) : (
                        <span className="material-symbols-outlined w-full h-full flex items-center justify-center text-outline">person</span>
                      )}
                    </div>
                    <div className="flex-grow">
                      <p className="font-bold text-on-surface-variant group-hover:text-primary transition-colors uppercase leading-none">
                        {ds.Driver.givenName} {ds.Driver.familyName}
                      </p>
                      <span className="text-[10px] font-black italic opacity-40 group-hover:opacity-100 uppercase tracking-widest text-primary">#{ds.Driver.permanentNumber}</span>
                    </div>
                    <span className="material-symbols-outlined text-outline group-hover:text-primary transition-colors">chevron_right</span>
                  </Link>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        <div className="max-w-[1440px] mx-auto px-6 py-16 space-y-24">
          {/* Stats Grid */}
          <section className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { label: "Constructor Points", value: results.reduce((acc, r) => acc + parseInt(r.Results[0].points) + (r.Results[1] ? parseInt(r.Results[1].points) : 0), 0), icon: "analytics" },
              { label: "Season Wins", value: results.filter(r => r.Results[0].position === "1" || (r.Results[1] && r.Results[1].position === "1")).length, icon: "emoji_events" },
              { label: "Podiums", value: results.filter(r => parseInt(r.Results[0].position) <= 3 || (r.Results[1] && parseInt(r.Results[1].position) <= 3)).length, icon: "workspace_premium" },
              { label: "Fastest Laps", value: results.filter(r => r.Results[0].FastestLap?.rank === "1" || (r.Results[1]?.FastestLap?.rank === "1")).length, icon: "speed" }
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-surface-container p-6 clipped-br"
              >
                <div className="flex justify-between items-start mb-4">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-outline">{stat.label}</p>
                  <span className="material-symbols-outlined text-primary text-sm">{stat.icon}</span>
                </div>
                <p className="text-4xl font-black italic">{stat.value}</p>
              </motion.div>
            ))}
          </section>

          {/* Results Table */}
          <section>
            <div className="flex items-center gap-4 mb-8">
              <h2 className="text-3xl font-black uppercase italic leading-none">Campaign <span className="text-primary-container">History</span></h2>
              <div className="h-[2px] flex-grow bg-outline-variant/20"></div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-surface-container-low text-[10px] font-black uppercase tracking-widest text-outline border-b border-white/5">
                    <th className="px-6 py-4">Round</th>
                    <th className="px-6 py-4">Grand Prix</th>
                    <th className="px-6 py-4 text-center">Driver 1</th>
                    <th className="px-6 py-4 text-center">Driver 2</th>
                    <th className="px-6 py-4 text-right">Total Points</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {results.length > 0 ? results.map((race, i) => {
                    const p1 = parseInt(race.Results[0].points);
                    const p2 = race.Results[1] ? parseInt(race.Results[1].points) : 0;
                    return (
                      <motion.tr 
                        key={i}
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="bg-surface-container/50 hover:bg-surface-container transition-colors group"
                      >
                        <td className="px-6 py-5 font-bold italic text-outline">{race.round}</td>
                        <td className="px-6 py-5 font-bold uppercase group-hover:text-primary transition-colors">{race.raceName}</td>
                        <td className="px-6 py-5 text-center">
                          <span className={`text-xl font-black italic ${race.Results[0].position === "1" ? "text-primary" : ""}`}>P{race.Results[0].position}</span>
                          <p className="text-[8px] font-bold opacity-40 uppercase">{race.Results[0].Driver.code}</p>
                        </td>
                        <td className="px-6 py-5 text-center">
                          {race.Results[1] ? (
                            <>
                              <span className={`text-xl font-black italic ${race.Results[1].position === "1" ? "text-primary" : ""}`}>P{race.Results[1].position}</span>
                              <p className="text-[8px] font-bold opacity-40 uppercase">{race.Results[1].Driver.code}</p>
                            </>
                          ) : <span className="text-outline/30">-</span>}
                        </td>
                        <td className="px-6 py-5 text-right font-black text-xl">+{p1 + p2}</td>
                      </motion.tr>
                    );
                  }) : (
                    <tr>
                      <td colSpan={5} className="px-6 py-12 text-center text-outline uppercase font-bold tracking-widest bg-surface-container/20">Data pending...</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>

          {/* Technical Insight Section */}
          <motion.div 
             initial={{ opacity: 0, scale: 0.95 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             className="relative p-12 bg-surface-container-high border-t-2 border-primary overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-8 opacity-5">
              <span className="material-symbols-outlined text-[200px]" style={{ fontVariationSettings: "'FILL' 1" }}>precision_manufacturing</span>
            </div>
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-4xl font-black uppercase italic mb-4">Technical <span className="text-primary">DNA</span></h3>
                <p className="text-on-surface-variant leading-relaxed text-sm mb-8">
                  {team.name} operations continue to focus on high-efficiency aerodynamic packaging and integrated electronics management. The 2025 chassis features a revolutionary sidepod philosophy aimed at optimizing airflow at high-speed street circuits.
                </p>
                <div className="flex gap-4">
                  <div className="bg-background px-4 py-2 border border-white/10 uppercase text-xs font-bold font-label">Engine: Power Unit v4.0</div>
                  <div className="bg-background px-4 py-2 border border-white/10 uppercase text-xs font-bold font-label">Tires: Pirelli</div>
                </div>
              </div>
              <div className="bg-primary p-1 clipped-br">
                 <div className="bg-background p-6 flex flex-col gap-4">
                    <div className="flex justify-between items-center bg-surface-container p-4">
                      <span className="text-[10px] font-black uppercase tracking-widest text-outline">Factory Location</span>
                      <span className="font-bold">{team.nationality}</span>
                    </div>
                    <div className="flex justify-between items-center bg-surface-container p-4">
                      <span className="text-[10px] font-black uppercase tracking-widest text-outline">Design Philosophy</span>
                      <span className="font-bold">Aggressive Aero</span>
                    </div>
                 </div>
              </div>
            </div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </>
  );
}
