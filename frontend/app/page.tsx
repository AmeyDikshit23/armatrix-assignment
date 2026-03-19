"use client";
import React, { useEffect, useState } from 'react';
import { Linkedin, Cpu, ShieldCheck, Zap, Bot, Microscope } from 'lucide-react';

interface Member {
  id: number;
  name: string;
  role: string;
  bio: string;
  imageUrl: string;
  linkedIn: string;
}

// Custom Component for the Section Divisor (Robot Segment)
const SectionDivider = ({ text }: { text: string }) => (
  <div className="flex items-center gap-4 mb-16">
    <div className="h-[1px] flex-grow bg-gradient-to-r from-transparent to-orange-950"></div>
    <div className="flex items-center gap-2 text-orange-600">
        <Bot size={16} className="text-orange-700"/>
        <h2 className="text-xs font-bold uppercase tracking-[0.4em]">{text}</h2>
    </div>
    <div className="h-[1px] flex-grow bg-gradient-to-l from-transparent to-orange-950"></div>
  </div>
);

export default function ArmatrixCore() {
  const [members, setMembers] = useState<Member[]>([]);

  useEffect(() => {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000';
fetch(`${apiUrl}/members`)
      .then(res => res.json())
      .then(data => setMembers(data));
  }, []);

  return (
    <div className="min-h-screen bg-[#050505] text-slate-300 relative overflow-hidden font-sans selection:bg-orange-500/20 selection:text-orange-200">
      
      {/* --- BACKGROUND EFFECTS --- */}
      {/* 1. Technical Grid */}
      <div className="absolute inset-0 z-0 opacity-10" 
           style={{ backgroundImage: 'linear-gradient(#1e293b 1px, transparent 1px), linear-gradient(90deg, #1e293b 1px, transparent 1px)', backgroundSize: '60px 60px' }}>
      </div>
      
      {/* 2. Ambient Orange Glow */}
      <div className="absolute top-[-15%] right-[-10%] w-[50%] h-[50%] bg-orange-900/10 blur-[150px] rounded-full z-0"></div>
      <div className="absolute bottom-[-15%] left-[-10%] w-[50%] h-[50%] bg-orange-900/10 blur-[150px] rounded-full z-0"></div>

      <div className="relative z-10 max-w-7xl mx-auto py-16 px-6">
        
        {/* --- HERO / LOGO SECTION (FIXED) --- */}
        <div className="flex flex-col items-center mb-36 text-center border-b border-orange-950/40 pb-20">
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-orange-500/20 bg-orange-950/20 text-orange-400 text-xs font-medium uppercase tracking-[0.3em] mb-12">
            <Cpu size={14} className="animate-pulse" /> PIONEERING HYPER-REDUNDANT MANIPULATORS
          </div>
          
          <div className="mb-12 relative group">
             {/* This container masks the grey edges and adds a robotic glow */}
             <div className="relative z-10 p-1 bg-orange-500/10 rounded-2xl border border-orange-500/20 backdrop-blur-sm overflow-hidden">
                <img 
                  src="https://image2url.com/r2/default/images/1773933116021-113eb269-5400-4efa-96ff-df3dc107b237.png"
                  alt="Armatrix Logo Symbol" 
                  className="h-24 w-auto object-cover rounded-xl shadow-2xl"
                />
             </div>
             {/* Orange ambient glow behind the logo */}
             <div className="absolute inset-0 bg-orange-600/30 blur-[60px] rounded-full z-0 group-hover:bg-orange-500/40 transition-all duration-700"></div>
          </div>
          
          <h1 className="text-7xl md:text-8xl font-black mb-8 tracking-tighter leading-none text-white uppercase">
            AR<span className="text-orange-500">MATRIX</span>
          </h1>
          
          <p className="max-w-3xl text-slate-400 text-xl font-light leading-relaxed px-4">
            Redefining industrial inspection through 
            <span className="text-slate-100 font-medium"> bio-inspired, multi-degree-of-freedom robotic systems. </span> 
          </p>
        </div>

        {/* --- VISION SECTION --- */}
        <section className="mb-40">
          <SectionDivider text="Vision" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { 
                icon: <ShieldCheck className="text-emerald-500" size={32} />, 
                title: "Safety", 
                desc: "Eliminating human risk by deploying robots into dangerous, confined, or hazardous zones." 
              },
              { 
                icon: <Microscope className="text-orange-500" size={32} />, 
                title: "Precision", 
                desc: "Snake-like dexterity for ultra-precise navigation through complex, cluttered spaces." 
              },
              { 
                icon: <Zap className="text-orange-500" size={32} />, 
                title: "Intelligence", 
                desc: "Proprietary AI for autonomous path planning and high-fidelity structural analysis." 
              }
            ].map((item, i) => (
              <div key={i} className="p-10 rounded-[2rem] bg-neutral-900/40 border border-orange-950/30 hover:border-orange-900 transition-all duration-300 group shadow-lg">
                <div className="mb-8 p-5 rounded-3xl bg-neutral-950 inline-block border border-orange-950 shadow-inner">{item.icon}</div>
                <h3 className="text-2xl font-bold mb-5 text-white">{item.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* --- FOUNDERS SECTION --- */}
        <section>
          <SectionDivider text="Founding Team" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {members.map((member) => (
              <div key={member.id} className="group relative bg-[#111] border border-orange-950/20 p-8 rounded-[2.5rem] hover:border-orange-500/40 transition-all duration-500 shadow-xl overflow-hidden">
                {/* Subtle orange light beam on hover */}
                <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-orange-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                
                <div className="relative z-10 text-center">
                  <div className="relative w-36 h-36 mb-8 mx-auto p-1 border-2 border-orange-950 rounded-full group-hover:border-orange-500/50 transition-colors">
                    <img 
                      src={member.imageUrl} 
                      alt={member.name} 
                      className="w-full h-full rounded-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 shadow-md"
                    />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-orange-400 transition-colors">{member.name}</h3>
                  <p className="text-orange-600 text-xs font-bold uppercase tracking-widest mb-4 italic">{member.role}</p>
                  <p className="text-slate-500 text-sm leading-relaxed mb-10 px-4">{member.bio}</p>
                  <a href={member.linkedIn} target="_blank" className="inline-flex p-3 rounded-xl bg-orange-950 text-orange-200 hover:text-white hover:bg-orange-600 transition-all border border-orange-900/50">
                    <Linkedin size={20} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* FOOTER */}
        <footer className="mt-32 pt-16 border-t border-orange-950/40 text-center text-slate-700 text-[11px] uppercase tracking-[0.6em]">
          <p>IIT Kanpur Innovation Hub | Kanpur, India</p>
          <p className="mt-1 text-[10px] text-slate-800">© 2026 Armatrix Automations Pvt. Ltd.</p>
        </footer>
      </div>
    </div>
  );
}