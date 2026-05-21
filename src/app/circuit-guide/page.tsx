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
            className="grid grid-cols-1 lg:grid-cols-12 gap-0 relative"
          >
            <div className="lg:col-span-8 bg-surface-container p-12 kinetic-clip flex flex-col justify-between min-h-[500px]">
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <img alt="vibrant flag of Japan with its iconic red sun on a white field, sharp detail" className="w-12 h-8 object-cover shadow-lg" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD6LCmsY1FvXBdki6IZIqA5ewkwVukckOsk68KtIZj_p9apT7Bs4KhhM5oBvfY6zzjTrag0pXZ9TPnNLUxys_3S6fTKa7VLVj3MTl4SYVKbuu_1ZFXvwVADVhRmKTonkdoyZ85nNhRbX3EWxWgXKAYPkVwCt91X0DvRZtvXYbIWMoMngVJrvP0gqqj3AGhRr6oL4Niw6yit36sZtrBBf0T3N2TrVCUUK-bod4VeNzLE1BTvaNuT5GRfT9UjrZrpz5J2-JtucpLk0jU9" />
                  <span className="font-rubik font-bold text-on-surface-variant uppercase tracking-[0.3em] text-sm">Suzuka City, Japan</span>
                </div>
                <h1 className="text-6xl md:text-8xl font-black font-rubik uppercase italic tracking-tighter leading-none">
                  Japanese <br /> <span className="text-primary-container">Grand Prix</span>
                </h1>
                <p className="font-rubik text-2xl font-bold uppercase tracking-widest text-secondary mt-2">Suzuka International Racing Course</p>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12">
                <div className="space-y-1">
                  <span className="font-rubik font-bold uppercase text-[10px] tracking-widest text-outline">Lap Length</span>
                  <div className="text-3xl font-black font-rubik italic">5.807<span className="text-sm font-normal not-italic ml-1">KM</span></div>
                </div>
                <div className="space-y-1">
                  <span className="font-rubik font-bold uppercase text-[10px] tracking-widest text-outline">Race Laps</span>
                  <div className="text-3xl font-black font-rubik italic">53</div>
                </div>
                <div className="space-y-1">
                  <span className="font-rubik font-bold uppercase text-[10px] tracking-widest text-outline">Race Distance</span>
                  <div className="text-3xl font-black font-rubik italic">307.471<span className="text-sm font-normal not-italic ml-1">KM</span></div>
                </div>
                <div className="space-y-1">
                  <span className="font-rubik font-bold uppercase text-[10px] tracking-widest text-outline">DRS Zones</span>
                  <div className="text-3xl font-black font-rubik italic">01</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 bg-surface-container-high relative overflow-hidden flex items-center justify-center p-8">
              <div className="absolute inset-0 opacity-10 pointer-events-none">
                <div className="absolute top-0 right-0 w-64 h-64 border-t-2 border-r-2 border-primary-container"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 border-b-2 border-l-2 border-primary-container"></div>
              </div>

              <img alt="abstract high-contrast overhead view of a racing circuit track with sharp asphalt textures and glowing red telemetry lines" className="w-full h-full object-cover mix-blend-overlay opacity-30 grayscale" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC6dsWXI98dN3kbsaTwKgGneOErFGhuVd4sLrlW1FeS_PAdA0UL4oS4cqlyEnst7gs6rKn1FdeZmtZd1eAquFob8dRHoixKksaPdZgXEDdtxjRzfXVle9GtREPcuO8W_61UkG0geS1hemnM4w2OlsBj96T-0GbLTKpQRijQy-U65tg2cxlLgGLRdnTjD_wDHOAv96PF4tVZ7zHXzl9cQQhj2GCCdOkkgBjm2JE11Og3HP-RjdFkNRJRFgXFcd8SQZGXQWJkeH59KzUZ" />
              <div className="relative z-10 w-full aspect-square flex items-center justify-center">
                <svg className="w-full h-full stroke-primary-container fill-none stroke-[0.5] drop-shadow-[0_0_15px_rgba(255,85,64,0.5)]" viewBox="0 0 100 100">
                  <path d="M50 85 L35 80 L25 65 L20 50 L30 35 L50 30 L70 35 L80 50 L75 65 L50 60 L45 50 L55 40 L70 45 L85 60 L80 80 L65 85 Z" strokeDasharray="2 1" />
                </svg>
                <div className="absolute bottom-4 right-4 text-right">
                  <span className="font-rubik font-black text-6xl opacity-20 italic">SUZUKA</span>
                </div>
              </div>
            </div>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12"
          >
            <div className="md:col-span-1 bg-surface-container p-8 kinetic-clip relative overflow-hidden group">
              <div className="absolute top-0 right-0 bg-primary-container text-on-primary font-rubik font-bold text-[10px] px-3 py-1 uppercase tracking-widest italic">Lap Record</div>
              <div className="mt-4 space-y-2">
                <h3 className="font-rubik font-black text-5xl tracking-tighter italic">1:30.983</h3>
                <p className="font-rubik font-bold text-lg text-primary uppercase">Lewis Hamilton</p>
                <p className="font-rubik text-sm text-outline uppercase tracking-widest">Mercedes (2019)</p>
              </div>
              <div className="mt-8 flex gap-2">
                <div className="h-1 w-12 bg-primary"></div>
                <div className="h-1 w-4 bg-surface-container-highest"></div>
                <div className="h-1 w-4 bg-surface-container-highest"></div>
              </div>
            </div>

            <div className="md:col-span-2 bg-surface-container-low p-0 kinetic-clip grid grid-cols-1 md:grid-cols-2">
              <div className="p-8 space-y-6">
                <div className="space-y-1">
                  <span className="font-rubik font-bold uppercase text-[10px] tracking-[0.4em] text-primary">Last Race Result</span>
                  <h2 className="text-3xl font-black font-rubik uppercase italic">2024 Winner</h2>
                </div>
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 bg-surface-container-high flex items-center justify-center font-rubik font-black text-2xl border-l-4 border-[#3671C6]">
                    01
                  </div>
                  <div>
                    <div className="font-rubik font-black text-2xl uppercase">Max Verstappen</div>
                    <div className="font-rubik font-bold text-xs uppercase tracking-widest text-outline">Oracle Red Bull Racing</div>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-1 bg-surface-container p-3 kinetic-chip-clip">
                    <span className="block text-[8px] font-bold text-outline uppercase">Interval</span>
                    <span className="block font-rubik font-bold text-lg">+12.535s</span>
                  </div>
                  <div className="flex-1 bg-surface-container p-3 kinetic-chip-clip">
                    <span className="block text-[8px] font-bold text-outline uppercase">Fastest Lap</span>
                    <span className="block font-rubik font-bold text-lg">1:33.706</span>
                  </div>
                </div>
              </div>
              <div className="relative min-h-[200px] overflow-hidden">
                <img alt="dramatic low angle shot of a formula 1 driver celebrating on a podium with confetti and golden sunset lighting" className="absolute inset-0 w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCCylkIbzpRnAEgAM55AfBFFZeKEYI1UjB9aFjEVQKSx3D7cv54rH49z2sr5Brx5MOy-Q9oEHGyrK3ERkJsPZnoCcwgwwvxTPXY6aIJ_fFC-087iryKxaR6fOyrWDRZw7CljMry182AtkukCYEcgLfxPEGd4pTo_SLH6T2J7CX_cxOBLlohpGXAUDwlPe5g61IoToRpnSYDtIkgielgAW1J8yHiddLfXYVCs1OKSElCSxQMw7dM50XqW3WVdUyvqDHPtBABoEKLpmMA" />
                <div className="absolute inset-0 bg-gradient-to-r from-surface-container-low to-transparent"></div>
              </div>
            </div>
          </motion.section>
        </div>
      </main>
      <Footer />
    </>
  );
}