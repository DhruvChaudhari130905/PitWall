"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { fetchDriverStandings, fetchConstructorStandings, ErgastResponse } from "@/lib/api";
import Link from "next/link";
import { driverPhotos, teamLogos } from "@/lib/constants";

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
      <>
        <Navbar />
        <main className="pt-32 pb-20 min-h-screen flex items-center justify-center">
          <div className="text-primary text-xl font-bold uppercase tracking-widest">Loading...</div>
        </main>
        <Footer />
      </>
    );
  }

  const driverStandings = driverData?.MRData?.StandingsTable?.StandingsLists?.[0]?.DriverStandings || [];
  const constructorStandings = constructorData?.MRData?.StandingsTable?.StandingsLists?.[0]?.ConstructorStandings || [];
  const season = driverData?.MRData?.StandingsTable?.StandingsLists?.[0]?.season || 2025;
  const round = driverData?.MRData?.StandingsTable?.StandingsLists?.[0]?.round || '1';

  return (
    <>
      <Navbar />
      <main className="pt-32 pb-20 min-h-screen">
        <div className="max-w-[1440px] mx-auto px-6">
          <div className="space-y-2">
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-6xl md:text-8xl font-black uppercase italic tracking-tighter leading-none font-headline text-on-surface"
            >
              Championship<br /><span className="text-primary-container">Standings</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-secondary font-label uppercase tracking-widest text-sm"
            >
              {season} FIA Formula One World Championship - Round {round} / 24
            </motion.p>
          </div>
          <div className="flex p-1 bg-surface-container-low clipped-corner-br border border-outline-variant/10 mt-8">
            <button className="px-8 py-3 bg-primary-container text-on-primary font-headline font-bold uppercase tracking-tight clipped-corner-tl">
              Drivers
            </button>
            <button className="px-8 py-3 text-secondary font-headline font-bold uppercase tracking-tight hover:text-on-surface transition-colors">
              Constructors
            </button>
          </div>

          <div className="space-y-2 mt-12">

            <div className="grid grid-cols-12 gap-4 px-6 py-4 bg-surface-container-lowest text-[10px] font-label font-bold uppercase tracking-[0.2em] text-outline">
              <div className="col-span-1">Pos</div>
              <div className="col-span-1 text-center">Chg</div>
              <div className="col-span-4">Driver / Team</div>
              <div className="col-span-2 text-right">Points</div>
              <div className="col-span-1 text-center">Wins</div>
              <div className="col-span-1 text-center">Podiums</div>
              <div className="col-span-2 text-right">Gap</div>
            </div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="group relative grid grid-cols-12 items-center gap-4 px-6 py-5 bg-surface-container hover:bg-surface-container-high transition-all duration-200 cursor-pointer"
            >
              <Link href={`/drivers/${driverStandings[0]?.Driver?.driverId}`} className="absolute inset-0 z-10" />
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#3671C6]"></div> 
              <div className="col-span-1 flex items-baseline gap-1">
<span className="text-4xl font-black font-headline italic leading-none">0{driverStandings[0]?.position || '1'}</span>
              </div>
              <div className="col-span-1 flex justify-center">
                <span className="material-symbols-outlined text-outline-variant text-sm">horizontal_rule</span>
              </div>
              <div className="col-span-4 flex items-center gap-4">
                <div className="relative w-12 h-12 overflow-hidden bg-surface-container-highest clipped-corner-br flex items-center justify-center">
                  {driverPhotos[driverStandings[0]?.Driver?.driverId] ? (
                    <img src={driverPhotos[driverStandings[0]?.Driver?.driverId]} alt={driverStandings[0]?.Driver?.familyName} className="w-full h-full object-cover" />
                  ) : (
                    <span className="material-symbols-outlined text-2xl">person</span>
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-headline font-bold text-xl uppercase tracking-tighter">{driverStandings[0]?.Driver?.givenName} {driverStandings[0]?.Driver?.familyName}</span>
                    <span className="text-xs px-1.5 py-0.5 bg-surface-variant text-on-surface-variant font-bold">{driverStandings[0]?.Driver?.nationality}</span>
                  </div>
                  <div className="text-[10px] font-label uppercase tracking-widest text-outline">{driverStandings[0]?.Constructors?.[0]?.name}</div>
                </div>
              </div>
              <div className="col-span-2 text-right">
                <span className="font-headline font-black text-2xl">{driverStandings[0]?.points || '0'}</span>
              </div>
              <div className="col-span-1 text-center">
                <span className="font-headline font-bold text-xl">{driverStandings[0]?.wins || '0'}</span>
              </div>
              <div className="col-span-1 text-center">
                <span className="font-headline font-bold text-xl">0</span>
              </div>
              <div className="col-span-2 text-right">
                <span className="text-xl font-headline font-black text-primary">-</span>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="group relative grid grid-cols-12 items-center gap-4 px-6 py-5 bg-surface-container-low hover:bg-surface-container transition-all duration-200 cursor-pointer"
            >
              <Link href={`/drivers/${driverStandings[1]?.Driver?.driverId}`} className="absolute inset-0 z-10" />
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#E8BE45]"></div> 
              <div className="col-span-1 flex items-baseline gap-1">
                <span className="text-4xl font-black font-headline italic leading-none">0{driverStandings[1]?.position || '2'}</span>
              </div>
              <div className="col-span-1 flex justify-center">
                <span className="material-symbols-outlined text-outline-variant text-sm">horizontal_rule</span>
              </div>
              <div className="col-span-4 flex items-center gap-4">
                <div className="relative w-12 h-12 overflow-hidden bg-surface-container-highest clipped-corner-br flex items-center justify-center">
                  {driverPhotos[driverStandings[1]?.Driver?.driverId] ? (
                    <img src={driverPhotos[driverStandings[1]?.Driver?.driverId]} alt={driverStandings[1]?.Driver?.familyName} className="w-full h-full object-cover" />
                  ) : (
                    <span className="material-symbols-outlined text-2xl">person</span>
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-headline font-bold text-xl uppercase tracking-tighter">{driverStandings[1]?.Driver?.givenName} {driverStandings[1]?.Driver?.familyName}</span>
                    <span className="text-xs px-1.5 py-0.5 bg-surface-variant text-on-surface-variant font-bold">{driverStandings[1]?.Driver?.nationality}</span>
                  </div>
                  <div className="text-[10px] font-label uppercase tracking-widest text-outline">{driverStandings[1]?.Constructors?.[0]?.name}</div>
                </div>
              </div>
              <div className="col-span-2 text-right">
                <span className="font-headline font-black text-2xl">{driverStandings[1]?.points || '0'}</span>
              </div>
              <div className="col-span-1 text-center">
                <span className="font-headline font-bold text-xl">{driverStandings[1]?.wins || '0'}</span>
              </div>
              <div className="col-span-1 text-center">
                <span className="font-headline font-bold text-xl">0</span>
              </div>
              <div className="col-span-2 text-right">
                <span className="text-xl font-headline font-black text-on-surface">-{driverStandings[0] && driverStandings[1] ? parseInt(driverStandings[0]?.points || '0') - parseInt(driverStandings[1]?.points || '0') : 0}</span>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="group relative grid grid-cols-12 items-center gap-4 px-6 py-5 bg-surface-container-low hover:bg-surface-container transition-all duration-200 cursor-pointer"
            >
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#E8BE45]"></div> 
              <div className="col-span-1 flex items-baseline gap-1">
                <span className="text-4xl font-black font-headline italic leading-none">02</span>
              </div>
              <div className="col-span-1 flex justify-center">
                <span className="material-symbols-outlined text-outline-variant text-sm">horizontal_rule</span>
              </div>
              <div className="col-span-4 flex items-center gap-4">
                <div className="relative w-12 h-12 overflow-hidden bg-surface-container-highest clipped-corner-br">
                  <img className="w-full h-full object-cover opacity-80" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBx69s5OevtypWXrTASVIBf8Wh2hAeA74zzZ-4XT95Q0n-xVI4U5rq1hztnhozQj355ee8oEDc6slor5_6ufEZknyzypiHayGxJLU9keFPI1enC_CJTuC2_63_qqsLz_1u68PIk0xGM47hBBaaOiy0qGLbGrRry5YxwdCHG8OBAM3bxrn70NtXKt5apw3DuAp3u9iFhzHFwvvuiBYI5La9gnbi8NfvEu347boXLApH50NssCDv2tLdilA_ig4PvBLVc6Q4ftQMD-OxA" alt="Driver portrait" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-headline font-bold text-xl uppercase tracking-tighter">Lando Norris</span>
                    <span className="text-xs px-1.5 py-0.5 bg-surface-variant text-on-surface-variant font-bold">GBR</span>
                  </div>
                  <div className="text-[10px] font-label uppercase tracking-widest text-outline">McLaren F1 Team</div>
                </div>
              </div>
              <div className="col-span-2 text-right">
                <span className="font-headline font-black text-2xl">292</span>
              </div>
              <div className="col-span-1 text-center">
                <span className="font-headline font-bold text-xl">4</span>
              </div>
              <div className="col-span-1 text-center">
                <span className="font-headline font-bold text-xl">11</span>
              </div>
              <div className="col-span-2 text-right">
                <span className="text-xl font-headline font-black text-on-surface">-72</span>
              </div>
            </motion.div>
          </div>

          <div className="mt-16">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="bg-surface-container p-8"
              >
                <div className="flex items-center gap-2 mb-6">
                  <span className="material-symbols-outlined text-primary">emoji_events</span>
                  <h3 className="font-headline font-black uppercase tracking-wider">Top Drivers</h3>
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="font-bold uppercase">1. {driverStandings[0]?.Driver?.familyName}</span>
                    <span className="font-headline font-black text-2xl">{driverStandings[0]?.points || '0'}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-bold uppercase">2. {driverStandings[1]?.Driver?.familyName}</span>
                    <span className="font-headline font-black">{driverStandings[1]?.points || '0'}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-bold uppercase">3. {driverStandings[2]?.Driver?.familyName}</span>
                    <span className="font-headline font-black">{driverStandings[2]?.points || '0'}</span>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="bg-surface-container p-8"
              >
                <div className="flex items-center gap-2 mb-6">
                  <span className="material-symbols-outlined text-primary">groups</span>
                  <h3 className="font-headline font-black uppercase tracking-wider">Top Constructors</h3>
                </div>
                <div className="space-y-4">
                   <div className="flex justify-between items-center group cursor-pointer">
                     <span className="font-bold uppercase group-hover:text-primary transition-colors">
                       <Link href={`/teams/${constructorStandings[0]?.Constructor?.constructorId}`}>1. {constructorStandings[0]?.Constructor?.name}</Link>
                     </span>
                     <span className="font-headline font-black text-2xl">{constructorStandings[0]?.points || '0'}</span>
                   </div>
                   <div className="flex justify-between items-center group cursor-pointer">
                     <span className="font-bold uppercase group-hover:text-primary transition-colors">
                       <Link href={`/teams/${constructorStandings[1]?.Constructor?.constructorId}`}>2. {constructorStandings[1]?.Constructor?.name}</Link>
                     </span>
                     <span className="font-headline font-black">{constructorStandings[1]?.points || '0'}</span>
                   </div>
                   <div className="flex justify-between items-center group cursor-pointer">
                     <span className="font-bold uppercase group-hover:text-primary transition-colors">
                       <Link href={`/teams/${constructorStandings[2]?.Constructor?.constructorId}`}>3. {constructorStandings[2]?.Constructor?.name}</Link>
                     </span>
                     <span className="font-headline font-black">{constructorStandings[2]?.points || '0'}</span>
                   </div>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.7 }}
                className="bg-surface-container p-8"
              >
                <div className="flex items-center gap-2 mb-6">
                  <span className="material-symbols-outlined text-primary">speed</span>
                  <h3 className="font-headline font-black uppercase tracking-wider">Fastest Laps</h3>
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="font-bold uppercase">1. Verstappen</span>
                    <span className="font-headline font-black text-primary">1:32.451</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-bold uppercase">2. Norris</span>
                    <span className="font-headline font-black">1:32.521</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-bold uppercase">3. Leclerc</span>
                    <span className="font-headline font-black">1:32.698</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
          <p className="mt-4 text-[9px] font-medium text-outline uppercase tracking-wider italic">Calculated based on current Lap 42/71 positions</p>
        </div>
      </main>
      <Footer />
    </>
  );
}