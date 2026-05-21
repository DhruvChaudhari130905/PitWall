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
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-12"
          >
            <div className="lg:col-span-5 relative group">
              <div className="absolute -left-2 top-0 bottom-0 w-1 bg-primary-container z-10"></div>
              <div className="bg-surface-container p-6 kinetic-clip">
                <div className="flex justify-between items-start mb-4">
                  <span className="font-['Rubik'] text-xs font-bold text-outline uppercase tracking-widest">Driver 01</span>
                  <span className="text-primary font-black italic text-xl">#1</span>
                </div>
                <select className="w-full bg-transparent border-0 border-b border-outline-variant focus:ring-0 focus:border-primary font-['Rubik'] text-3xl font-bold uppercase tracking-tighter mb-4 py-2 appearance-none cursor-pointer">
                  <option>Max Verstappen</option>
                  <option>Sergio Perez</option>
                  <option>Charles Leclerc</option>
                </select>
                <div className="aspect-[16/9] bg-surface-container-low overflow-hidden relative">
                  <img className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDOZ_vwH1B2VR1SGziedsfuV2J6jBeHaHsojVCn5qPE2t0caGXvVyuawm_SbKNZtPLEuvKrkpifdyr4U8BWKTg1IMJVsTD1jtmoZbdUSQc-U6ssPFT2W8bYhOJOQomf95lQnHW0R6t1vje01lTcJsJtoSBTXvt89DxNLcvrm-TOdMyaiY7_8B-OJWMw1FU8sVlotMQ4NI6kxaDejigdUMNAoAlbdejolrIa8DG3b9eXg03IFeuU9NhAoGLPVJFa2PHthouFH3_FyGk6" alt="Driver" />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface-container-low to-transparent"></div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-2 flex flex-col items-center justify-center py-8">
              <div className="h-full w-px bg-outline-variant opacity-20 hidden lg:block"></div>
              <div className="font-['Rubik'] font-black text-6xl italic text-surface-container-highest tracking-tighter my-4">VS</div>
              <div className="h-full w-px bg-outline-variant opacity-20 hidden lg:block"></div>
            </div>

            <div className="lg:col-span-5 relative group">
              <div className="absolute -right-2 top-0 bottom-0 w-1 bg-tertiary-container z-10"></div>
              <div className="bg-surface-container p-6 kinetic-clip">
                <div className="flex justify-between items-start mb-4">
                  <span className="font-['Rubik'] text-xs font-bold text-outline uppercase tracking-widest">Driver 02</span>
                  <span className="text-tertiary font-black italic text-xl">#4</span>
                </div>
                <select className="w-full bg-transparent border-0 border-b border-outline-variant focus:ring-0 focus:border-primary font-['Rubik'] text-3xl font-bold uppercase tracking-tighter mb-4 py-2 appearance-none cursor-pointer">
                  <option>Max Verstappen</option>
                  <option>Lando Norris</option>
                  <option>Oscar Piastri</option>
                </select>
                <div className="aspect-[16/9] bg-surface-container-low overflow-hidden relative">
                  <img className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBfz8I06zqJcW2DYBzj3xsj-fEhFZkNhKk19TbViVlN6qQcWcpmvVDrYlhUlekan8YxF78-2jsJt-QvJa0GKu1aEMQZExRVwghmCFfXk5xdo7chFJ39Zm7iaFVHgASQlrGqvsu8yk_Pc10IUWnxiPqhcjT4YGvXCuBC1qLTyh3SpQWYLox8RNTrCUXoCvr8JXHazrRMXE6bHhR80V3VOz4Wa66Mo18VSklCtiiP_Kw6GfLhHrVt__rsRUWxG5cl9obNs3F-WfnyRPSg" alt="Driver" />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface-container-low to-transparent"></div>
                </div>
              </div>
            </div>
          </motion.section>

          <section className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            <div className="bg-surface-container-low p-8 kinetic-clip border-l-4 border-primary">
              <h3 className="font-['Rubik'] text-sm font-bold text-outline uppercase tracking-[0.2em] mb-6">Qualifying Head-to-Head</h3>
              <div className="flex items-end justify-between">
                <div className="flex flex-col">
                  <span className="font-['Rubik'] font-black text-7xl text-primary leading-none">14</span>
                  <span className="text-[10px] font-bold text-outline uppercase mt-2">Poles / Better Pos</span>
                </div>
                <div className="h-16 flex items-center gap-1 mb-2 px-8 flex-grow">
                  <div className="h-2 flex-grow bg-primary"></div>
                  <div className="h-2 w-24 bg-surface-container-highest"></div>
                  <div className="h-2 flex-grow bg-tertiary"></div>
                </div>
                <div className="flex flex-col text-right">
                  <span className="font-['Rubik'] font-black text-7xl text-tertiary leading-none">10</span>
                  <span className="text-[10px] font-bold text-outline uppercase mt-2">Wins</span>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}