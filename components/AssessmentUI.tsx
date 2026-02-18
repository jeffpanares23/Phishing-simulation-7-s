
import React, { useState } from 'react';
import { AssessmentItem, Category } from '../types';

interface FeedbackProps {
  isCorrect: boolean;
  explanation: string;
  onNext: () => void;
}

const FeedbackBox: React.FC<FeedbackProps> = ({ isCorrect, explanation, onNext }) => (
  <div className={`mt-8 p-6 md:p-8 rounded-lg border-l-4 ${isCorrect ? 'border-green-600 bg-green-50' : 'border-[#800000] bg-red-50'} animate-slide-up shadow-sm`}>
    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4">
      <div className="flex items-center gap-3">
        <div className={`rounded-full p-2 ${isCorrect ? 'bg-green-600' : 'bg-[#800000]'} text-white shadow-md`}>
          {isCorrect ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          )}
        </div>
        <span className={`bebas text-3xl md:text-4xl tracking-wider ${isCorrect ? 'text-green-800' : 'text-[#800000]'}`}>
          {isCorrect ? 'VALIDATED CORRECT' : 'VALIDATION FAILED'}
        </span>
      </div>
      <button 
        onClick={onNext}
        className="group flex items-center gap-2 bg-[#800000] text-white font-bold py-3 px-8 text-xs uppercase tracking-widest hover:bg-black transition-all shadow-md active:scale-95 rounded-sm"
      >
        <span>Next Step</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-1 transition-transform"><polyline points="9 18 15 12 9 6"/></svg>
      </button>
    </div>
    <div className="h-[1px] w-full bg-black/5 mb-4" />
    <p className="text-gray-700 text-base md:text-lg leading-relaxed">
      {explanation}
    </p>
  </div>
);

interface Props {
  item: AssessmentItem;
  currentIndex: number;
  totalItems: number;
  onAnswer: (answer: string | boolean) => void;
  showFeedback: boolean;
  selectedAnswer: string | boolean | null;
  onNext: () => void;
}

export const MCQuestion: React.FC<Props> = ({ item, currentIndex, totalItems, onAnswer, showFeedback, selectedAnswer, onNext }) => (
  <div className="animate-slide-up max-w-4xl mx-auto w-full">
    {/* Progress Indicator */}
    <div className="flex items-center gap-2 mb-2">
       <span className="text-[10px] font-bold text-[#D4AF37] uppercase tracking-[0.2em]">Phase {currentIndex + 1}</span>
       <div className="flex-grow h-[1px] bg-gray-200"></div>
       <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{currentIndex + 1} / {totalItems}</span>
    </div>

    <div className="flex justify-between items-baseline mb-6">
      <h1 className="bebas text-5xl md:text-6xl text-[#800000] uppercase tracking-tight leading-none">Situation Assessment</h1>
      <span className="hidden md:inline-block bg-gray-100 text-[10px] font-bold px-3 py-1 text-gray-500 uppercase rounded-full tracking-widest border border-gray-200 shadow-sm">Multiple Choice</span>
    </div>
    
    <div className="mb-8 p-6 md:p-8 border-l-4 border-[#D4AF37] bg-white shadow-[0_5px_30px_-15px_rgba(0,0,0,0.05)] rounded-r-lg">
      <p className="text-gray-800 text-xl md:text-2xl leading-relaxed font-medium">{item.question}</p>
    </div>

    <div className="space-y-4">
      {item.options?.map((opt, i) => {
        const isSelected = selectedAnswer === opt;
        const isCorrect = opt === item.correctAnswer;
        let borderColor = 'border-gray-200';
        let bgClass = 'bg-white';
        let shadowClass = 'shadow-sm hover:shadow-md';
        let icon = null;

        if (showFeedback) {
            shadowClass = 'shadow-none';
          if (isSelected) {
            borderColor = isCorrect ? 'border-green-600' : 'border-red-600';
            bgClass = isCorrect ? 'bg-green-50' : 'bg-red-50';
            icon = isCorrect ? (
              <svg className="text-green-600" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
            ) : (
              <svg className="text-red-600" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
            );
          } else if (isCorrect) {
            borderColor = 'border-green-600 opacity-50';
          }
        }

        return (
          <button
            key={i}
            disabled={showFeedback}
            onClick={() => onAnswer(opt)}
            style={{ animationDelay: `${i * 100}ms` }}
            className={`w-full flex justify-between items-center p-6 border-2 rounded-lg text-left transition-all duration-300 text-base md:text-lg font-medium animate-slide-up ${borderColor} ${bgClass} ${shadowClass} ${showFeedback ? 'cursor-default opacity-90' : 'hover:border-gray-400 hover:-translate-y-1'}`}
          >
            <span className="pr-4">{opt}</span>
            <div className="flex-shrink-0 transition-transform duration-300 transform scale-100">{icon}</div>
          </button>
        );
      })}
    </div>

    {showFeedback && (
      <FeedbackBox 
        isCorrect={selectedAnswer === item.correctAnswer} 
        explanation={item.explanation} 
        onNext={onNext} 
      />
    )}
  </div>
);

export const TFQuestion: React.FC<Props> = ({ item, currentIndex, totalItems, onAnswer, showFeedback, selectedAnswer, onNext }) => (
  <div className="animate-slide-up max-w-4xl mx-auto w-full">
     <div className="flex items-center gap-2 mb-2">
       <span className="text-[10px] font-bold text-[#D4AF37] uppercase tracking-[0.2em]">Phase {currentIndex + 1}</span>
       <div className="flex-grow h-[1px] bg-gray-200"></div>
       <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{currentIndex + 1} / {totalItems}</span>
    </div>
    
    <div className="flex justify-between items-baseline mb-6">
      <h1 className="bebas text-5xl md:text-6xl text-[#800000] uppercase tracking-tight leading-none">Logic Challenge</h1>
       <span className="hidden md:inline-block bg-gray-100 text-[10px] font-bold px-3 py-1 text-gray-500 uppercase rounded-full tracking-widest border border-gray-200 shadow-sm">True / False</span>
    </div>
    
    <div className="mb-12 text-center px-6 py-10 bg-white rounded-xl shadow-sm border border-gray-100">
      <p className="text-2xl md:text-4xl text-gray-800 leading-snug font-medium">{item.question}</p>
    </div>

    <div className="flex gap-6 max-w-xl mx-auto">
      {[true, false].map((val, idx) => {
        const isSelected = selectedAnswer === val;
        const isCorrect = val === item.correctAnswer;
        let styleClass = "border-gray-200 border-2 text-gray-600 bg-white";
        
        if (showFeedback) {
          if (isSelected) {
            styleClass = isCorrect ? "border-green-600 bg-green-50 text-green-700 shadow-none" : "border-red-600 bg-red-50 text-red-700 shadow-none";
          } else if (isCorrect) {
            styleClass = "border-green-600 opacity-50";
          }
        } else {
          styleClass = "border-[#800000] border-2 text-[#800000] hover:bg-[#800000] hover:text-white shadow-md hover:shadow-xl hover:-translate-y-1";
        }

        return (
          <button
            key={String(val)}
            disabled={showFeedback}
            onClick={() => onAnswer(val)}
            className={`flex-1 py-8 rounded-xl font-bold uppercase tracking-[0.2em] text-xl transition-all duration-300 ${styleClass}`}
          >
            {val ? 'True' : 'False'}
          </button>
        );
      })}
    </div>

    {showFeedback && (
      <FeedbackBox 
        isCorrect={selectedAnswer === item.correctAnswer} 
        explanation={item.explanation} 
        onNext={onNext} 
      />
    )}
  </div>
);

export const PhishingQuestion: React.FC<Props> = ({ item, currentIndex, totalItems, onAnswer, showFeedback, selectedAnswer, onNext }) => {
  const [hoveredLinkIndex, setHoveredLinkIndex] = useState<number | null>(null);
  const data = item.emailData!;

  return (
    <div className="animate-slide-up max-w-4xl mx-auto w-full">
       <div className="flex items-center gap-2 mb-2">
       <span className="text-[10px] font-bold text-[#D4AF37] uppercase tracking-[0.2em]">Phase {currentIndex + 1}</span>
       <div className="flex-grow h-[1px] bg-gray-200"></div>
       <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{currentIndex + 1} / {totalItems}</span>
    </div>
    
      <div className="flex justify-between items-baseline mb-6">
        <h1 className="bebas text-5xl md:text-6xl text-[#800000] uppercase tracking-tight leading-none">Email Forensics</h1>
        <span className="hidden md:inline-block bg-gray-100 text-[10px] font-bold px-3 py-1 text-gray-500 uppercase rounded-full tracking-widest border border-gray-200 shadow-sm">Interactive Sim</span>
      </div>
      
      <div className="mb-6 p-5 border-l-4 border-[#D4AF37] bg-[#fffbf0] rounded-r-lg shadow-sm">
        <div className="flex items-center gap-2 mb-1">
             <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#D4AF37" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
            <div className="text-[10px] text-[#b49020] font-bold uppercase tracking-widest">Environment Intel</div>
        </div>
        <p className="text-sm md:text-base italic text-gray-700 leading-relaxed font-medium">{data.context}</p>
      </div>

      <div className="border border-gray-200 rounded-xl shadow-lg bg-white mb-10 transition-shadow duration-300 hover:shadow-xl">
        {/* Email Header - mimicking standard Client (Gmail/Outlook) */}
        <div className="bg-gray-50 border-b border-gray-200 p-6 flex flex-col gap-3 rounded-t-xl">
            <div className="flex flex-col md:flex-row md:items-baseline gap-1 md:gap-3">
                <span className="text-[10px] font-bold text-gray-400 uppercase w-16 text-left md:text-right pt-1">From:</span>
                <div className="flex-1 flex flex-wrap items-baseline gap-2">
                    <span className="font-bold text-gray-900 text-lg">{data.senderName}</span>
                    <span className="text-gray-500 text-sm font-mono bg-gray-100 px-2 py-0.5 rounded border border-gray-200">&lt;{data.senderAddress}&gt;</span>
                </div>
            </div>
             <div className="flex flex-col md:flex-row md:items-baseline gap-1 md:gap-3">
                <span className="text-[10px] font-bold text-gray-400 uppercase w-16 text-left md:text-right pt-1">To:</span>
                <span className="text-gray-600 text-sm">Me</span>
            </div>
             <div className="flex flex-col md:flex-row md:items-baseline gap-1 md:gap-3">
                <span className="text-[10px] font-bold text-gray-400 uppercase w-16 text-left md:text-right pt-1">Subject:</span>
                <span className="font-medium text-gray-800 text-lg">{data.subject}</span>
            </div>
        </div>
        
        {/* Email Body */}
        <div className="p-8 md:p-10 min-h-[250px] bg-white rounded-b-xl">
          <div className="text-base md:text-lg text-gray-700 whitespace-pre-wrap leading-relaxed font-light">
            {data.body.split(/(\[.*?\]\(.*?\))/).map((part, i) => {
              const match = part.match(/\[(.*?)\]\((.*?)\)/);
              if (match) {
                return (
                  <span 
                    key={i} 
                    className="text-blue-600 font-semibold cursor-pointer relative group transition-colors hover:text-blue-800 border-b-2 border-blue-100 hover:border-blue-600"
                    onMouseEnter={() => setHoveredLinkIndex(i)}
                    onMouseLeave={() => setHoveredLinkIndex(null)}
                  >
                    {match[1]}
                    {hoveredLinkIndex === i && (
                      <span className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-3 px-3 py-2 bg-gray-900 text-white text-[11px] rounded-md shadow-2xl whitespace-nowrap z-50 animate-fade-in font-mono tracking-tight pointer-events-none">
                        {data.hoverUrl}
                        <svg className="absolute text-gray-900 h-2 w-full left-0 top-full" x="0px" y="0px" viewBox="0 0 255 255"><polygon className="fill-current" points="0,0 127.5,127.5 255,0"/></svg>
                      </span>
                    )}
                  </span>
                );
              }
              return part;
            })}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {["Phishing", "Legitimate"].map((val) => {
          const isSelected = selectedAnswer === val;
          const isCorrect = val === item.correctAnswer;
          let styleClass = "border-gray-200 border-2";
          
          if (showFeedback) {
            if (isSelected) {
              styleClass = isCorrect ? "border-green-600 bg-green-50 text-green-700" : "border-red-600 bg-red-50 text-red-700";
            } else if (isCorrect) {
              styleClass = "border-green-600 opacity-50";
            }
          } else {
            styleClass = val === "Phishing" 
              ? "bg-[#800000] text-white border-[#800000] hover:bg-black hover:border-black shadow-lg hover:shadow-xl hover:-translate-y-1" 
              : "border-2 border-gray-300 text-gray-700 bg-white hover:border-green-700 hover:text-green-700 shadow-md hover:shadow-xl hover:-translate-y-1";
          }

          return (
            <button
              key={val}
              disabled={showFeedback}
              onClick={() => onAnswer(val)}
              className={`py-6 rounded-lg font-bold uppercase tracking-widest text-sm transition-all duration-300 ${styleClass}`}
            >
              {val === "Phishing" ? 'Flag as Phishing' : 'Verify as Legitimate'}
            </button>
          );
        })}
      </div>

      {showFeedback && (
        <FeedbackBox 
          isCorrect={selectedAnswer === item.correctAnswer} 
          explanation={item.explanation} 
          onNext={onNext} 
        />
      )}
    </div>
  );
};
