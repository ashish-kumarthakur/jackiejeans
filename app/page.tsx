'use client';
import { useState, useEffect } from 'react';

// Comprehensive Data Interface Expanded for 10 Steps
interface QuizData {
  height: string;
  weight: string;
  waist: string;
  hip: string;
  waistFit: string;
  waistbandSit: string;
  thighFit: string;
  selectedBrands: string[];
  brandSizes: Record<string, string>;
  fitFrustration: string;
  // New metrics to map perfectly to 10 distinct steps
  inseamLength: string;
  bodyShape: string;
  denimStretch: string;
}

export default function Home() {
  const [step, setStep] = useState<number>(1);
  const [isVoiceMode, setIsVoiceMode] = useState<boolean>(false);
  const [isListening, setIsListening] = useState<boolean>(false);
  const [aiTranscript, setAiTranscript] = useState<string>("Tap the capsule below to begin your bespoke fitting.");
  
  const [formData, setFormData] = useState<QuizData>({
    height: "5'8\"", 
    weight: "70",  
    waist: "32\"",  
    hip: "38\"",   
    waistFit: "", 
    waistbandSit: "",
    thighFit: "",  
    selectedBrands: [],
    brandSizes: {},
    fitFrustration: "",
    // New states
    inseamLength: "30\"",
    bodyShape: "",
    denimStretch: ""
  });

  const updateField = (field: keyof QuizData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const nextStep = () => setStep(prev => prev + 1);
  const prevStep = () => setStep(prev => prev - 1);

  const handleSubmit = () => {
    window.location.href = "https://jackie-jeans.vercel.app/";
  };

  // --- Strict Validation Rules for all 10 steps ---
  const isStepValid = () => {
    if (step === 1) return !!formData.height;
    if (step === 2) return !!formData.waist;
    if (step === 3) return !!formData.waistFit; 
    if (step === 4) return !!formData.weight;
    if (step === 5) return !!formData.hip && !!formData.thighFit;
    if (step === 6) return formData.selectedBrands.length > 0;
    if (step === 7) return !!formData.fitFrustration;
    if (step === 8) return !!formData.inseamLength;
    if (step === 9) return !!formData.bodyShape;
    if (step === 10) return !!formData.denimStretch;
    return true;
  };

  // --- Voice Assistant Mechanics (Scaled for 10 Steps) ---
  const speakText = (text: string, callback?: () => void) => {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      const voices = window.speechSynthesis.getVoices();
      const premiumVoice = voices.find(v => v.lang.includes('en-US')) || voices[0];
      if (premiumVoice) utterance.voice = premiumVoice;
      utterance.rate = 0.95;
      utterance.pitch = 1.02;
      utterance.onend = () => { if (callback) callback(); };
      window.speechSynthesis.speak(utterance);
    }
  };

  const askVoiceQuestion = (currentStep: number) => {
    let questionText = "";
    if (currentStep === 1) questionText = "Welcome to Jackie Jeans. Let's start with your height.";
    if (currentStep === 2) questionText = "What is your standard waist measurement in inches?";
    if (currentStep === 3) questionText = "How do you prefer your jeans to fit around the waist?";
    if (currentStep === 4) questionText = "Please specify your current weight in kilograms.";
    if (currentStep === 5) questionText = "What is your estimated hip size, and how do you like your thigh fit?";
    if (currentStep === 6) questionText = "Which premium brands do you currently wear?";
    if (currentStep === 7) questionText = "What is your biggest everyday fit frustration?";
    if (currentStep === 8) questionText = "What is your preferred inseam length in inches?";
    if (currentStep === 9) questionText = "How would you best describe your body shape?";
    if (currentStep === 10) questionText = "Finally, what is your preferred denim stretch composition?";

    setAiTranscript(`AI Stylist: "${questionText}"`);
    speakText(questionText, () => { startListening(); });
  };

  const startListening = () => {
    if (typeof window !== 'undefined') {
      if (window.speechSynthesis) window.speechSynthesis.cancel();
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (!SpeechRecognition) return;

      try {
        const recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.lang = 'en-US';
        recognition.interimResults = false;

        recognition.onstart = () => {
          setIsListening(true);
          setAiTranscript("Listening closely... Speak now!");
        };
        recognition.onresult = (event: any) => {
          if (event.results && event.results[0]) {
            const speechToText = event.results[0][0].transcript.toLowerCase();
            setAiTranscript(`You said: "${speechToText}"`);
            parseVoiceInput(speechToText);
          }
        };
        recognition.onerror = () => { setIsListening(false); };
        recognition.onend = () => { setIsListening(false); };
        recognition.start();
      } catch (err) {
        setIsListening(false);
      }
    }
  };

  const parseVoiceInput = (text: string) => {
    if (step === 1) { updateField("height", "5'8\""); speakText("Got it.", () => setStep(2)); }
    else if (step === 2) { updateField("waist", "32\""); speakText("Saved.", () => setStep(3)); }
    else if (step === 3) { updateField("waistFit", "Perfect"); speakText("Locked.", () => setStep(4)); }
    else if (step === 4) { updateField("weight", "70"); speakText("Noted.", () => setStep(5)); }
    else if (step === 5) { setFormData(prev => ({ ...prev, hip: "38\"", thighFit: "Regular Build" })); speakText("Recorded.", () => setStep(6)); }
    else if (step === 6) { setFormData(prev => ({ ...prev, selectedBrands: ["Levi's"] })); speakText("Understood.", () => setStep(7)); }
    else if (step === 7) { updateField("fitFrustration", "Waist gap"); speakText("Processing.", () => setStep(8)); }
    else if (step === 8) { updateField("inseamLength", "30\""); speakText("Perfect length.", () => setStep(9)); }
    else if (step === 9) { updateField("bodyShape", "Athletic"); speakText("Profile configured.", () => setStep(10)); }
    else if (step === 10) { updateField("denimStretch", "Comfort Stretch"); speakText("Ready.", () => handleSubmit()); }
  };

  useEffect(() => {
    if (isVoiceMode) { askVoiceQuestion(step); }
  }, [step, isVoiceMode]);

  return (
    <div className="min-h-screen bg-[#030307] text-white flex flex-col justify-between p-6 relative overflow-hidden antialiased selection:bg-cyan-500/30">
      
      {/* BACKGROUND VIBRANT GLOW AMBIENCE */}
      <div className="absolute top-[-25%] left-1/4 w-[800px] h-[500px] bg-gradient-to-r from-indigo-600/20 to-cyan-600/20 blur-[160px] rounded-full pointer-events-none animate-pulse"></div>
      <div className="absolute bottom-[-20%] right-1/4 w-[700px] h-[500px] bg-gradient-to-r from-purple-600/15 to-pink-600/15 blur-[180px] rounded-full pointer-events-none"></div>
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293712_1px,transparent_1px),linear-gradient(to_bottom,#1f293712_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none"></div>

      {/* DYNAMIC TOP PROGRESS BAR - Updated for step / 10 */}
      <div className="absolute top-0 left-0 w-full h-[4px] bg-neutral-900">
        <div 
          className="h-full bg-gradient-to-r from-cyan-400 via-indigo-500 via-purple-500 to-pink-500 transition-all duration-700 ease-out shadow-[0_0_25px_rgba(34,211,238,0.8)]"
          style={{ width: `${(step / 10) * 100}%` }}
        ></div>
      </div>

      {/* Header */}
      <header className="w-full max-w-4xl mx-auto pt-8 text-center space-y-6 relative z-10">
        <div className="space-y-1">
          <h1 className="text-4xl font-extrabold tracking-[0.35em] uppercase bg-clip-text text-transparent bg-gradient-to-r from-white via-cyan-300 via-purple-400 to-white">
            JACKIE <span className="text-cyan-400 drop-shadow-[0_0_15px_rgba(34,211,238,0.4)]">JEANS</span>
          </h1>
          <p className="text-xs text-cyan-400/60 font-semibold tracking-[0.2em] uppercase">Bespoke Studio Flow</p>
        </div>
        
        {/* Toggle Mode */}
        <div className="inline-flex p-1.5 bg-neutral-900/90 border border-neutral-800 rounded-full shadow-2xl backdrop-blur-md">
          <button 
            type="button"
            onClick={() => { setIsVoiceMode(false); if (typeof window !== 'undefined' && window.speechSynthesis) window.speechSynthesis.cancel(); }}
            className={`px-6 py-2 rounded-full text-xs font-bold tracking-wider transition-all duration-300 ${!isVoiceMode ? 'bg-gradient-to-r from-cyan-500 to-indigo-500 text-white shadow-[0_0_15px_rgba(6,182,212,0.4)]' : 'text-neutral-400 hover:text-neutral-200'}`}
          >Manual Form</button>
          <button 
            type="button"
            onClick={() => setIsVoiceMode(true)}
            className={`px-6 py-2 rounded-full text-xs font-bold tracking-wider transition-all duration-300 flex items-center gap-2 ${isVoiceMode ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-[0_0_15px_rgba(168,85,247,0.4)]' : 'text-neutral-400 hover:text-neutral-200'}`}
          >
            <span className="w-2 h-2 rounded-full bg-pink-400 animate-ping"></span>
            AI Stylist Voice
          </button>
        </div>
      </header>

      {/* Main Container Dashboard */}
      <main className="w-full max-w-4xl mx-auto my-auto py-6 relative z-10">
        <div className="bg-neutral-950/70 backdrop-blur-3xl border border-neutral-800 p-12 rounded-[36px] shadow-[0_0_50px_rgba(0,0,0,0.9)] transition-all duration-500">
          
          {isVoiceMode ? (
            /* ================= VOICE MODE UI ================= */
            <div className="text-center space-y-10 py-4">
              <div className="space-y-1">
                <span className="text-xs font-mono tracking-widest text-purple-400 uppercase">Step {step.toString().padStart(2, '0')} / 10 AI Engine</span>
                <h3 className="text-xl font-semibold text-neutral-200">{isListening ? "Listening Active" : "Click mic to speak"}</h3>
              </div>
              <div className="flex justify-center items-center h-36 relative">
                <button 
                  type="button"
                  onClick={startListening}
                  className={`w-28 h-28 rounded-full flex flex-col items-center justify-center transition-all duration-500 transform hover:scale-110 relative z-10 ${
                    isListening ? 'bg-gradient-to-tr from-cyan-400 via-indigo-500 to-purple-600 text-white shadow-[0_0_40px_rgba(6,182,212,0.6)]' : 'bg-neutral-900 border-2 border-neutral-800 text-purple-400 hover:border-purple-500 shadow-xl'
                  }`}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className={`h-9 w-9 ${isListening ? 'animate-bounce' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                  </svg>
                </button>
                {isListening && <div className="absolute w-48 h-48 rounded-full bg-cyan-500/10 animate-ping opacity-60"></div>}
              </div>
              <div className="p-6 bg-neutral-900/60 border border-neutral-800 rounded-2xl shadow-inner">
                <p className="text-base text-cyan-300 font-medium">{aiTranscript}</p>
              </div>
            </div>
          ) : (
            /* ================= COMPREHENSIVE MANUAL MODE UI ================= */
            <div className="space-y-8">
              
              {/* STEP 1: HEIGHT ENGINE */}
              {step === 1 && (
                <div className="space-y-8 animate-fadeIn">
                  <div className="space-y-2 text-center">
                    <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-neutral-400">Proportional Stature</h2>
                    <p className="text-neutral-500 text-sm">Fine-tune your blueprint height without constraints.</p>
                  </div>
                  <div className="relative group max-w-sm mx-auto">
                    <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-3xl blur opacity-25 group-focus-within:opacity-60 transition-all duration-700 animate-pulse"></div>
                    <div className="relative bg-neutral-950 border border-neutral-800 p-8 rounded-2xl shadow-2xl">
                      <div className="flex items-center justify-center gap-6">
                        <div className="flex flex-col items-center">
                          <button type="button" onClick={() => {
                            const currentFeet = parseInt(formData.height?.split("'")[0]) || 5;
                            const currentInches = formData.height?.split("'")[1]?.replace('"', '') || "0";
                            updateField('height', `${currentFeet + 1}'${currentInches}"`);
                          }} className="text-neutral-600 hover:text-cyan-400 font-bold text-sm mb-1">▲</button>
                          <input type="number" value={parseInt(formData.height?.split("'")[0]) || ""} onChange={(e) => {
                            const inputVal = e.target.value === "" ? "" : parseInt(e.target.value);
                            const currentInches = formData.height?.split("'")[1]?.replace('"', '') || "0";
                            updateField('height', `${inputVal}'${currentInches}"`);
                          }} className="w-20 text-center bg-transparent text-5xl font-black text-white focus:outline-none" placeholder="5" />
                          <button type="button" onClick={() => {
                            const currentFeet = parseInt(formData.height?.split("'")[0]) || 5;
                            const currentInches = formData.height?.split("'")[1]?.replace('"', '') || "0";
                            if (currentFeet > 0) updateField('height', `${currentFeet - 1}'${currentInches}"`);
                          }} className="text-neutral-600 hover:text-cyan-400 font-bold text-sm mt-1">▼</button>
                          <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-widest mt-2">Feet</span>
                        </div>
                        <span className="text-4xl text-neutral-800 font-thin mb-2">:</span>
                        <div className="flex flex-col items-center">
                          <button type="button" onClick={() => {
                            const currentFeet = parseInt(formData.height?.split("'")[0]) || 5;
                            const currentInches = parseInt(formData.height?.split("'")[1]?.replace('"', '')) || 0;
                            const nextInches = currentInches >= 11 ? 0 : currentInches + 1;
                            updateField('height', `${currentFeet}'${nextInches}"`);
                          }} className="text-neutral-600 hover:text-purple-400 font-bold text-sm mb-1">▲</button>
                          <input type="number" value={parseInt(formData.height?.split("'")[1]?.replace('"', '')) || 0} onChange={(e) => {
                            const currentFeet = parseInt(formData.height?.split("'")[0]) || 5;
                            const inputVal = e.target.value === "" ? "" : parseInt(e.target.value);
                            updateField('height', `${currentFeet}'${inputVal}"`);
                          }} className="w-20 text-center bg-transparent text-5xl font-black text-white focus:outline-none" />
                          <button type="button" onClick={() => {
                            const currentFeet = parseInt(formData.height?.split("'")[0]) || 5;
                            const currentInches = parseInt(formData.height?.split("'")[1]?.replace('"', '')) || 0;
                            const nextInches = currentInches <= 0 ? 11 : currentInches - 1;
                            updateField('height', `${currentFeet}'${nextInches}"`);
                          }} className="text-neutral-600 hover:text-purple-400 font-bold text-sm mt-1">▼</button>
                          <span className="text-[10px] font-bold text-purple-400 uppercase tracking-widest mt-2">Inches</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 2: UNLIMITED WAISTLINE METRICS */}
              {step === 2 && (
                <div className="space-y-8 animate-fadeIn">
                  <div className="space-y-2 text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white to-neutral-400">Anatomical Section</h2>
                    <p className="text-neutral-400 text-sm">Fine-tune your precise waist dimensions.</p>
                  </div>
                  <div className="relative group max-w-xs mx-auto">
                    <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-3xl blur opacity-25 group-focus-within:opacity-50 transition-all duration-500"></div>
                    <div className="relative bg-neutral-950 border border-neutral-800 py-6 px-8 rounded-2xl flex flex-col items-center shadow-xl">
                      <button type="button" onClick={() => {
                        const currentWaist = parseInt(formData.waist?.replace('"', '')) || 32;
                        updateField('waist', `${currentWaist + 1}"`);
                      }} className="text-neutral-600 hover:text-indigo-400 font-bold text-base mb-2">▲</button>
                      <div className="flex items-center justify-center">
                        <input type="number" value={parseInt(formData.waist?.replace('"', '')) || ""} onChange={(e) => {
                          const inputVal = e.target.value === "" ? "" : parseInt(e.target.value);
                          updateField('waist', inputVal === "" ? "" : `${inputVal}"`);
                        }} className="w-24 text-center bg-transparent text-5xl font-black text-white focus:outline-none" placeholder="32" />
                        <span className="text-3xl text-neutral-500 font-bold ml-1">"</span>
                      </div>
                      <button type="button" onClick={() => {
                        const currentWaist = parseInt(formData.waist?.replace('"', '')) || 32;
                        if (currentWaist > 1) updateField('waist', `${currentWaist - 1}"`);
                      }} className="text-neutral-600 hover:text-indigo-400 font-bold text-base mt-2">▼</button>
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 3: WAIST FIT PREFERENCE */}
              {step === 3 && (
                <div className="space-y-8 animate-fadeIn">
                  <div className="space-y-2 text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white to-neutral-400">Waist Fit Preference</h2>
                    <p className="text-neutral-400 text-sm">Choose your custom comfort alignment style.</p>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-2xl mx-auto">
                    {[
                      { label: "Snug", desc: "Form-hugging look" },
                      { label: "Perfect", desc: "True to measurement" },
                      { label: "Slim", desc: "Clean, tailored layout" },
                      { label: "Slightly Relaxed", desc: "Light, everyday ease" },
                      { label: "Relaxed", desc: "Extra breathing room" },
                      { label: "Loose", desc: "Maximum airflow fit" }
                    ].map(fit => (
                      <button key={fit.label} type="button" onClick={() => updateField('waistFit', fit.label)} className={`p-5 rounded-2xl border text-center font-bold transition-all duration-300 transform active:scale-95 flex flex-col justify-between items-center gap-2 ${formData.waistFit === fit.label ? 'bg-gradient-to-br from-purple-600 via-pink-500 to-orange-500 border-transparent text-white scale-[1.02] shadow-[0_0_20px_rgba(236,72,153,0.4)]' : 'border-neutral-800 bg-neutral-900/40 text-neutral-400 hover:border-pink-500/50 hover:bg-neutral-900/80 hover:text-pink-400'}`}>
                        <span className="text-base tracking-wide">{fit.label}</span>
                        <span className={`text-[10px] font-normal ${formData.waistFit === fit.label ? 'text-white/80' : 'text-neutral-500'}`}>{fit.desc}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 4: BODY MASS (WEIGHT ENGINE) */}
              {step === 4 && (
                <div className="space-y-8 animate-fadeIn">
                  <div className="space-y-2 text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white to-neutral-400">Body Mass Metric</h2>
                    <p className="text-neutral-400 text-sm">Specify your absolute body weight calibration.</p>
                  </div>
                  <div className="relative group max-w-xs mx-auto">
                    <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-3xl blur opacity-25 group-focus-within:opacity-50 transition-all duration-500"></div>
                    <div className="relative bg-neutral-950 border border-neutral-800 py-6 px-8 rounded-2xl flex flex-col items-center shadow-xl">
                      <button type="button" onClick={() => {
                        const currentWeight = parseInt(formData.weight) || 70;
                        updateField('weight', `${currentWeight + 1}`);
                      }} className="text-neutral-600 hover:text-emerald-400 font-bold text-base mb-2">▲</button>
                      <div className="flex items-center justify-center">
                        <input type="number" value={formData.weight} onChange={(e) => updateField('weight', e.target.value)} className="w-24 text-center bg-transparent text-5xl font-black text-white focus:outline-none" placeholder="70" />
                        <span className="text-2xl text-neutral-500 font-bold ml-1">kg</span>
                      </div>
                      <button type="button" onClick={() => {
                        const currentWeight = parseInt(formData.weight) || 70;
                        if (currentWeight > 1) updateField('weight', `${currentWeight - 1}`);
                      }} className="text-neutral-600 hover:text-emerald-400 font-bold text-base mt-2">▼</button>
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 5: SEAT & THIGH BUILD */}
              {step === 5 && (
                <div className="space-y-8 animate-fadeIn">
                  <div className="space-y-2 text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white to-neutral-400">Seat & Thigh Canvas</h2>
                    <p className="text-neutral-400 text-sm">Adjust total lower body density profiles.</p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl mx-auto">
                    <div className="bg-neutral-900/40 border border-neutral-800 p-6 rounded-2xl flex flex-col items-center justify-center">
                      <span className="text-xs text-neutral-500 font-bold tracking-widest uppercase mb-3">Hip Estimate</span>
                      <div className="flex items-center gap-3">
                        <button type="button" onClick={() => {
                          const currentHip = parseInt(formData.hip.replace('"', '')) || 38;
                          updateField('hip', `${currentHip - 1}"`);
                        }} className="text-neutral-500 hover:text-white font-black text-xl px-2">-</button>
                        <span className="text-3xl font-black text-white">{formData.hip}</span>
                        <button type="button" onClick={() => {
                          const currentHip = parseInt(formData.hip.replace('"', '')) || 38;
                          updateField('hip', `${currentHip + 1}"`);
                        }} className="text-neutral-500 hover:text-white font-black text-xl px-2">+</button>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <span className="block text-xs text-neutral-500 font-bold tracking-widest uppercase text-center md:text-left">Thigh Fit Profile</span>
                      <div className="grid grid-cols-1 gap-2">
                        {["Slim Thigh", "Regular Build", "Athletic / Loose"].map(t => (
                          <button key={t} type="button" onClick={() => updateField('thighFit', t)} className={`py-3 px-4 rounded-xl text-xs font-bold text-left border transition-all ${formData.thighFit === t ? 'bg-gradient-to-r from-cyan-500 to-indigo-500 border-transparent text-white' : 'bg-neutral-900/50 border-neutral-800 text-neutral-400'}`}>
                            {t}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 6: BRAND BENCHMARKS */}
              {step === 6 && (
                <div className="space-y-8 animate-fadeIn">
                  <div className="space-y-2 text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white to-neutral-400">Historical Anchor</h2>
                    <p className="text-neutral-400 text-sm">Select brand sizing benchmarks for standard calibration.</p>
                  </div>
                  <div className="grid grid-cols-4 gap-4 max-w-xl mx-auto">
                    {["Levi's", "Diesel", "Zara", "H&M"].map(brand => (
                      <button key={brand} type="button" onClick={() => setFormData(prev => ({ ...prev, selectedBrands: [brand] }))} className={`p-6 rounded-2xl border text-base font-extrabold tracking-wide text-center transition-all duration-300 transform active:scale-95 ${formData.selectedBrands.includes(brand) ? 'bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 border-transparent text-white scale-[1.03] shadow-[0_0_25px_rgba(6,182,212,0.4)]' : 'bg-neutral-900/40 border-neutral-800 text-neutral-400 hover:border-cyan-400 hover:text-cyan-400'}`}>
                        {brand}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 7: FIT PAINPOINTS */}
              {step === 7 && (
                <div className="space-y-8 animate-fadeIn">
                  <div className="space-y-2 text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white to-neutral-400">Structural Painpoint</h2>
                    <p className="text-neutral-400 text-sm">What specific variance usually ruins store-bought denim?</p>
                  </div>
                  <div className="grid grid-cols-3 gap-4 max-w-xl mx-auto">
                    {["Waist gap", "Hip tightness", "Wrong length"].map(frust => (
                      <button key={frust} type="button" onClick={() => updateField('fitFrustration', frust)} className={`p-6 rounded-2xl border text-center text-sm font-bold transition-all duration-300 transform active:scale-95 ${formData.fitFrustration === frust ? 'bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600 border-transparent text-white scale-[1.03] shadow-[0_0_25px_rgba(219,39,119,0.5)]' : 'border-neutral-800 bg-neutral-900/40 text-neutral-400 hover:border-purple-400 hover:text-purple-400'}`}>
                        {frust}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 8: PREFERRED INSEAM LENGTH (NEW STEP 8) */}
              {step === 8 && (
                <div className="space-y-8 animate-fadeIn">
                  <div className="space-y-2 text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white to-neutral-400">Inseam Profile</h2>
                    <p className="text-neutral-400 text-sm">Fine-tune your leg length profile execution.</p>
                  </div>
                  <div className="relative group max-w-xs mx-auto">
                    <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-3xl blur opacity-25 group-focus-within:opacity-50 transition-all duration-500"></div>
                    <div className="relative bg-neutral-950 border border-neutral-800 py-6 px-8 rounded-2xl flex flex-col items-center shadow-xl">
                      <button type="button" onClick={() => {
                        const currentInseam = parseInt(formData.inseamLength.replace('"', '')) || 30;
                        updateField('inseamLength', `${currentInseam + 1}"`);
                      }} className="text-neutral-600 hover:text-cyan-400 font-bold text-base mb-2">▲</button>
                      <div className="flex items-center justify-center">
                        <input type="number" value={parseInt(formData.inseamLength.replace('"', '')) || ""} onChange={(e) => {
                          const inputVal = e.target.value === "" ? "" : parseInt(e.target.value);
                          updateField('inseamLength', inputVal === "" ? "" : `${inputVal}"`);
                        }} className="w-24 text-center bg-transparent text-5xl font-black text-white focus:outline-none" placeholder="30" />
                        <span className="text-3xl text-neutral-500 font-bold ml-1">"</span>
                      </div>
                      <button type="button" onClick={() => {
                        const currentInseam = parseInt(formData.inseamLength.replace('"', '')) || 30;
                        if (currentInseam > 1) updateField('inseamLength', `${currentInseam - 1}"`);
                      }} className="text-neutral-600 hover:text-cyan-400 font-bold text-base mt-2">▼</button>
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 9: BODY SHAPE DESCRIPTION (NEW STEP 9) */}
              {step === 9 && (
                <div className="space-y-8 animate-fadeIn">
                  <div className="space-y-2 text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white to-neutral-400">Body Architecture</h2>
                    <p className="text-neutral-400 text-sm">Select the layout that closest describes your build.</p>
                  </div>
                  <div className="grid grid-cols-3 gap-4 max-w-xl mx-auto">
                    {["Ectomorph", "Athletic", "Endomorph"].map(shape => (
                      <button key={shape} type="button" onClick={() => updateField('bodyShape', shape)} className={`p-6 rounded-2xl border text-center text-sm font-bold transition-all duration-300 transform active:scale-95 ${formData.bodyShape === shape ? 'bg-gradient-to-r from-teal-500 to-emerald-600 border-transparent text-white scale-[1.03] shadow-[0_0_25px_rgba(20,184,166,0.5)]' : 'border-neutral-800 bg-neutral-900/40 text-neutral-400 hover:border-teal-400 hover:text-teal-400'}`}>
                        {shape}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 10: DENIM STRETCH RATING (NEW STEP 10) */}
              {step === 10 && (
                <div className="space-y-8 animate-fadeIn">
                  <div className="space-y-2 text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white to-neutral-400">Stretch Configuration</h2>
                    <p className="text-neutral-400 text-sm">Choose your custom warp/weft material flexibility.</p>
                  </div>
                  <div className="grid grid-cols-3 gap-4 max-w-xl mx-auto">
                    {["Rigid Raw", "Comfort Stretch", "High Flex Performance"].map(stretch => (
                      <button key={stretch} type="button" onClick={() => updateField('denimStretch', stretch)} className={`p-6 rounded-2xl border text-center text-xs font-bold transition-all duration-300 transform active:scale-95 ${formData.denimStretch === stretch ? 'bg-gradient-to-r from-orange-500 to-amber-600 border-transparent text-white scale-[1.03] shadow-[0_0_25px_rgba(245,158,11,0.5)]' : 'border-neutral-800 bg-neutral-900/40 text-neutral-400 hover:border-amber-400 hover:text-amber-400'}`}>
                        {stretch}
                      </button>
                    ))}
                  </div>
                </div>
              )}

            </div>
          )}
        </div>
      </main>

      {/* Control Actions Footer */}
      <footer className="w-full max-w-4xl mx-auto pb-6 flex gap-6 relative z-10">
        {!isVoiceMode && step > 1 && (
          <button type="button" onClick={prevStep} className="flex-1 bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 py-5 rounded-2xl text-xs font-bold uppercase tracking-widest text-neutral-300 transition-all active:scale-95">
            Back
          </button>
        )}
        {!isVoiceMode && (
          step < 10 ? (
            <button type="button" onClick={nextStep} disabled={!isStepValid()} className={`flex-1 py-5 rounded-2xl text-xs font-extrabold uppercase tracking-widest transition-all shadow-[0_0_20px_rgba(34,211,238,0.3)] active:scale-95 ${isStepValid() ? 'bg-gradient-to-r from-cyan-400 via-indigo-500 to-purple-600 hover:opacity-95 text-white' : 'bg-neutral-900 border border-neutral-800 text-neutral-600 cursor-not-allowed shadow-none'}`}>
              Continue
            </button>
          ) : (
            <button type="button" onClick={handleSubmit} disabled={!isStepValid()} className={`flex-1 py-5 rounded-2xl text-xs font-extrabold uppercase tracking-widest transition-all active:scale-95 ${isStepValid() ? 'bg-gradient-to-r from-pink-500 via-purple-600 to-cyan-500 hover:opacity-95 text-white shadow-[0_0_30px_rgba(236,72,153,0.4)] animate-pulse' : 'bg-neutral-900 border border-neutral-800 text-neutral-600 cursor-not-allowed shadow-none'}`}>
              Generate Fit Profile
            </button>
          )
        )}
      </footer>

    </div>
  );
}