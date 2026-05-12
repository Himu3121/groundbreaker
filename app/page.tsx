'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Globe, Award, ExternalLink, Plus, Info } from 'lucide-react';

export default function PrismaXHeroesFinal() {
  const [lang, setLang] = useState<'en' | 'bn'>('en'); 
  const [selectedHero, setSelectedHero] = useState<any>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  const groundbreakersData = [
    { 
      id: 1, 
      discordName: "FAHD", 
      role: "Groundbreaker",      
      avatarUrl: "/fahd.png", 
      details: "FAHD has created real value with teleoperation and has been continuously helping his regional community. He is a true builder within the PrismaX ecosystem.",
      contributionLink: "https://discord.com/channels/1288096476706242560/1446940818173853696"
    },
    { 
      id: 2, 
      discordName: "MarniHihaho", 
      role: "Groundbreaker", 
      avatarUrl: "/marni.png", 
      details: "MarniHihaho is an OG who has participated in every single event and emerged as a winner. She is a very talented girl and a key figure in our community governance.",
      contributionLink: "https://discord.com/channels/1288096476706242560/1401078999274360953"
    },
    { 
      id: 3, 
      discordName: "BugDog", 
      role: "Groundbreaker", 
      avatarUrl: "/bugdog.png", 
      details: "BugDog is a technical specialist within the PrismaX network, focused on robotics data research and AI implementation.",
      contributionLink: "https://discord.com/channels/1288096476706242560/1395671724896423946"
    }
  ];

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-[#ffffff] font-sans text-black relative selection:bg-[#B9BDEF]/30 overflow-x-hidden">
      
      {/* Background soft glow */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-[#B9BDEF]/10 blur-[150px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#F4C3AC]/10 blur-[150px] rounded-full"></div>
      </div>

      <nav className="fixed top-0 w-full z-50 px-12 py-8 flex justify-between items-center bg-white/70 backdrop-blur-md border-b border-black/5">
        <h1 className="text-3xl font-serif tracking-tight cursor-pointer text-black">
          Prisma<span className="text-xl align-top ml-0.5 text-[#B9BDEF] italic font-bold">(x)</span>
        </h1>
        <div className="flex items-center gap-12 text-[11px] font-bold tracking-[0.3em] text-black/40">
          <button className="hover:text-black transition uppercase font-bold">OVERVIEW</button>
          <button className="text-black transition uppercase font-black">HEROES</button>
          <button onClick={() => setLang(lang === 'en' ? 'bn' : 'en')} className="text-black hover:opacity-70 transition uppercase flex items-center gap-2">
            <Globe size={14} className="opacity-40" /> {lang === 'en' ? 'বাংলা' : 'ENGLISH'}
          </button>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-8 pt-64 pb-32 relative z-10">
        <section className="mb-20">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
            
            {/* PrismaX Introduction Section - তোমার দেওয়া নতুন টেক্সট সহ */}
            <div className="max-w-3xl border-l-2 border-[#B9BDEF]/30 pl-8 py-2 mb-16">
              <h3 className="text-sm font-bold tracking-[0.2em] text-black/40 uppercase mb-6 flex items-center gap-2">
                <Info size={14} /> What is PrismaX?
              </h3>
              <div className="space-y-6">
                <p className="text-lg md:text-xl text-black/70 leading-relaxed font-light italic">
                  PrismaX is a data platform for <span className="text-black font-medium">Physical AI and Robotics</span>. 
                  It lets humans remotely control robots (teleoperation) to do real-world tasks. 
                  While doing so, the robots collect high-quality training data. 
                  This data is used to train AI models, making robots smarter and more autonomous over time.
                </p>
                <div className="pt-2">
                  <p className="text-xs font-bold tracking-[0.3em] text-black/30 uppercase mb-2">Core Idea</p>
                  <p className="text-lg font-serif italic text-black/80">
                    Human skill <span className="text-[#B9BDEF] mx-2">→</span> transferred to robots <span className="text-[#E3B1D7] mx-2">+</span> creates a data flywheel for better AI.
                  </p>
                </div>
              </div>
            </div>

            <span className="text-black/30 text-[10px] font-bold tracking-[0.6em] uppercase mb-8 block">PRISMAX ECOSYSTEM HEROES</span>
            <h2 className="text-4xl md:text-7xl font-serif tracking-tighter leading-[1.1] max-w-4xl mb-20 text-black">
              Welcome! Meet our <br />
              <span className="bg-gradient-to-r from-[#B9BDEF] via-[#E3B1D7] to-[#F4C3AC] bg-clip-text text-transparent italic font-bold">
                Groundbreakers
              </span> Selected by team
            </h2>
          </motion.div>
        </section>

        {/* Cards Section */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
          {groundbreakersData.map((hero) => (
            <motion.div 
              key={hero.id}
              whileHover={{ y: -10 }}
              onClick={() => setSelectedHero(hero)}
              className="group relative bg-[#111111] border border-white/5 rounded-[40px] p-10 cursor-pointer overflow-hidden transition-all duration-500 hover:shadow-2xl hover:border-[#B9BDEF]/30 shadow-xl shadow-black/10"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(185,189,239,0.15),transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              <div className="relative z-10">
                <div className="w-full aspect-square mb-10 relative flex items-center justify-center">
                  <div className="absolute inset-0 bg-[#B9BDEF]/5 rounded-full blur-3xl group-hover:bg-[#B9BDEF]/10 transition-colors"></div>
                  <img 
                    src={hero.avatarUrl} 
                    className="w-40 h-40 rounded-full object-cover relative z-10 border-2 border-white/5 grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                    alt={hero.discordName}
                    onError={(e) => { (e.target as HTMLImageElement).src = 'https://cdn.discordapp.com/embed/avatars/0.png'; }}
                  />
                  <div className="absolute bottom-4 right-8 bg-[#B9BDEF] text-black rounded-full p-2 z-20 shadow-2xl scale-0 group-hover:scale-100 transition-transform duration-500">
                    <Award size={18} />
                  </div>
                </div>
                <div className="space-y-3 text-center md:text-left">
                  <h4 className="text-3xl font-serif italic text-white group-hover:text-[#B9BDEF] transition-colors tracking-tight">
                    {hero.discordName}
                  </h4>
                  <div className="flex flex-wrap gap-2 justify-center md:justify-start pt-2">
                    <span className="text-[10px] font-bold uppercase tracking-widest bg-gradient-to-r from-[#B9BDEF] via-[#E3B1D7] to-[#F4C3AC] bg-clip-text text-transparent border border-white/10 px-5 py-1.5 rounded-full bg-white/5">
                      {hero.role}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}

          <motion.div 
            className="group relative bg-[#111111]/40 border border-dashed border-white/10 rounded-[40px] p-10 overflow-hidden flex flex-col justify-center items-center opacity-60 hover:opacity-100 transition-all duration-500"
          >
            <div className="relative z-10 text-center">
              <div className="w-40 h-40 rounded-full border-2 border-dashed border-white/10 flex items-center justify-center mb-10 mx-auto">
                <Plus size={40} className="text-white/20 group-hover:text-[#B9BDEF] group-hover:rotate-90 transition-all duration-700" />
              </div>
              <h4 className="text-3xl font-serif italic text-white/40 group-hover:text-white transition-colors tracking-tight">
                Coming Soon
              </h4>
              <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-white/20 mt-4">Next Groundbreaker</p>
            </div>
          </motion.div>
        </section>
      </main>

      {/* Pop-up Modal */}
      <AnimatePresence>
        {selectedHero && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedHero(null)} className="absolute inset-0 bg-white/80 backdrop-blur-3xl" />
            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }} className="relative bg-[#111111] border border-white/10 p-12 md:p-20 rounded-[60px] max-w-5xl w-full z-[101] overflow-hidden shadow-2xl text-white">
              <div className="absolute top-[-20%] right-[-10%] w-[60%] h-[60%] bg-[#E3B1D7]/10 blur-[120px] rounded-full"></div>
              <button onClick={() => setSelectedHero(null)} className="absolute top-10 right-10 text-white/20 hover:text-white transition z-[102]"><X size={32} /></button>
              <div className="flex flex-col md:flex-row gap-16 items-center relative z-10">
                <img 
                  src={selectedHero.avatarUrl} 
                  className="w-56 h-56 rounded-full border-2 border-white/10 object-cover shadow-2xl" 
                  alt="" 
                  onError={(e) => { (e.target as HTMLImageElement).src = 'https://cdn.discordapp.com/embed/avatars/0.png'; }}
                />
                <div className="flex-1 text-center md:text-left">
                  <h3 className="text-5xl md:text-7xl font-serif italic mb-6 tracking-tighter bg-gradient-to-r from-[#B9BDEF] via-[#E3B1D7] to-[#F4C3AC] bg-clip-text text-transparent font-bold">
                    {selectedHero.discordName}
                  </h3>
                  <p className="text-white/60 text-xl leading-relaxed font-light italic mb-8 max-w-2xl">
                    "{selectedHero.details}"
                  </p>
                  <motion.a 
                    href={selectedHero.contributionLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ x: 5 }}
                    className="inline-flex items-center gap-3 text-[#B9BDEF] hover:text-[#F4C3AC] transition-colors font-bold tracking-widest text-xs uppercase border-b border-[#B9BDEF]/30 pb-1"
                  >
                    View Contribution Zone <ExternalLink size={14} />
                  </motion.a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <footer className="py-20 text-center border-t border-black/5 text-[10px] font-bold tracking-[0.4em] text-black/40 uppercase relative z-10">
        PrismaX heroes . Dev By Himu¹⁰
      </footer>
    </div>
  );
}