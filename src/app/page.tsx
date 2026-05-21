"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { driverPhotos, teamLogos } from "@/lib/constants";

const fadeInUp = {
  initial: { opacity: 0, y: 100 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3
    }
  }
};

const itemVariant = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }
};

const cardVariant = {
  initial: { opacity: 0, x: 100 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 1, ease: [0.25, 0.1, 0.25, 1] }
};

export default function Home() {
  return (
    <>
      <Navbar />
      
      {/* Hero Section */}
      <header className="relative h-screen w-full overflow-hidden flex items-center pt-20">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline 
          className="absolute top-0 left-0 min-w-full min-h-full object-cover scale-110"
        >
          <source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260227_042027_c4b2f2ea-1c7c-4d6e-9e3d-81a78063703f.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/50"></div>
        
        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-8 items-end pb-24 h-full">
          <motion.div 
            className="md:col-span-8 flex flex-col items-start gap-4"
            variants={staggerContainer}
            initial="initial"
            animate="animate"
          >
            <motion.div variants={itemVariant} className="flex items-center gap-4 bg-surface-container/60 backdrop-blur-md p-2 pr-6 border-l-4 border-primary">
              <span className="material-symbols-outlined text-primary">flag</span>
              <span className="font-label text-sm uppercase tracking-[0.2em] font-bold">Next Race: Saudi Arabian Grand Prix</span>
            </motion.div>
            <motion.h1 variants={itemVariant} className="text-6xl md:text-8xl font-headline font-black uppercase tracking-tighter leading-none text-white">
              JEDDAH <br/> <span className="text-primary italic">CORNICHE</span>
            </motion.h1>
            
            <motion.div variants={itemVariant} className="flex flex-wrap gap-12 mt-6">
              <div className="flex flex-col">
                <span className="font-label text-[10px] text-primary uppercase tracking-widest font-bold">Dates</span>
                <span className="text-2xl font-headline font-bold text-white">MARCH 07-09, 2025</span>
              </div>
              <div className="flex flex-col">
                <span className="font-label text-[10px] text-primary uppercase tracking-widest font-bold">Track Distance</span>
                <span className="text-2xl font-headline font-bold text-white">6.174 KM</span>
              </div>
            </motion.div>

            <motion.div variants={itemVariant} className="flex gap-6 mb-4 items-center bg-black/40 backdrop-blur-sm p-4 border-l-2 border-primary">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-[10px] font-black text-white uppercase tracking-widest">Live Track Status</span>
              </div>
              <div className="h-4 w-[1px] bg-white/20"></div>
              <div className="flex gap-4">
                <div className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-xs text-primary">thermostat</span>
                  <span className="text-xs font-bold text-white">AIR: 24°C</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-xs text-primary">tire_repair</span>
                  <span className="text-xs font-bold text-white">TRACK: 31°C</span>
                </div>
              </div>
            </motion.div>

            <motion.div variants={itemVariant} className="flex gap-4 mt-8">
              {['05', '14', '22', '45'].map((val, i) => (
                <div key={i} className="flex flex-col items-center bg-white/5 backdrop-blur-lg border border-white/10 p-4 min-w-[80px]">
                  <span className="text-4xl font-headline font-black text-white">{val}</span>
                  <span className="text-[10px] uppercase font-bold text-primary">{['Days', 'Hrs', 'Min', 'Sec'][i]}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div 
            className="md:col-span-4 self-end"
            variants={cardVariant}
            initial="initial"
            animate="animate"
          >
            <div className="bg-surface-variant/40 backdrop-blur-xl p-8 clipped-br border-l-4 border-white/20">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <span className="text-[10px] uppercase tracking-widest font-bold text-on-surface-variant">Last Race</span>
                  <h3 className="text-2xl font-headline font-bold text-white italic">BAHRAIN GP</h3>
                </div>
                <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>trophy</span>
              </div>
              <div className="space-y-4">
                {[
                  { pos: 'P1', name: 'M. VERSTAPPEN', team: 'RED BULL RACING', color: 'text-primary' },
                  { pos: 'P2', name: 'S. PEREZ', team: '' },
                  { pos: 'P3', name: 'F. ALONSO', team: '' }
                ].map((d, i) => (
                  <div key={i} className={`flex items-center gap-4 ${i > 0 ? 'opacity-70' : ''}`}>
                    <span className={`text-${i === 0 ? '3xl' : 'xl'} font-headline font-black ${d.color || 'text-on-surface'}`}>{d.pos}</span>
                    <div className="flex-grow">
                      <p className={`${i === 0 ? 'text-sm' : 'text-xs'} font-bold text-white uppercase`}>{d.name}</p>
                      {d.team && <p className="text-[10px] text-on-surface-variant uppercase">{d.team}</p>}
                    </div>
                  </div>
                ))}
              </div>
              <button className="mt-8 w-full bg-primary py-3 text-on-primary font-headline font-black uppercase tracking-widest text-xs clipped-tl hover:translate-y-[-2px] transition-transform">
                FULL RESULTS
              </button>
            </div>
          </motion.div>
        </div>
      </header>

      <main className="relative z-20 max-w-[1440px] mx-auto px-6 py-24 space-y-32">
        {/* Standings Grid */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div 
            className="space-y-8"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center justify-between border-b border-outline-variant/30 pb-4">
              <h2 className="text-4xl font-headline font-black uppercase tracking-tighter italic">Drivers <span className="text-primary-container">Standings</span></h2>
              <Link href="/standings" className="text-xs font-bold uppercase tracking-widest hover:text-primary transition-colors">View All</Link>
            </div>
            <div className="space-y-2">
              {[
                { id: 'max_verstappen', rank: '01', name: 'Max Verstappen', team: 'Red Bull Racing', pts: '25', img: driverPhotos.max_verstappen },
                { id: 'perez', rank: '02', name: 'Sergio Perez', team: 'Red Bull Racing', pts: '18', img: driverPhotos.sergio_perez }
              ].map((driver, i) => (
                <motion.div 
                  key={i} 
                  className="bg-surface-container flex items-center p-4 kinetic-accent group hover:bg-surface-container-high transition-colors cursor-pointer relative"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                >
                  <Link href={`/drivers/${driver.id}`} className="absolute inset-0 z-10" />
                  <span className="w-8 text-2xl font-headline font-black italic text-outline">{driver.rank}</span>
                  <div className="w-12 h-12 bg-surface-container-highest overflow-hidden mx-4">
                    <img src={driver.img} alt={driver.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all" />
                  </div>
                  <div className="flex-grow">
                    <p className="font-headline font-bold text-lg uppercase leading-none">{driver.name}</p>
                    <p className="text-[10px] text-outline uppercase font-bold tracking-widest">{driver.team}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-headline font-black">{driver.pts}</p>
                    <p className="text-[10px] text-primary font-bold uppercase">PTS</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            className="space-y-8"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="flex items-center justify-between border-b border-outline-variant/30 pb-4">
              <h2 className="text-4xl font-headline font-black uppercase tracking-tighter italic">Constructors <span className="text-primary-container">Race</span></h2>
              <Link href="/teams" className="text-xs font-bold uppercase tracking-widest hover:text-primary transition-colors">View All</Link>
            </div>
            <div className="space-y-2">
              {[
                { id: 'red_bull', rank: '01', team: 'Red Bull Racing', engine: 'Honda RBPT', pts: '43', color: '#0600EF' },
                { id: 'ferrari', rank: '02', team: 'Ferrari', engine: 'Ferrari', pts: '22', color: '#EF1A2D' }
              ].map((team, i) => (
                <motion.div 
                  key={i} 
                  className="bg-surface-container-low flex items-center p-5 border-l-4 hover:bg-surface-container transition-colors cursor-pointer relative"
                  style={{ borderLeftColor: team.color }}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                >
                  <Link href={`/teams/${team.id}`} className="absolute inset-0 z-10" />
                  <span className="w-8 text-2xl font-headline font-black italic text-outline">{team.rank}</span>
                  <div className="flex-grow px-6">
                    <p className="font-headline font-bold text-xl uppercase leading-none">{team.team}</p>
                    <p className="text-[10px] text-outline uppercase font-bold tracking-widest">{team.engine}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-headline font-black">{team.pts}</p>
                    <p className="text-[10px] text-primary font-bold uppercase">PTS</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Upcoming Calendar */}
        <section className="space-y-12">
          <motion.div 
            className="flex items-end gap-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-5xl font-headline font-black uppercase tracking-tighter italic">Upcoming <span className="text-primary-container">Calendar</span></h2>
            <div className="h-[2px] flex-grow bg-outline-variant/20 mb-3"></div>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { round: '03', date: 'March 21-23', name: 'Australian GP', track: 'Albert Park Circuit', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD1siNgavy9xynpDHBXElWz_nkzEgLSfknklhvFx_AusDXoiiwDI1gmU5xsiIkqBLQ8A2S99sGTTLCP240L09ynHw-3XCJhx01VDzPrjZPC9gxOU8D17VpHOwBoGQSElMpYeJaXCN5-R_dFVTR6hLYxGPmzabZOwXGq44-b7aJuToWxYHXM4-RTEsjA3T8H23Wh-Fj6hWEcLye_42SvsIrh8yuFXj2T-1UTNjoB1vKgLEUyyK14olHpkvPbBTOE-bPo2bvlx-aJUDHr' },
              { round: '04', date: 'April 04-06', name: 'Japanese GP', track: 'Suzuka Circuit', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCcVBn4-neIzkSH78u3JNbgFC4lYlgI1YAi62N5ShL-nRAK8Mh6jMwK0Hga_FJBum3xJsgo-0QBcNUYbkn8WX3YosUYT8pTQbOkBcI3_46jN7ut-8Xf_iW_oJKDG1N7m7ouIVNXNAp5iSD65eTb9mqffOn2lCDmx-uYgp6LCr5vuGLkL3pq6wCMLD0H-kZvss1pFwdde9lq8v2ak0DtlL6KiH0ldKgHJupOUt0eQBptUQ5LlNXC9G7KG28Tj0_rhcxKzKZVszhlzJsM' },
              { round: '05', date: 'April 18-20', name: 'Chinese GP', track: 'Shanghai Circuit', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCzn8x_ThFHiq08e1ChMifXUty6Z5Gdm9_fg47jXCwMa-yezgtvhCKzq7xmprE1OEPNyu3MoWHqY1oTQA3JPP6tNRV5nak_35CSZjo_zSnciQsArBoNlYJ2asXkNnv5sXxFvuu9RBTaKTNXKMdc-wSPuSDWLjBvn9to-UrQyq7LwZEqxQ9ZuUqSYfFr2eNJiuA63pNaB908AZJ0mMaNaN-1AaRhe2tyC4DUjTEPK5F7N6UNxAdMzZWvQn-pv5ve-_BluZBtStpmhWhq' }
            ].map((race, i) => (
              <motion.div 
                key={i} 
                className="race-card bg-surface-container p-1 clipped-br group cursor-pointer overflow-hidden"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
              >
                <div className="relative aspect-video overflow-hidden">
                  <img src={race.img} alt={race.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-4 left-4 bg-primary text-on-primary font-headline font-black px-3 py-1 text-xs">ROUND {race.round}</div>
                </div>
                <div className="p-6 space-y-2">
                  <p className="text-[10px] text-primary uppercase font-bold tracking-widest">{race.date}</p>
                  <h4 className="text-2xl font-headline font-bold uppercase">{race.name}</h4>
                  <p className="text-xs text-outline uppercase font-bold">{race.track}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}