
import React, { useState } from 'react';

interface Props {
  displayName: string;
  fullAddress: string;
}

const SenderInspector: React.FC<Props> = ({ displayName, fullAddress }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="mb-4">
      <div 
        onClick={() => setIsExpanded(!isExpanded)}
        className="inline-flex items-center gap-3 cursor-pointer group bg-gray-100/50 hover:bg-gray-100 px-3 py-1.5 rounded transition-all"
      >
        <div className="flex flex-col">
          <span className="text-[8px] text-gray-400 font-bold uppercase tracking-widest">Display Identity</span>
          <span className="text-lg md:text-xl font-bold text-gray-800 tracking-tight">
            {displayName}
          </span>
        </div>
        <span className={`text-[10px] text-gray-400 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}>
          ▼
        </span>
      </div>
      
      {isExpanded && (
        <div className="mt-3 p-4 bg-white border-2 border-dashed border-gray-200 rounded animate-in fade-in slide-in-from-top-2 duration-300">
          <div className="text-[9px] text-gray-500 uppercase font-bold mb-1 tracking-[0.2em]">Origin Header:</div>
          <div className="text-base md:text-lg font-mono text-[#800000] break-all font-bold">
            &lt;{fullAddress}&gt;
          </div>
        </div>
      )}
      {!isExpanded && (
        <div className="text-[10px] text-gray-400 mt-1 italic tracking-wide">
          Tap name to inspect origin
        </div>
      )}
    </div>
  );
};

export default SenderInspector;
