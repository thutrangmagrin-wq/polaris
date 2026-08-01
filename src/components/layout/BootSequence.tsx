"use client";

import { useEffect, useState } from "react";
import { Terminal, Cpu, Database, Network, BrainCircuit, CheckCircle2, Zap } from "lucide-react";

const bootSteps = [
  { message: "AI khởi động trong nền...", icon: Terminal, duration: 800 },
  { message: "Các dịch vụ cần thiết tự chạy...", icon: Network, duration: 900 },
  { message: "Model AI được nạp...", icon: BrainCircuit, duration: 1100 },
  { message: "Bộ nhớ được mở...", icon: Cpu, duration: 800 },
  { message: "Database kết nối...", icon: Database, duration: 900 },
  { message: "Agent được kích hoạt...", icon: Zap, duration: 700 },
];

export function BootSequence() {
  const [isBooting, setIsBooting] = useState(true);
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);

  useEffect(() => {
    // Check if we've already booted in this session to avoid annoying the user on every refresh
    // For demo purposes, we will clear it on page reload if the user wants to see it again.
    // However, usually we'd want to use sessionStorage.
    const hasBooted = sessionStorage.getItem("polaris_booted");
    if (hasBooted) {
      setIsBooting(false);
      return;
    }

    let currentIdx = 0;
    
    const runStep = () => {
      if (currentIdx >= bootSteps.length) {
        setTimeout(() => {
          setIsBooting(false);
          sessionStorage.setItem("polaris_booted", "true");
        }, 1200); // Hold the final state for a moment before fading out
        return;
      }
      
      setCurrentStep(currentIdx);
      
      setTimeout(() => {
        setCompletedSteps(prev => [...prev, currentIdx]);
        currentIdx++;
        runStep();
      }, bootSteps[currentIdx].duration);
    };

    // Small delay before starting the sequence
    setTimeout(runStep, 500);
  }, []);

  if (!isBooting) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-slate-950 flex flex-col items-center justify-center text-white overflow-hidden animate-out fade-out duration-1000 delay-500 fill-mode-forwards">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="relative z-10 w-full max-w-lg p-8">
        <div className="flex flex-col items-center mb-16">
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-violet-600 flex items-center justify-center font-black text-4xl shadow-[0_0_40px_rgba(59,130,246,0.4)] mb-8 animate-pulse">
            P
          </div>
          <h1 className="text-3xl font-black tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400 uppercase">
            The ForeSight
          </h1>
          <p className="text-[10px] text-blue-300/50 font-mono mt-3 uppercase tracking-[0.4em]">System Initialization Sequence</p>
        </div>

        <div className="space-y-5">
          {bootSteps.map((step, index) => {
            const Icon = step.icon;
            const isCurrent = currentStep === index;
            const isCompleted = completedSteps.includes(index);
            const isPending = !isCurrent && !isCompleted;

            if (isPending && index > currentStep + 1) return null;

            return (
              <div 
                key={index} 
                className={`flex items-center gap-5 transition-all duration-500 ${
                  isCurrent ? "opacity-100 translate-y-0" : 
                  isCompleted ? "opacity-50 translate-y-0" : 
                  "opacity-0 translate-y-4"
                }`}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-500 ${
                  isCompleted ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30" :
                  isCurrent ? "bg-blue-500/20 text-blue-400 border border-blue-500/30 shadow-[0_0_15px_rgba(59,130,246,0.3)]" :
                  "bg-slate-800 border border-slate-700 text-slate-500"
                }`}>
                  {isCompleted ? <CheckCircle2 className="w-5 h-5" /> : <Icon className={`w-5 h-5 ${isCurrent ? "animate-pulse" : ""}`} />}
                </div>
                
                <div className="flex-1">
                  <span className={`text-sm font-mono tracking-tight transition-colors duration-500 ${
                    isCompleted ? "text-emerald-400" :
                    isCurrent ? "text-blue-400 font-bold" :
                    "text-slate-500"
                  }`}>
                    {step.message}
                  </span>
                  
                  {isCurrent && (
                    <div className="w-full h-1 bg-slate-800/80 rounded-full mt-2.5 overflow-hidden">
                      <div 
                        className="h-full bg-blue-500 w-full animate-[progress_1s_ease-in-out_infinite]"
                        style={{ transformOrigin: 'left' }}
                      />
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes progress {
          0% { transform: scaleX(0); opacity: 0.8; }
          50% { transform: scaleX(1); opacity: 1; }
          100% { transform: scaleX(1); opacity: 0; }
        }
      `}} />
    </div>
  );
}
