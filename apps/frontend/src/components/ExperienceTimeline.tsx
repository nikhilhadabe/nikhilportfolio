"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { useQuery, gql } from "@apollo/client";
import { Loader2 } from "lucide-react";

const GET_EXPERIENCES = gql`
  query GetExperiences {
    experiences {
      id
      year: duration
      role
      company
      desc: description
    }
  }
`;

gsap.registerPlugin(ScrollTrigger);

export function ExperienceTimeline() {
  const lineRef = useRef(null);
  const { data, loading } = useQuery(GET_EXPERIENCES);
  const experiences = data?.experiences || [];

  useEffect(() => {
    gsap.to(lineRef.current, {
      height: "100%",
      ease: "none",
      scrollTrigger: {
        trigger: ".timeline-container",
        start: "top 20%",
        end: "bottom 80%",
        scrub: true,
      }
    });
  }, []);

  return (
    <div className="timeline-container relative max-w-4xl mx-auto py-24 px-4 overflow-hidden">
      <div 
        ref={lineRef} 
        className="absolute left-1/2 -translate-x-1/2 top-0 w-[2px] bg-gradient-to-b from-cyan-400 to-purple-600 h-0"
      ></div>

      <div className="space-y-32">
        {loading ? (
          <div className="flex justify-center py-12"><Loader2 className="animate-spin text-cyan-400" size={32} /></div>
        ) : (
          experiences.map((exp: any, i: number) => (
            <div key={i} className={`relative flex items-center justify-between w-full ${i % 2 === 0 ? "flex-row-reverse" : ""}`}>
              <div className="w-5/12 reveal-section">
                <div className="glass p-10 rounded-[2rem] border border-white/10 hover:border-cyan-400/30 transition-all">
                  <span className="text-cyan-400 font-black tracking-widest text-xs">{exp.year}</span>
                  <h4 className="text-2xl font-black mt-2 mb-4 uppercase italic tracking-tighter">{exp.role} @ {exp.company}</h4>
                  <p className="text-gray-500 font-light text-sm">{exp.desc}</p>
                </div>
              </div>
              <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-cyan-400 shadow-[0_0_15px_#00f3ff] z-20"></div>
              <div className="w-5/12"></div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
