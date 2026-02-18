
import React, { useState, useEffect } from 'react';
import { Step, Category } from './types';
import { ASSESSMENT_ITEMS } from './constants';
import { Heading, Subheading, Body } from './components/Typography';
import { MCQuestion, TFQuestion, PhishingQuestion } from './components/AssessmentUI';

const App: React.FC = () => {
  const [step, setStep] = useState<Step>(Step.INTRO);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showFeedback, setShowFeedback] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<string | boolean | null>(null);
  
  // Animation state for the score
  const [animatedScore, setAnimatedScore] = useState(0);

  const currentItem = ASSESSMENT_ITEMS[currentIndex];

  useEffect(() => {
    // Scroll to top when step or question changes
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [step, currentIndex]);

  useEffect(() => {
    if (step === Step.SUMMARY) {
      const targetScore = Math.round((score / ASSESSMENT_ITEMS.length) * 100);
      let startTimestamp: number | null = null;
      const duration = 2000; // 2 seconds

      const stepAnimation = (timestamp: number) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        
        // Ease out cubic function for smooth counting
        const easeValue = 1 - Math.pow(1 - progress, 3);
        
        setAnimatedScore(Math.floor(easeValue * targetScore));

        if (progress < 1) {
          window.requestAnimationFrame(stepAnimation);
        }
      };

      window.requestAnimationFrame(stepAnimation);
    }
  }, [step, score]);

  const handleAnswer = (userAnswer: string | boolean) => {
    setSelectedAnswer(userAnswer);
    setShowFeedback(true);
    const isCorrect = userAnswer === currentItem.correctAnswer;
    if (isCorrect) setScore(s => s + 1);
  };

  const handleNext = () => {
    setShowFeedback(false);
    setSelectedAnswer(null);
    if (currentIndex < ASSESSMENT_ITEMS.length - 1) {
      // Add a tiny delay to allow for exit animation feeling (optional, here we just switch)
      setCurrentIndex(prev => prev + 1);
    } else {
      setStep(Step.SUMMARY);
    }
  };

  const ShieldIcon = () => (
    <div className="w-28 h-28 bg-gradient-to-br from-[#fef2f2] to-white rounded-full flex items-center justify-center mb-10 mx-auto shadow-[0_10px_30px_-10px_rgba(128,0,0,0.2)] animate-scale-in">
      <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#800000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
        <circle cx="12" cy="11" r="3"/>
        <path d="M7 21v-2a4 4 0 0 1 4-4h2a4 4 0 0 1 4 4v2"/>
      </svg>
    </div>
  );

  const getFeedbackMessage = () => {
    const percentage = Math.round((score / ASSESSMENT_ITEMS.length) * 100);
    
    if (percentage >= 90) {
      return {
        title: "Advanced Threat Detection",
        body: "You demonstrated exceptional vigilance. By correctly identifying sophisticated typosquatting and analyzing email headers in the simulation, you proved your readiness to defend against Business Email Compromise (BEC)."
      };
    } else if (percentage >= 70) {
      return {
        title: "Operational Competence",
        body: "You successfully identified most threats, but missed subtle indicators of impersonation in the simulation. Remember: Display Names are easily forged. Always validate the 'From' address domain and be skeptical of unexpected urgency."
      };
    } else {
      return {
        title: "Critical Vulnerability Detected",
        body: "Your assessment indicates significant risk in identifying sender manipulation. In the simulation, you trusted deceptive Display Names or spoofed domains. Immediate review of Sender Verification protocols is required to prevent data breaches."
      };
    }
  };

  const feedback = getFeedbackMessage();
  const percentage = Math.round((score / ASSESSMENT_ITEMS.length) * 100);
  
  // Calculate circle stroke for SVG
  const radius = 80;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (animatedScore / 100) * circumference;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 overflow-x-hidden font-sans">
      {/* Header - Sticky & Blurred */}
      <header className="sticky top-0 z-50 px-6 md:px-10 py-4 flex justify-between items-center bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm transition-all">
        <div className="flex items-center gap-3">
          <div className="bg-[#800000] text-white px-3 py-1.5 font-bold text-sm uppercase tracking-tighter rounded-sm shadow-sm">AIE</div>
          <div className="text-xs font-bold uppercase tracking-[0.15em] text-gray-800">
            NIST - <span className="text-[#800000]">SENDER</span> VERIFICATION
          </div>
        </div>
        <div className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.2em] hidden md:block">
          Cybersecurity Training Series
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-grow flex flex-col items-center justify-center px-4 py-8 md:py-12 w-full">
        <div className="w-full max-w-5xl mx-auto">
          {step === Step.INTRO && (
            <div className="text-center animate-fade-in flex flex-col items-center">
              <ShieldIcon />
              <Heading className="mb-6 animate-slide-up delay-100">
                NIST TRUST: <span className="text-[#333]">SENDER VERIFICATION</span>
              </Heading>
              <div className="max-w-xl mx-auto mb-12 animate-slide-up delay-200">
                <p className="text-gray-500 text-lg md:text-xl leading-relaxed font-light">
                  Phishing attacks are evolving. Identity is the first line of defense.<br />
                  Master the art of <span className="font-bold text-[#800000]">Sender Verification</span> before you interact.
                </p>
              </div>
              <button 
                onClick={() => setStep(Step.ASSESSMENT)}
                className="group relative px-20 py-5 bg-[#800000] text-white font-bold tracking-[0.2em] uppercase text-base overflow-hidden transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl active:scale-95 animate-slide-up delay-300 rounded-sm"
              >
                <span className="relative z-10">Begin Training</span>
                <div className="absolute inset-0 h-full w-full bg-black/10 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></div>
              </button>
              
              <div className="mt-20 flex flex-wrap justify-center gap-8 md:gap-16 opacity-40 animate-fade-in delay-500">
                <span className="text-[10px] font-bold uppercase tracking-[0.3em] flex items-center gap-2">
                  <span className="w-1 h-1 bg-black rounded-full"></span> Professional
                </span>
                <span className="text-[10px] font-bold uppercase tracking-[0.3em] flex items-center gap-2">
                  <span className="w-1 h-1 bg-black rounded-full"></span> Secure
                </span>
                <span className="text-[10px] font-bold uppercase tracking-[0.3em] flex items-center gap-2">
                  <span className="w-1 h-1 bg-black rounded-full"></span> Verified
                </span>
              </div>
            </div>
          )}

          {step === Step.ASSESSMENT && (
            <div className="w-full transition-all duration-500">
              {/* Added key to force re-mount animation on question change */}
              {currentItem.category === Category.MC && (
                <MCQuestion 
                  key={currentIndex}
                  item={currentItem} 
                  currentIndex={currentIndex} 
                  totalItems={ASSESSMENT_ITEMS.length} 
                  onAnswer={handleAnswer}
                  showFeedback={showFeedback}
                  selectedAnswer={selectedAnswer}
                  onNext={handleNext}
                />
              )}
              {currentItem.category === Category.TF && (
                <TFQuestion 
                  key={currentIndex}
                  item={currentItem} 
                  currentIndex={currentIndex} 
                  totalItems={ASSESSMENT_ITEMS.length} 
                  onAnswer={handleAnswer}
                  showFeedback={showFeedback}
                  selectedAnswer={selectedAnswer}
                  onNext={handleNext}
                />
              )}
              {currentItem.category === Category.PHISHING && (
                <PhishingQuestion 
                  key={currentIndex}
                  item={currentItem} 
                  currentIndex={currentIndex} 
                  totalItems={ASSESSMENT_ITEMS.length} 
                  onAnswer={handleAnswer}
                  showFeedback={showFeedback}
                  selectedAnswer={selectedAnswer}
                  onNext={handleNext}
                />
              )}
            </div>
          )}

          {step === Step.SUMMARY && (
            <div className="relative bg-white rounded-2xl p-8 md:p-16 border border-gray-100 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] animate-scale-in max-w-3xl mx-auto overflow-hidden">
              {/* Decorative top bar */}
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[#800000] via-[#a00000] to-[#800000]"></div>

              <div className="flex flex-col items-center">
                <div className="text-xs text-gray-400 font-bold uppercase tracking-[0.3em] mb-10 animate-fade-in">Assessment Complete</div>
                
                {/* Score Circle Animation */}
                <div className="relative w-64 h-64 mb-6 animate-scale-in delay-100">
                  <svg className="w-full h-full transform -rotate-90 drop-shadow-lg">
                    {/* Background Ring */}
                    <circle
                      cx="50%"
                      cy="50%"
                      r={radius}
                      fill="transparent"
                      stroke="#f3f4f6"
                      strokeWidth="12"
                    />
                    {/* Progress Ring */}
                    <circle
                      cx="50%"
                      cy="50%"
                      r={radius}
                      fill="transparent"
                      stroke={percentage >= 70 ? "#15803d" : "#991b1b"} 
                      strokeWidth="12"
                      strokeLinecap="round"
                      strokeDasharray={circumference}
                      strokeDashoffset={strokeDashoffset}
                      style={{ transition: 'stroke-dashoffset 1s ease-out' }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className={`bebas text-8xl leading-none ${percentage >= 70 ? 'text-green-700' : 'text-[#800000]'}`}>
                      {animatedScore}%
                    </span>
                  </div>
                </div>

                <div className="text-xl md:text-2xl font-bold text-gray-700 mb-2 animate-slide-up delay-200">
                   {score} out of {ASSESSMENT_ITEMS.length}
                </div>
                
                <Subheading className="text-gray-400 mb-8 tracking-[0.2em] animate-slide-up delay-200 opacity-70 scale-90">
                  S-Verification Rating
                </Subheading>
                
                <div className="h-[1px] w-32 bg-gray-200 mb-10" />
                
                <div className="max-w-xl mx-auto mb-12 text-center animate-slide-up delay-300">
                  <p className={`font-bold text-lg uppercase tracking-wider mb-4 ${percentage >= 70 ? 'text-green-800' : 'text-[#800000]'}`}>
                    {feedback.title}
                  </p>
                  <p className="text-gray-500 text-base md:text-lg leading-relaxed mb-6">
                    {feedback.body}
                  </p>
                  <div className="bg-gray-50 p-4 rounded-lg border border-gray-100 inline-block">
                    <p className="text-xs italic text-gray-400">
                      This simulation tested your ability to analyze headers, detect domain anomalies, and validate identity beyond the display name.
                    </p>
                  </div>
                </div>

                <button 
                  onClick={() => window.location.reload()}
                  className="group px-12 py-4 border-2 border-[#800000] text-[#800000] font-bold tracking-widest uppercase text-sm md:text-base rounded hover:bg-[#800000] hover:text-white transition-all shadow-sm hover:shadow-lg active:scale-95 animate-slide-up delay-500 flex items-center gap-3"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:rotate-180 transition-transform duration-500">
                    <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/>
                    <path d="M3 3v5h5"/>
                    <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/>
                    <path d="M16 21h5v-5"/>
                  </svg>
                  Restart Session
                </button>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="px-6 md:px-10 py-8 border-t border-gray-200 bg-white mt-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 max-w-6xl mx-auto">
          <div className="flex gap-8 opacity-40">
            <span className="text-[9px] font-bold uppercase tracking-[0.2em] hover:opacity-100 transition-opacity cursor-default">Professional</span>
            <span className="text-[9px] font-bold uppercase tracking-[0.2em] hover:opacity-100 transition-opacity cursor-default">Secure</span>
            <span className="text-[9px] font-bold uppercase tracking-[0.2em] hover:opacity-100 transition-opacity cursor-default">Verified</span>
          </div>
          <div className="text-[10px] text-gray-400 tracking-[0.05em] text-center md:text-right">
            © 2026 Proweaver · Cybersecurity Training.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
