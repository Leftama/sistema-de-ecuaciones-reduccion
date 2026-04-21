/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Stethoscope, 
  Droplets, 
  Wind, 
  Heart, 
  Activity, 
  Skull, 
  Zap, 
  Volume2, 
  ChevronRight, 
  CheckCircle2, 
  AlertCircle
} from 'lucide-react';

// --- Types ---
interface Character {
  name: string;
  role: string;
  conflict: string;
  icon: React.ReactNode;
}

interface TimelineEvent {
  scene: number;
  title: string;
  description: string;
  musicIntention: string;
  color: string;
}

interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
}

// --- Data ---
const characters: Character[] = [
  { 
    name: "Renata", 
    role: "La Paciente", 
    conflict: "Prisionera en su propio cuerpo, entre la vigilia y el abismo.",
    icon: <Activity className="w-10 h-10 text-neon-green" />
  },
  { 
    name: "Esteban", 
    role: "El Esposo", 
    conflict: "La culpa del sobreviviente y la agonía de la decisión final.",
    icon: <Heart className="w-10 h-10 text-blood-red" />
  },
  { 
    name: "Julia", 
    role: "La Médica", 
    conflict: "La frialdad del protocolo clínico contra la empatía humana.",
    icon: <Stethoscope className="w-10 h-10 text-bone-white" />
  },
  { 
    name: "Muchacha de Blanco", 
    role: "El Milagro", 
    conflict: "Un hilo de esperanza que trasciende la muerte biológica.",
    icon: <Droplets className="w-10 h-10 text-neon-green" />
  }
];

const timeline: TimelineEvent[] = [
  { scene: 1, title: "El Choque", description: "Lluvia, metal retorcido y el primer silencio.", musicIntention: "Tensión Metálica", color: "rgba(139, 0, 0, 0.8)" },
  { scene: 2, title: "La Máquina", description: "El respirador se convierte en la única voz de Renata.", musicIntention: "Ritmo Industrial", color: "rgba(42, 42, 42, 0.8)" },
  { scene: 3, title: "Lazos de Sangre", description: "Esteban revive la memoria del accidente.", musicIntention: "Melancolía Azul", color: "rgba(0, 71, 171, 0.8)" },
  { scene: 4, title: "La Muchacha", description: "Una extraña conexión en los pasillos del hospital.", musicIntention: "Misterio Etéreo", color: "rgba(0, 255, 65, 0.4)" },
  { scene: 5, title: "Protocolo", description: "Julia explica la irreversibilidad del coma.", musicIntention: "Disonancia Médica", color: "rgba(128, 128, 128, 0.8)" },
  { scene: 6, title: "La Decisión", description: "El peso de soltar el hilo de metal.", musicIntention: "Silencio Tenso", color: "rgba(255, 0, 0, 0.6)" },
  { scene: 7, title: "El Milagro", description: "La donación: vida que surge del final de otra.", musicIntention: "Esperanza Neón", color: "rgba(0, 255, 65, 0.8)" },
  { scene: 8, title: "El Silencio Final", description: "Desconexión y trascendencia espiritual.", musicIntention: "Resolución", color: "rgba(245, 245, 245, 0.2)" },
];

const quiz: QuizQuestion[] = [
  {
    question: "¿Qué elemento sonoro representa la vida artificial de Renata?",
    options: ["El latido del corazón", "El jadeo del respirador", "El goteo de la lluvia", "La voz de Esteban"],
    correctAnswer: 1
  },
  {
    question: "¿Cuál es el conflicto central de Esteban?",
    options: ["Odio a los médicos", "Miedo a la lluvia", "Culpa y la decisión de desconectar", "Avaricia"],
    correctAnswer: 2
  },
  {
    question: "¿Qué representa la Muchacha de Blanco en la narrativa?",
    options: ["Una enfermera", "La muerte", "La continuidad de la vida a través de la donación", "Un fantasma"],
    correctAnswer: 2
  }
];

// --- Components ---

const RainEffect = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
    {[...Array(50)].map((_, i) => (
      <motion.div
        key={i}
        className="absolute bg-white/20 w-[1px] h-[20px]"
        initial={{ top: -20, left: `${Math.random() * 100}%` }}
        animate={{ top: '120%' }}
        transition={{ 
          duration: 0.5 + Math.random() * 0.5, 
          repeat: Infinity, 
          ease: "linear",
          delay: Math.random() * 2
        }}
      />
    ))}
  </div>
);

export default function App() {
  const [activeSound, setActiveSound] = useState<string | null>(null);
  const [quizStep, setQuizStep] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [currentIntention, setCurrentIntention] = useState(timeline[0].color);

  const handleSoundClick = (desc: string) => {
    setActiveSound(activeSound === desc ? null : desc);
  };

  const handleQuizAnswer = (index: number) => {
    if (index === quiz[quizStep].correctAnswer) {
      setQuizScore(quizScore + 1);
    }
    
    if (quizStep < quiz.length - 1) {
      setQuizStep(quizStep + 1);
    } else {
      setQuizFinished(true);
    }
  };

  const resetQuiz = () => {
    setQuizStep(0);
    setQuizScore(0);
    setQuizFinished(false);
  };

  return (
    <div className="min-h-screen selection:bg-neon-red/30 selection:text-white">
      {/* SCANLINE EFFECT */}
      <div className="scanline" />

      {/* HERO SECTION */}
      <section className="relative h-screen flex flex-col items-center justify-center text-center p-6 bg-hospital-bg">
        <RainEffect />
        <div className="rain-overlay" />
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-20"
        >
          <div className="mb-4 inline-flex items-center gap-2 px-3 py-1 border border-neon-red/40 bg-neon-red/5 rounded-full">
            <Activity className="w-4 h-4 text-neon-red flicker" />
            <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-neon-red">Estado: Crítico</span>
          </div>
          
          <h1 className="text-5xl md:text-8xl font-black mb-4 tracking-tighter text-bone-white uppercase">
            La Máquina
          </h1>
          <p className="font-special text-lg md:text-2xl text-bone-white/60 mb-8 max-w-2xl mx-auto italic">
            "Entre el alma y el metal... el silencio es el único testigo."
          </p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => document.getElementById('dossier')?.scrollIntoView({ behavior: 'smooth' })}
            className="group relative px-8 py-4 bg-medical-gray border border-bone-white/20 overflow-hidden transition-all duration-300"
          >
            <div className="absolute inset-0 bg-neon-green/0 group-hover:bg-neon-green/10 transition-colors" />
            <span className="relative z-10 flex items-center gap-2 text-sm font-bold uppercase tracking-widest group-hover:text-neon-green transition-colors">
              Entrar en la mente de Renata <ChevronRight className="w-4 h-4" />
            </span>
            <div className="absolute bottom-0 left-0 h-[1px] w-0 bg-neon-green group-hover:w-full transition-all duration-500" />
          </motion.button>
        </motion.div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-30">
          <ChevronRight className="rotate-90 w-6 h-6" />
        </div>
      </section>

      {/* CHARACTER DOSSIER */}
      <section id="dossier" className="py-24 px-6 max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold uppercase tracking-[0.2em] mb-16 text-center border-b border-bone-white/10 pb-4">
          Dossier de Personajes
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {characters.map((char, index) => (
            <motion.div
              key={char.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative h-[400px] bg-medical-gray border border-bone-white/5 overflow-hidden transition-all duration-500 hover:border-neon-red/30"
            >
              <div className="absolute inset-0 p-8 flex flex-col justify-between z-10">
                <div>
                  <div className="mb-4 opacity-50 group-hover:opacity-100 transition-opacity">
                    {char.icon}
                  </div>
                  <h3 className="text-2xl font-bold mb-1 uppercase">{char.name}</h3>
                  <p className="text-[10px] text-neon-red uppercase font-bold tracking-widest">{char.role}</p>
                </div>
                
                <div className="translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <p className="font-special text-sm italic text-bone-white/80 leading-relaxed border-l-2 border-neon-red pl-4">
                    {char.conflict}
                  </p>
                </div>
              </div>
              
              <div className="absolute bottom-[-100px] right-[-50px] text-bone-white/[0.03] text-[150px] font-black z-0 pointer-events-none select-none uppercase">
                {char.name[0]}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* THE SOUND PANEL */}
      <section className="py-24 bg-medical-gray/30">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold uppercase tracking-[0.2em] mb-4">El Panel de Sonido</h2>
          <p className="text-bone-white/40 mb-12 text-sm uppercase tracking-wider">La arquitectura auditiva del radioteatro</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { id: 'respirador', icon: <Wind />, label: 'El Respirador', desc: 'Símbolo de la vida mecánica. Su ritmo monótono dicta la tensión de la escena.' },
              { id: 'lluvia', icon: <Droplets />, label: 'La Lluvia', desc: 'El presagio del desastre y el elemento que difumina la realidad de la memoria.' },
              { id: 'silencio', icon: <Volume2 />, label: 'El Silencio', desc: 'El recurso más potente. Representa la desconexión y la paz final.' }
            ].map((sound) => (
              <motion.button
                key={sound.id}
                whileHover={{ y: -5 }}
                onClick={() => handleSoundClick(sound.desc)}
                className={`p-10 border transition-all duration-300 flex flex-col items-center gap-4 ${
                  activeSound === sound.desc ? 'bg-neon-red/10 border-neon-red text-neon-red' : 'bg-hospital-bg border-bone-white/10 text-bone-white hover:border-bone-white/30'
                }`}
              >
                {React.cloneElement(sound.icon as React.ReactElement, { className: 'w-8 h-8' })}
                <span className="font-bold uppercase tracking-widest text-xs">{sound.label}</span>
              </motion.button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {activeSound && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mt-12 p-8 bg-hospital-bg border-l-4 border-neon-red text-left font-special italic text-lg"
              >
                {activeSound}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* NARRATIVE TIMELINE */}
      <section className="py-24 px-6 relative overflow-hidden">
        <motion.div 
          className="fixed top-0 left-0 w-2 h-full z-40 transition-colors duration-1000 hidden lg:block"
          style={{ backgroundColor: currentIntention }}
        />
        
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold uppercase tracking-[0.2em] mb-24 text-center">Línea de Tiempo Narrativa</h2>
          
          <div className="relative border-l border-bone-white/10 ml-4 md:ml-0">
            {timeline.map((item, idx) => (
              <motion.div
                key={item.scene}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ 
                  opacity: 1, 
                  x: 0,
                  transition: { duration: 0.8 }
                }}
                onViewportEnter={() => setCurrentIntention(item.color)}
                viewport={{ margin: "-10%" }}
                className="mb-24 last:mb-0 pl-10 relative"
              >
                <div className="absolute left-[-5px] top-0 w-[10px] h-[10px] rounded-full bg-neon-red shadow-[0_0_10px_rgba(255,0,0,0.8)]" />
                <span className="text-[10px] font-bold text-neon-red uppercase tracking-[0.5em] mb-2 block">Escena {item.scene}</span>
                <h3 className="text-2xl md:text-3xl font-bold mb-4 uppercase">{item.title}</h3>
                <p className="text-bone-white/60 max-w-xl mb-4 font-special italic">{item.description}</p>
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded">
                  <Activity className="w-3 h-3 opacity-50" />
                  <span className="text-[9px] uppercase tracking-widest font-semibold">{item.musicIntention}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL TWIST */}
      <section className="py-32 bg-medical-gray relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-neon-green/5 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <div className="p-12 border border-neon-green/20 bg-hospital-bg/80 backdrop-blur-md">
            <div className="flex items-center gap-4 mb-8">
              <Skull className="w-10 h-10 text-neon-green" />
              <div className="h-[2px] flex-grow bg-neon-green/20" />
              <Zap className="w-10 h-10 text-neon-green" />
            </div>
            
            <h2 className="text-4xl font-bold uppercase tracking-tighter mb-8 leading-none">
              El Giro Final: <br/> El Milagro de la Donación
            </h2>
            
            <div className="space-y-6 text-xl font-special italic text-bone-white/80 leading-relaxed">
              <p>
                En el momento culminante, la ciencia y el espíritu se entrelazan. El silencio de la desconexión de Renata no es un final vacío, sino un prólogo.
              </p>
              <p>
                La Muchacha de Blanco no es una alucinación; es el recipiente de la última voluntad biológica de Renata. A través de la donación de órganos, el corazón que antes bombeaba bajo el mando del metal, ahora late por cuenta propia en un nuevo cuerpo.
              </p>
              <p className="text-neon-green font-bold not-italic font-montserrat">
                "La muerte no es el cese del sonido, sino el cambio de su partitura."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* QUIZ SECTION */}
      <section className="py-24 px-6 max-w-2xl mx-auto text-center">
        <h2 className="text-2xl font-bold uppercase tracking-[0.2em] mb-12">Zona de Aprendizaje</h2>
        
        <div className="bg-medical-gray p-10 border border-bone-white/5">
          {!quizFinished ? (
            <div className="text-left">
              <div className="flex justify-between items-center mb-8">
                <span className="text-[10px] uppercase font-bold tracking-widest opacity-40">Pregunta {quizStep + 1} de {quiz.length}</span>
                <div className="flex gap-1">
                  {quiz.map((_, i) => (
                    <div key={i} className={`h-1 w-4 ${i <= quizStep ? 'bg-neon-red' : 'bg-white/10'}`} />
                  ))}
                </div>
              </div>
              
              <h3 className="text-xl font-bold mb-8 uppercase tracking-wide leading-tight">
                {quiz[quizStep].question}
              </h3>
              
              <div className="space-y-4">
                {quiz[quizStep].options.map((option, idx) => (
                  <motion.button
                    key={idx}
                    whileHover={{ x: 5, backgroundColor: 'rgba(255,255,255,0.05)' }}
                    onClick={() => handleQuizAnswer(idx)}
                    className="w-full p-4 border border-bone-white/10 text-left hover:border-neon-red/50 transition-colors flex items-center justify-between group"
                  >
                    <span className="text-sm font-medium">{option}</span>
                    <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </motion.button>
                ))}
              </div>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="py-8"
            >
              <div className="mb-6 flex justify-center">
                {quizScore === quiz.length ? (
                  <CheckCircle2 className="w-20 h-20 text-neon-green" />
                ) : (
                  <AlertCircle className="w-20 h-20 text-neon-red" />
                )}
              </div>
              <h3 className="text-3xl font-bold mb-2 uppercase">Diagnóstico Final</h3>
              <p className="text-bone-white/60 mb-8 font-special italic">
                {quizScore === quiz.length 
                  ? "Has captado cada matiz del misterio. Eres un conocedor de la narrativa sonora." 
                  : "Algunos ecos se perdieron en la lluvia. Vuelve a sumergirte en 'La Máquina'."}
              </p>
              <div className="text-5xl font-black mb-12">
                {quizScore} <span className="text-xl opacity-30">/ {quiz.length}</span>
              </div>
              <button
                onClick={resetQuiz}
                className="px-8 py-3 border border-bone-white text-xs font-bold uppercase tracking-widest hover:bg-bone-white hover:text-hospital-bg transition-all"
              >
                Reintentar Test
              </button>
            </motion.div>
          )}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-12 border-t border-bone-white/10 text-center px-6">
        <p className="text-[10px] uppercase tracking-[0.4em] font-bold text-bone-white/30 mb-4">
          La Máquina &bull; Proyecto Narrativo Digital &bull; 2024
        </p>
        <div className="flex justify-center gap-6 opacity-30 hover:opacity-60 transition-opacity">
          <Activity className="w-4 h-4" />
          <Heart className="w-4 h-4" />
          <Stethoscope className="w-4 h-4" />
        </div>
      </footer>
    </div>
  );
}
