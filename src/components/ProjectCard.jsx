import React from 'react';

export function ProjectCard({ title, description, liveLink, sourceLink, gradient }) {
  return (
    <div
      className="rounded-2xl p-4 shadow-lg hover:shadow-2xl transition-all duration-300 w-full h-full flex flex-col backdrop-blur-sm border border-white/10"
      style={{
        background: gradient || "linear-gradient(135deg, #1a1a2e, #16213e)",
        color: "#fff",
      }}
    >
      <div className="flex-grow">
        <h2 className="text-xl font-bold mb-2">{title}</h2>
        <p className="text-sm mb-4 opacity-90">{description}</p>
      </div>
      
      <div className="flex gap-2 mt-auto">
        {liveLink && (
          <a 
            href={liveLink} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-[#53D0FD] underline hover:text-white transition-colors text-sm"
            onClick={(e) => e.stopPropagation()}
          >
            Live
          </a>
        )}
        {sourceLink && (
          <a 
            href={sourceLink} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-[#53D0FD] underline hover:text-white transition-colors text-sm"
            onClick={(e) => e.stopPropagation()}
          >
            Code
          </a>
        )}
      </div>
    </div>
  );
}