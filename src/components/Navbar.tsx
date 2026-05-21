"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

export default function Navbar() {
  const pathname = usePathname();

  const navLinks = [
    { name: "Results", href: "/results" },
    { name: "Standings", href: "/standings" },
    { name: "Schedule", href: "/schedule" },
    { name: "Drivers", href: "/drivers" },
    { name: "Teams", href: "/teams" },
    { name: "Head 2 Head", href: "/head-to-head" },
    { name: "Circuit Guide", href: "/circuit-guide" },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
        className="fixed top-0 left-0 right-0 z-50 bg-[#131313]/95 backdrop-blur-md border-b border-white/5"
      >
        <div className="flex justify-between items-center w-full px-6 py-4 max-w-[1440px] mx-auto">
          <Link href="/" className="group">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2"
            >
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                className="w-8 h-8 bg-primary rounded-sm flex items-center justify-center"
              >
                <span className="material-symbols-outlined text-white text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>
                  flag
                </span>
              </motion.div>
              <span className="text-2xl font-black italic text-primary tracking-widest font-headline uppercase">
                Pitwall
              </span>
            </motion.div>
          </Link>
          
          <div className="hidden lg:flex gap-2 items-center">
            {navLinks.map((link, index) => (
              <motion.div
                key={link.name}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + index * 0.05 }}
              >
                <Link
                  href={link.href}
                  className={`relative font-headline font-bold uppercase tracking-tighter px-4 py-2 transition-colors ${
                    pathname === link.href
                      ? "text-primary"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {pathname === link.href && (
                    <motion.div
                      layoutId="activeNav"
                      className="absolute inset-0 bg-primary/10 rounded-md"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{link.name}</span>
                  <motion.div
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[2px] bg-primary"
                    initial={{ width: 0 }}
                    whileHover={{ width: "60%" }}
                    transition={{ duration: 0.2 }}
                  />
                </Link>
              </motion.div>
            ))}
          </div>
          
          <div className="flex items-center gap-4">
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="bg-primary-container text-white px-3 py-1 font-bold text-xs"
            >
              LIVE
            </motion.div>
            <motion.button
              whileHover={{ scale: 1.1, rotate: 15 }}
              whileTap={{ scale: 0.95 }}
              className="p-2 rounded-full hover:bg-white/10 transition-colors"
            >
              <span className="material-symbols-outlined text-white/70 hover:text-white transition-colors">search</span>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="p-2 rounded-full hover:bg-white/10 transition-colors"
            >
              <span className="material-symbols-outlined text-white/70 hover:text-white transition-colors">person</span>
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Marquee/Telemetry Bar */}
      <motion.div
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
        className="fixed top-[68px] left-0 right-0 z-40 bg-[#131313]/90 backdrop-blur-sm border-b border-white/5 overflow-hidden h-10 flex items-center"
      >
        <motion.div
          className="flex items-center gap-4 bg-primary px-4 h-full z-10"
          animate={{ opacity: [0.9, 1, 0.9] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <span className="material-symbols-outlined text-sm text-white animate-pulse" style={{ fontVariationSettings: "'FILL' 1" }}>
            sensors
          </span>
          <span className="text-[10px] font-black uppercase tracking-wider text-white whitespace-nowrap">Live Telemetry</span>
        </motion.div>
        
        <div className="flex-1 overflow-hidden">
          <motion.div
            className="flex items-center gap-16 whitespace-nowrap pl-8"
            animate={{ x: [0, -500] }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 20,
                ease: "linear",
              },
            }}
          >
            {[
              { sector: "S1", time: "28.432s", driver: "Verstappen", color: "text-primary" },
              { sector: "S2", time: "35.121s", driver: "Perez", color: "text-primary" },
              { sector: "S3", time: "18.992s", driver: "Leclerc", color: "text-tertiary" },
              { sector: "Status", time: "CLEAR", driver: "", color: "text-green-500" },
              { sector: "Wind", time: "NW 12km/h", driver: "", color: "text-white" },
              { sector: "Tire", time: "Soft", driver: "Verstappen", color: "text-red-400" },
            ].map((item, i) => (
              <span key={i} className="text-[10px] font-bold uppercase tracking-widest text-white/60">
                {item.sector}: <span className={item.color}>{item.time}</span>
                {item.driver && <span className="text-white/40"> ({item.driver})</span>}
              </span>
            ))}
            {/* Duplicate for seamless loop */}
            {[
              { sector: "S1", time: "28.432s", driver: "Verstappen", color: "text-primary" },
              { sector: "S2", time: "35.121s", driver: "Perez", color: "text-primary" },
              { sector: "S3", time: "18.992s", driver: "Leclerc", color: "text-tertiary" },
              { sector: "Status", time: "CLEAR", driver: "", color: "text-green-500" },
              { sector: "Wind", time: "NW 12km/h", driver: "", color: "text-white" },
              { sector: "Tire", time: "Soft", driver: "Verstappen", color: "text-red-400" },
            ].map((item, i) => (
              <span key={`dup-${i}`} className="text-[10px] font-bold uppercase tracking-widest text-white/60">
                {item.sector}: <span className={item.color}>{item.time}</span>
                {item.driver && <span className="text-white/40"> ({item.driver})</span>}
              </span>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </>
  );
}