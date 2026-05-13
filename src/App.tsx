import { useState, useEffect, ReactNode } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Zap, 
  Activity, 
  Battery, 
  ArrowRight, 
  ArrowLeft, 
  Info, 
  Play, 
  RefreshCcw,
  User,
  Heart,
  Droplet,
  Brain,
  Wind,
  Settings,
  Sun,
  Lightbulb,
  Shield,
  ZapOff,
  Cpu,
  Layers,
  Waves,
  Monitor,
  Smartphone,
  Clock,
  LayoutGrid,
  ExternalLink,
  MessageCircle
} from 'lucide-react';

// Types
type ComponentType = 
  | 'intro' 
  | 'atom'
  | 'electricity'
  | 'materials'
  | 'resistor' 
  | 'capacitor' 
  | 'diode' 
  | 'led'
  | 'dc_motor' 
  | 'servo_motor' 
  | 'breadboard'
  | 'jumper_wire'
  | 'solar'
  | 'battery'
  | 'comp_vs_dev'
  | 'quiz';

export default function App() {
  const [activeTab, setActiveTab] = useState<ComponentType>('intro');

  return (
    <div className="min-h-screen bg-[#FDFCFB] text-slate-900 font-sans selection:bg-orange-100 selection:text-orange-900 pb-20">
      {/* Background Accents */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-20">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] rounded-full bg-orange-200 blur-3xl animate-pulse" />
        <div className="absolute top-[60%] -right-[10%] w-[35%] h-[35%] rounded-full bg-blue-100 blur-3xl" />
      </div>

      <div className="relative max-w-6xl mx-auto px-6 py-8 md:py-12">
        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-3"
          >
            <div className="p-3 bg-orange-500 rounded-2xl shadow-lg shadow-orange-200">
              <Zap className="text-white w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-800">Module 100</h1>
              <p className="text-sm font-medium text-slate-500 uppercase tracking-widest text-[10px]">Fundamental of Electronics</p>
            </div>
          </motion.div>

          <nav className="flex flex-wrap p-1 bg-slate-100/80 backdrop-blur-md rounded-2xl border border-slate-200/50 gap-1">
            {([
              'intro', 'atom', 'electricity', 'materials', 
              'resistor', 'capacitor', 'diode', 'led', 'breadboard', 'jumper_wire',
              'dc_motor', 'servo_motor', 'solar', 'battery', 'comp_vs_dev', 
              'quiz'
            ] as ComponentType[]).map((tab) => (
              <button
                key={tab}
                onClick={() => {
                  setActiveTab(tab);
                }}
                className={`px-4 py-2 text-sm font-medium transition-all duration-300 rounded-xl capitalize ${
                  activeTab === tab 
                    ? 'bg-white text-orange-600 shadow-sm' 
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                {tab}
              </button>
            ))}
          </nav>
        </header>

        {/* Content Area */}
        <main className="relative z-10">
          <AnimatePresence mode="wait">
            {activeTab === 'intro' && (
              <motion.div key="intro">
                <IntroSection onStart={() => setActiveTab('atom')} />
              </motion.div>
            )}
            {activeTab === 'atom' && (
              <motion.div key="atom">
                <AtomSection />
              </motion.div>
            )}
            {activeTab === 'electricity' && (
              <motion.div key="electricity">
                <ElectricitySection />
              </motion.div>
            )}
            {activeTab === 'materials' && (
              <motion.div key="materials">
                <MaterialsSection />
              </motion.div>
            )}
            {activeTab === 'resistor' && (
              <motion.div key="resistor">
                <ResistorSection />
              </motion.div>
            )}
            {activeTab === 'capacitor' && (
              <motion.div key="capacitor">
                <CapacitorSection />
              </motion.div>
            )}
            {activeTab === 'diode' && (
              <motion.div key="diode">
                <DiodeSection title="One-Way Diode" />
              </motion.div>
            )}
            {activeTab === 'led' && (
              <motion.div key="led">
                <LedSection />
              </motion.div>
            )}
            {activeTab === 'dc_motor' && (
              <motion.div key="dc_motor">
                <DcMotorSection />
              </motion.div>
            )}
            {activeTab === 'servo_motor' && (
              <motion.div key="servo_motor">
                <ServoMotorSection />
              </motion.div>
            )}
            {activeTab === 'breadboard' && (
              <motion.div key="breadboard">
                <BreadboardSection />
              </motion.div>
            )}
            {activeTab === 'jumper_wire' && (
              <motion.div key="jumper_wire">
                <JumperWireSection />
              </motion.div>
            )}
            {activeTab === 'solar' && (
              <motion.div key="solar">
                <SolarSection />
              </motion.div>
            )}
            {activeTab === 'battery' && (
              <motion.div key="battery">
                <BatterySection />
              </motion.div>
            )}
            {activeTab === 'comp_vs_dev' && (
              <motion.div key="comp_vs_dev">
                <CompVsDevSection />
              </motion.div>
            )}
            {activeTab === 'quiz' && (
              <motion.div key="quiz">
                <QuizSection />
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>

      {/* Footer */}
      <footer className="mt-20 py-8 border-t border-slate-200 text-center text-sm text-slate-400 font-medium tracking-tight bg-white/50 backdrop-blur-sm">
        Tiny Circuits Lab • 2026
      </footer>
    </div>
  );
}

// --- Components ---

function IntroSection({ onStart }: { onStart: () => void }) {
  return (
    <div className="text-center min-h-[60vh] flex items-center">
      <div className="grid md:grid-cols-2 gap-12 items-center w-full">
        <div className="text-left space-y-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 bg-orange-100 text-orange-600 rounded-full text-xs font-bold uppercase tracking-wider"
          >
            <Zap size={14} /> Junior Engineer Program
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-5xl md:text-7xl font-black leading-[1] text-slate-900 tracking-tight"
          >
            Explore Tiny <br /><span className="text-orange-500">Magic Secrets</span>
          </motion.h2>
          <p className="text-xl text-slate-500 leading-relaxed max-w-md">
            Ever wondered how your remote control or flashlight works? Discover the tiny parts that make electricity zoom!
          </p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex gap-4"
          >
            <button 
              onClick={onStart}
              className="px-8 py-5 bg-slate-900 text-white rounded-2xl font-bold shadow-2xl shadow-slate-300 hover:bg-slate-800 hover:scale-105 active:scale-95 transition-all flex items-center gap-2 text-lg"
            >
              Start Learning <ArrowRight size={22} />
            </button>
          </motion.div>
        </div>
        <div className="relative aspect-square">
          <div className="absolute inset-0 bg-orange-100/50 rounded-[4rem] rotate-6 scale-95" />
          <div className="absolute inset-0 bg-white border border-slate-100 rounded-[4rem] -rotate-3 p-8 shadow-sm overflow-hidden">
            <div className="h-full relative flex items-center justify-center">
              {/* Floating Components Animation - Denser & More Colorful */}
              {[
                { Icon: Activity, color: "text-rose-500", bg: "bg-rose-50", delay: 0 },
                { Icon: Battery, color: "text-blue-500", bg: "bg-blue-50", delay: 1 },
                { Icon: Lightbulb, color: "text-yellow-500", bg: "bg-yellow-50", delay: 2 },
                { Icon: Wind, color: "text-emerald-500", bg: "bg-emerald-50", delay: 0.5 },
                { Icon: Settings, color: "text-indigo-500", bg: "bg-indigo-50", delay: 1.5 },
                { Icon: Cpu, color: "text-slate-700", bg: "bg-slate-100", delay: 2.5 },
                { Icon: Sun, color: "text-orange-500", bg: "bg-orange-50", delay: 3 },
                { Icon: Shield, color: "text-cyan-500", bg: "bg-cyan-50", delay: 0.2 },
                { Icon: Layers, color: "text-violet-500", bg: "bg-violet-50", delay: 1.2 },
                { Icon: Waves, color: "text-blue-600", bg: "bg-blue-100", delay: 2.2 },
                { Icon: Zap, color: "text-amber-500", bg: "bg-amber-50", delay: 0.8 },
                { Icon: Droplet, color: "text-blue-400", bg: "bg-blue-50", delay: 1.8 },
                { Icon: Brain, color: "text-pink-500", bg: "bg-pink-50", delay: 2.8 },
                { Icon: Monitor, color: "text-slate-600", bg: "bg-slate-50", delay: 3.5 },
                { Icon: Smartphone, color: "text-purple-500", bg: "bg-purple-50", delay: 0.6 },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  animate={{ 
                    x: [
                      ((i % 4) - 1.5) * 75 + (Math.random() * 30 - 15), 
                      ((i % 4) - 1.5) * 80 + (Math.random() * 30 - 15),
                      ((i % 4) - 1.5) * 75 + (Math.random() * 30 - 15)
                    ],
                    y: [
                      (Math.floor(i / 4) - 1.5) * 75 + (Math.random() * 30 - 15),
                      (Math.floor(i / 4) - 1.5) * 80 + (Math.random() * 30 - 15),
                      (Math.floor(i / 4) - 1.5) * 75 + (Math.random() * 30 - 15)
                    ],
                    rotate: [0, i % 2 === 0 ? 360 : -360],
                    scale: [0.85, 1.05, 0.85]
                  }}
                  transition={{ 
                    duration: 15 + Math.random() * 10, 
                    repeat: Infinity, 
                    ease: "easeInOut",
                    delay: item.delay 
                  }}
                  className={`absolute ${item.color} ${item.bg} p-3 rounded-2xl shadow-lg border border-white/60 backdrop-blur-sm z-[${15-i}]`}
                >
                  <item.Icon size={28} strokeWidth={2.5} />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AtomSection() {
  const [selectedPart, setSelectedPart] = useState<{name: string, description: string, color: string} | null>(null);

  const particles = {
    proton: {
      name: "Proton",
      description: "Protons live in the center (Nucleus). They have a 'Positive' (+) charge and they never leave home!",
      color: "bg-rose-500"
    },
    neutron: {
      name: "Neutron",
      description: "Neutrons also live in the Nucleus. They are 'Neutral' (0 charge), which means they are like glue that keeps the protons together.",
      color: "bg-slate-400"
    },
    electron: {
      name: "Electron",
      description: "Electrons are fast travelers! They have a 'Negative' (-) charge and zoom around the center in orbits.",
      color: "bg-blue-400"
    }
  };

  return (
    <div className="space-y-12">
      <SectionIntro 
        title="The Atom" 
        subtitle="The Universal LEGO Brick"
        analogy="Imagine a tiny solar system. The center is like the Sun (Nucleus), and tiny planets (Electrons) zoom around it really fast!"
        realLife="Everything around you—your desk, your water, and even YOU—is made of billions of atoms!"
        Icon={Layers}
      />

      <div className="grid lg:grid-cols-2 gap-8">
        <Card title="Atom Visualization (Click the parts!)">
          <div className="h-96 relative flex items-center justify-center p-4">
            {/* Nucleus Area */}
            <div 
              className="w-24 h-24 bg-white/50 rounded-full flex items-center justify-center relative z-10 border-2 border-dashed border-slate-200 cursor-help group"
              onClick={() => setSelectedPart({ name: "Nucleus", description: "This is the center of the atom. It is made of Protons and Neutrons packed tightly together!", color: "bg-orange-100" })}
            >
              <div className="absolute inset-0 flex flex-wrap items-center justify-center p-2">
                {/* Protons and Neutrons */}
                <motion.div 
                   onClick={(e) => { e.stopPropagation(); setSelectedPart(particles.proton); }}
                   className="w-6 h-6 bg-rose-500 rounded-full border-2 border-white shadow-sm cursor-pointer hover:scale-110 transition-transform" 
                />
                <motion.div 
                   onClick={(e) => { e.stopPropagation(); setSelectedPart(particles.neutron); }}
                   className="w-6 h-6 bg-slate-400 rounded-full border-2 border-white shadow-sm cursor-pointer hover:scale-110 transition-transform -ml-2" 
                />
                <motion.div 
                   onClick={(e) => { e.stopPropagation(); setSelectedPart(particles.proton); }}
                   className="w-6 h-6 bg-rose-500 rounded-full border-2 border-white shadow-sm cursor-pointer hover:scale-110 transition-transform -mt-2" 
                />
                <motion.div 
                   onClick={(e) => { e.stopPropagation(); setSelectedPart(particles.neutron); }}
                   className="w-6 h-6 bg-slate-400 rounded-full border-2 border-white shadow-sm cursor-pointer hover:scale-110 transition-transform -ml-2 -mt-2" 
                />
              </div>
            </div>
            
            {/* Electron Orbits */}
            {[1.4, 2.2, 3.0].map((scale, i) => (
              <motion.div 
                key={i}
                animate={{ rotate: 360 }}
                transition={{ duration: 6 + i * 2, repeat: Infinity, ease: "linear" }}
                style={{ width: `${scale * 100}px`, height: `${scale * 100}px` }}
                className="absolute border border-slate-200 rounded-full flex items-center pointer-events-none z-[20]"
              >
                {/* Larger invisible hit area for better touch/click registration */}
                <motion.div 
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedPart(particles.electron);
                  }}
                  className="w-12 h-12 -ml-6 flex items-center justify-center cursor-pointer pointer-events-auto z-50 group"
                >
                  <div className="w-6 h-6 bg-blue-400 rounded-full border-2 border-white shadow-lg group-hover:scale-150 transition-transform duration-200 group-hover:shadow-blue-200 group-hover:shadow-2xl" />
                </motion.div>
              </motion.div>
            ))}

            {/* Instruction overlay if nothing selected */}
            {!selectedPart && (
              <div className="absolute bottom-4 inset-x-0 text-center animate-bounce pointer-events-none">
                <span className="bg-slate-900 text-white text-[10px] px-3 py-1 rounded-full font-bold uppercase tracking-widest">Click a particle!</span>
              </div>
            )}
          </div>
        </Card>

        <Card title="Particle Information">
          <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-6">
            <AnimatePresence mode="wait">
              {selectedPart ? (
                <motion.div 
                  key={selectedPart.name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-6"
                >
                  <div className={`w-28 h-28 rounded-3xl ${selectedPart.color} flex items-center justify-center mx-auto shadow-2xl border-4 border-white`}>
                    {selectedPart.name === 'Electron' ? <Waves className="text-white" size={48} /> : 
                     selectedPart.name === 'Proton' ? <Zap className="text-white" size={48} /> : 
                     <Activity className="text-white" size={48} />}
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-4xl font-black text-slate-900 tracking-tighter">{selectedPart.name}</h4>
                    <p className="text-slate-500 font-medium leading-relaxed max-w-sm mx-auto">
                      {selectedPart.description}
                    </p>
                  </div>
                  <button 
                    onClick={() => setSelectedPart(null)}
                    className="text-xs font-bold text-slate-400 hover:text-slate-600 flex items-center gap-2 mx-auto uppercase tracking-widest"
                  >
                    <RefreshCcw size={12} /> Clear Info
                  </button>
                </motion.div>
              ) : (
                <motion.div 
                   initial={{ opacity: 0 }}
                   animate={{ opacity: 1 }}
                   className="space-y-6 text-slate-300 italic"
                >
                  <div className="w-20 h-20 bg-slate-50 rounded-[2rem] flex items-center justify-center mx-auto">
                    <Info size={40} opacity={0.3} />
                  </div>
                  <p>Click on the Protons, Neutrons, or Electrons to see their secrets! 🔍</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Card>
      </div>
    </div>
  );
}

function ElectricitySection() {
  return (
    <div className="space-y-12">
      <SectionIntro 
        title="Electricity & Current" 
        subtitle="The Jumping Electrons"
        analogy="Think of a river. Current is how fast the water is flowing! If the river is wide and fast, there's lots of power. If it's a tiny trickle, there's less."
        realLife="Electric current travels down the wires in your house to power your TV and fridge!"
        Icon={Waves}
      />

      <div className="grid lg:grid-cols-2 gap-8">
        <Card title="Power Flow">
          <div className="h-80 flex flex-col justify-center space-y-12 px-4">
            <div className="h-16 bg-slate-200 rounded-full overflow-hidden relative border-4 border-white shadow-inner">
              <motion.div 
                animate={{ x: [-200, 600] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 flex items-center justify-around"
              >
                {[1, 2, 3, 4, 5, 6].map(i => (
                  <Zap key={i} className="text-yellow-400 fill-yellow-400" size={32} />
                ))}
              </motion.div>
            </div>
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 text-center">
              <p className="font-bold text-slate-700">Electricity is NOT magic.</p>
              <p className="text-sm text-slate-500">It is just a team of electrons moving TOGETHER through a metal wire!</p>
            </div>
          </div>
        </Card>

        <Card title="What is Current?">
          <div className="h-full flex flex-col items-center justify-center p-8 space-y-8 text-center">
            <motion.div 
               animate={{ y: [0, -10, 0] }}
               transition={{ duration: 2, repeat: Infinity }}
               className="w-24 h-24 bg-orange-100 rounded-full flex items-center justify-center border-4 border-orange-50 shadow-xl"
            >
              <Zap className="text-orange-500" size={48} />
            </motion.div>
            <div className="space-y-2">
              <p className="text-2xl font-black text-slate-900">Flow = Speed</p>
              <p className="text-slate-500 font-medium leading-relaxed">
                When you flip a switch, the electrons start moving almost instantly! Scientists call this flow of electrons 'Electric Current'.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

function MaterialsSection() {
  const [activeTest, setActiveTest] = useState<number | null>(null);
  
  const materials = [
    { name: "Silver Spoon", type: "Conductor", icon: "🥄", allows: true, description: "Metals are the BEST bridges for electricity!" },
    { name: "Rubber Duck", type: "Insulator", icon: "🦆", allows: false, description: "Rubber is like a giant wall that stops electrons." },
    { name: "Copper Wire", type: "Conductor", icon: "➰", allows: true, description: "Copper helps electricity travel long distances." },
    { name: "Wooden Stick", type: "Insulator", icon: "🪵", allows: false, description: "Wood keeps the electrons trapped inside." }
  ];

  return (
    <div className="space-y-12">
      <SectionIntro 
        title="Conductors & Insulators" 
        subtitle="The Bridges and the Walls"
        analogy="Conductors are like open bridges. Insulators are like locked doors. Electricity can only cross the bridges!"
        realLife="Wires have metal inside (Conductor) but rubber on the outside (Insulator) to keep you safe!"
        Icon={Shield}
      />

      <div className="grid lg:grid-cols-2 gap-8">
        <Card title="Test the Material">
          <div className="grid grid-cols-2 gap-4 p-4">
            {materials.map((m, i) => (
              <button 
                key={i}
                onClick={() => setActiveTest(i)}
                className={`p-6 rounded-[2rem] border-2 transition-all flex flex-col items-center gap-3 ${
                  activeTest === i 
                    ? 'bg-slate-900 text-white border-slate-900 translate-y-[-4px] shadow-xl' 
                    : 'bg-white border-slate-100 hover:border-slate-300'
                }`}
              >
                <span className="text-4xl">{m.icon}</span>
                <span className="font-bold text-sm">{m.name}</span>
              </button>
            ))}
          </div>
        </Card>

        <Card title="The Verdict">
          <div className="h-full flex flex-col items-center justify-center p-8 text-center space-y-6">
            <AnimatePresence mode="wait">
              {activeTest !== null ? (
                <motion.div 
                  key={activeTest}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-6"
                >
                  <div className={`w-28 h-28 rounded-full flex items-center justify-center mx-auto shadow-2xl ${
                    materials[activeTest].allows ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
                  }`}>
                    {materials[activeTest].allows ? <Zap size={48} /> : <ZapOff size={48} />}
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-3xl font-black text-slate-900">{materials[activeTest].type}</h4>
                    <p className="text-slate-500 leading-relaxed max-w-xs mx-auto">
                      {materials[activeTest].description}
                    </p>
                  </div>
                </motion.div>
              ) : (
                <div className="text-slate-300 italic flex flex-col items-center gap-4">
                  <Shield size={64} opacity={0.2} />
                  Select an object on the left to test it!
                </div>
              )}
            </AnimatePresence>
          </div>
        </Card>
      </div>
    </div>
  );
}

function LedSection() {
  const [isOn, setIsOn] = useState(false);

  return (
    <div className="space-y-12">
      <SectionIntro 
        title="The LED" 
        subtitle="The Light Messenger"
        analogy="An LED is like a special lightbulb that only works when you look at it from the front. It says, 'Hey! Electricity is here!'"
        realLife="The power lights on your TV, your phone screen, and traffic lights are all made of LEDs!"
        Icon={Lightbulb}
      />

      <div className="flex justify-center -mt-6 mb-8">
        <div className="bg-white border-2 border-slate-100 rounded-3xl p-6 shadow-sm flex flex-col items-center gap-4 transition-transform hover:scale-105">
           <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Schematic Symbol</div>
           <div className="flex items-center px-8 relative">
              <div className="w-8 h-1 bg-slate-900" />
              <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M10 10V30L30 20L10 10Z" fill="white" stroke="#0f172a" strokeWidth="3" strokeLinejoin="round"/>
                <path d="M30 10V30" stroke="#0f172a" strokeWidth="3" strokeLinecap="round"/>
                {/* Emission arrows */}
                <path d="M25 5L32 0" stroke="#0f172a" strokeWidth="2" strokeLinecap="round"/>
                <path d="M30 0L32 0L32 2" stroke="#0f172a" strokeWidth="2" strokeLinecap="round"/>
                <path d="M33 10L40 5" stroke="#0f172a" strokeWidth="2" strokeLinecap="round"/>
                <path d="M38 5L40 5L40 7" stroke="#0f172a" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              <div className="w-8 h-1 bg-slate-900" />
           </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <Card title="Circuit Builder">
          <div className="h-80 flex flex-col items-center justify-center space-y-12 px-4">
             {/* Battery & Wire */}
             <div className="relative w-full flex items-center justify-center">
                <div className="w-16 h-28 bg-slate-800 rounded-2xl flex flex-col items-center justify-between p-2 text-white font-black text-[10px] shadow-xl">
                  <div className="w-6 h-2 bg-slate-600 rounded-full" />
                  9V BATTERY
                  <div className="w-full flex justify-around">
                     <span className="text-orange-400">+</span>
                     <span className="text-blue-400">-</span>
                  </div>
                </div>
                
                {/* Wires */}
                <div className="w-32 h-1 bg-slate-300 relative">
                   {isOn && (
                     <motion.div 
                       animate={{ x: [-40, 120] }} 
                       transition={{ duration: 0.5, repeat: Infinity, ease: "linear" }}
                       className="w-4 h-1 bg-yellow-400 absolute rounded-full shadow-[0_0_8px_yellow]" 
                     />
                   )}
                </div>

                {/* The LED Case */}
                <div className="relative group cursor-pointer" onClick={() => setIsOn(!isOn)}>
                  <div className={`w-28 h-28 rounded-t-full flex items-center justify-center border-4 border-slate-100 shadow-xl transition-all duration-500 ${
                    isOn ? 'bg-orange-500 scale-110' : 'bg-slate-200'
                  }`}>
                    <Lightbulb className={isOn ? 'text-white' : 'text-slate-400'} size={48} />
                  </div>
                  <div className="h-6 w-28 bg-slate-300 rounded-b-xl" />
                  {isOn && (
                    <motion.div 
                      animate={{ opacity: [0.1, 0.4, 0.1], scale: [1, 1.5, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute inset-0 bg-orange-400 blur-3xl -z-10 rounded-full"
                    />
                  )}
                </div>
             </div>

             <button 
               onClick={() => setIsOn(!isOn)}
               className="px-10 py-5 bg-slate-900 text-white rounded-3xl font-black shadow-2xl hover:bg-slate-800 active:scale-95 transition-all text-xl"
             >
               {isOn ? "Turn Off" : "Flicker On!"}
             </button>
          </div>
        </Card>

        <Card title="What makes it special?">
          <div className="h-full flex flex-col items-center justify-center p-8 space-y-6 text-center">
            <div className="bg-yellow-50 p-6 rounded-[2.5rem] border border-yellow-100">
               <p className="text-yellow-700 font-bold leading-relaxed">
                 "LED stands for Light Emitting Diode. It's a diode that is so happy to see electricity that it starts to SHINE!"
               </p>
            </div>
            <p className="text-slate-500 font-medium max-w-xs mx-auto">
              LEDs are much better than old lightbulbs because they don't get hot and they last for a very long time.
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}

function SolarSection() {
  const [sunIntensity, setSunIntensity] = useState(20);

  return (
    <div className="space-y-12">
      <SectionIntro 
        title="Solar Energy" 
        subtitle="Power from the Stars"
        analogy="A solar panel is like a leaf on a tree. It catches the sunshine and turns it into food (energy) for the machine!"
        realLife="Solar panels on roofs create electricity for entire houses without using any batteries!"
        Icon={Sun}
      />

      <div className="grid lg:grid-cols-2 gap-8">
        <Card title="The Sun Catcher">
          <div className="space-y-12 py-4 flex flex-col items-center px-4">
             <div className="relative w-full h-40 flex items-center justify-center">
                <motion.div 
                  animate={{ 
                    scale: 0.5 + (sunIntensity / 100),
                    opacity: 0.5 + (sunIntensity / 200)
                  }}
                  className="w-32 h-32 bg-yellow-400 rounded-full shadow-[0_0_100px_rgba(250,204,21,0.6)] flex items-center justify-center relative"
                >
                  <Sun className="text-white" size={48} />
                </motion.div>
             </div>

             <div className="w-full space-y-6">
                <div className="flex justify-between font-black text-xs text-slate-400 uppercase tracking-widest">
                  <span>Cloudy Day</span>
                  <span>Super Sunny!</span>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max="100" 
                  value={sunIntensity} 
                  onChange={(e) => setSunIntensity(parseInt(e.target.value))}
                  className="w-full h-4 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-yellow-400"
                />
                
                <div className="grid grid-cols-2 gap-4">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="aspect-video bg-blue-900 rounded-xl relative overflow-hidden border-2 border-white shadow-lg">
                      <div className="absolute inset-0 grid grid-cols-4 grid-rows-2 gap-[1px]">
                         {Array.from({ length: 8 }).map((_, j) => (
                           <div key={j} className="bg-blue-800 flex items-center justify-center">
                             <div className="w-1 h-1 bg-blue-400/20 rounded-full" />
                           </div>
                         ))}
                      </div>
                      <motion.div 
                        initial={false}
                        animate={{ opacity: sunIntensity / 100 }}
                        className="absolute inset-0 bg-yellow-400 mix-blend-overlay"
                      />
                    </div>
                  ))}
                </div>
             </div>
          </div>
        </Card>

        <Card title="Energy Output">
          <div className="h-full flex flex-col items-center justify-center p-8 space-y-10 text-center">
            <div className="relative">
              <Zap className={sunIntensity > 50 ? "text-orange-500 fill-orange-500" : "text-slate-300"} size={100} />
              {sunIntensity > 0 && (
                <motion.div 
                  className="absolute inset-0 flex justify-center items-center"
                  animate={{ y: [0, -40], opacity: [0, 1, 0] }}
                  transition={{ duration: 2 / (sunIntensity / 20 + 0.1), repeat: Infinity }}
                >
                  <div className="px-3 py-1 bg-white rounded-full shadow-lg text-xs font-black text-orange-500">+1 POWER</div>
                </motion.div>
              )}
            </div>
            <div className="space-y-4">
              <h4 className="font-black text-3xl text-slate-900">
                {sunIntensity === 0 ? "No Power" : sunIntensity < 50 ? "Low Energy" : "Clean Power!"}
              </h4>
              <p className="text-slate-500 max-w-xs mx-auto">
                Solar energy is great because it never runs out as long as the sun is shining!
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

function BatterySection() {
  const [primaryLevel, setPrimaryLevel] = useState(100);
  const [secondaryLevel, setSecondaryLevel] = useState(100);
  const [isDraining, setIsDraining] = useState(false);

  useEffect(() => {
    let interval: any;
    if (isDraining) {
      interval = setInterval(() => {
        setPrimaryLevel(p => Math.max(p - 1, 0));
        setSecondaryLevel(s => Math.max(s - 1, 0));
      }, 30); // Faster drain for "finish completely" feel
    }
    return () => clearInterval(interval);
  }, [isDraining]);

  // Handle drain to zero behavior
  useEffect(() => {
    if (primaryLevel === 0 && secondaryLevel === 0) {
      setIsDraining(false);
    }
  }, [primaryLevel, secondaryLevel]);

  const BatteryVisual = ({ level, type }: { level: number, type: 'primary' | 'secondary' }) => {
    if (type === 'primary') {
      return (
        <div className="flex flex-col items-center">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">
            Primary (Alkaline)
          </p>
          
          {/* Duracell-style copper top */}
          <div className="w-8 h-3 bg-orange-400 rounded-t-lg border-x-4 border-t-4 border-orange-600 shadow-sm relative z-10" />
          
          <div className="w-32 h-64 rounded-2xl border-4 border-slate-900 relative overflow-hidden flex flex-col justify-end shadow-2xl transition-all bg-slate-900">
            {/* Copper shoulder */}
            <div className="absolute top-0 inset-x-0 h-16 bg-gradient-to-b from-orange-400 to-orange-600 border-b-2 border-slate-900/50" />
            
            {/* Charge Level Fill */}
            <motion.div 
              animate={{ 
                height: `${level}%`,
                backgroundColor: level < 20 ? '#ef4444' : '#334155'
              }}
              style={{ backgroundColor: '#1e293b' }} // Base color of the "empty" part
              className="w-full absolute bottom-0 z-0 opacity-50"
            />
            
            <motion.div 
              animate={{ height: `${level}%` }}
              className={`w-full absolute bottom-0 z-10 ${level < 20 ? 'bg-rose-500' : 'bg-slate-700'} shadow-[0_0_15px_rgba(0,0,0,0.3)]`}
            />

            {/* Labels */}
            <div className="absolute inset-0 flex flex-col justify-between p-4 pointer-events-none z-20">
              <div className="flex justify-between items-start pt-2">
                <span className="text-white/20 font-black text-2xl italic">AA</span>
                <span className="text-orange-200 font-black text-2xl">+</span >
              </div>
              <div className="flex flex-col items-center">
                 <span className="text-white font-black text-3xl">{level}%</span>
                 <p className="text-white/30 text-[8px] font-black uppercase tracking-tighter">Single Use Only</p>
              </div>
              <div className="flex justify-center pb-2">
                <span className="text-white/30 font-black text-2xl">-</span>
              </div>
            </div>
            
            {/* Plastic wrap shine */}
            <div className="absolute inset-y-0 left-2 w-4 bg-white/5 z-30" />
          </div>
        </div>
      );
    }

    // Secondary - The Yellow Industrial Box from your image
    return (
      <div className="flex flex-col items-center">
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">
          Secondary (Rechargeable Box)
        </p>
        
        {/* Terminal Knobs like in the image */}
        <div className="w-full flex justify-between px-10 mb-[-12px] z-20">
          <div className="flex flex-col items-center">
             <div className="w-6 h-6 bg-slate-900 rounded-full border-b-4 border-slate-700 shadow-lg relative">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-slate-400 rounded-full" />
             </div>
             <p className="text-[8px] font-black text-slate-400 mt-1">POS (+)</p>
          </div>
          <div className="flex flex-col items-center">
             <div className="w-6 h-6 bg-slate-900 rounded-full border-b-4 border-slate-700 shadow-lg relative">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-slate-400 rounded-full" />
             </div>
             <p className="text-[8px] font-black text-slate-400 mt-1">NEG (-)</p>
          </div>
        </div>

        {/* Black Top Plate with bevel */}
        <div className="w-48 h-8 bg-slate-900 rounded-t-2xl border-4 border-slate-800 shadow-inner relative z-10" />
        
        {/* Yellow Body */}
        <div className="w-48 h-52 bg-[#eab308] rounded-b-3xl border-x-4 border-b-4 border-slate-900 relative overflow-hidden flex flex-col justify-end shadow-2xl group transition-transform">
          {/* Subtle Grid dots from image */}
          <div className="absolute inset-0 grid grid-cols-4 p-6 opacity-30 gap-y-10">
             {[...Array(16)].map((_, i) => (
               <div key={i} className="w-1.5 h-1.5 bg-black/40 rounded-full" />
             ))}
          </div>

          {/* Charge Matrix Effect */}
          <motion.div 
            animate={{ 
              height: `${level}%`,
              opacity: level > 0 ? 0.3 : 0
            }}
            className="w-full absolute bottom-0 bg-cyan-400 mix-blend-overlay z-10"
          />

          {/* Industrial Labels */}
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center p-4">
             <div className="w-full flex flex-col items-center space-y-1">
                <div className="px-2 py-0.5 bg-slate-900 text-yellow-400 text-[8px] font-black rounded-md uppercase mb-2">
                   Ultra-Charge High Cap
                </div>
                <span className="text-slate-900 font-black text-5xl tracking-tighter tabular-nums">{level}%</span>
                <p className="text-slate-900/60 text-[9px] font-black uppercase tracking-widest mt-1">Refill-Series</p>
             </div>
          </div>

          {/* Shading/Depth */}
          <div className="absolute inset-y-0 left-0 w-8 bg-black/5" />
          <div className="absolute inset-y-0 right-0 w-8 bg-white/5" />
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-12">
      <SectionIntro 
        title="Batteries" 
        subtitle="Stored Energy Jars"
        analogy="Think of a battery like a lunchbox. A Primary battery comes with food but you throw the box away after eating. A Secondary lunchbox can be refilled every single day!"
        realLife="Toys often use Primary AA batteries. Your Phone and Laptop use Secondary batteries!"
        Icon={Battery}
      />

      <div className="flex justify-center -mt-6 mb-8">
        <div className="bg-white border-2 border-slate-100 rounded-3xl p-6 shadow-sm flex flex-col items-center gap-4 transition-transform hover:scale-105">
           <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Schematic Symbol</div>
           <div className="flex items-center px-8">
              <div className="w-12 h-1 bg-slate-900" />
              <div className="flex gap-[3px] items-center">
                 <div className="flex flex-col items-center px-1">
                    <div className="w-[3px] h-10 bg-slate-900 rounded-full" />
                    <span className="text-[10px] font-black absolute translate-y-6 text-slate-400">+</span>
                 </div>
                 <div className="w-[3px] h-5 bg-slate-900 rounded-full" />
                 <div className="w-[3px] h-10 bg-slate-900 rounded-full" />
                 <div className="flex flex-col items-center px-1">
                    <div className="w-[3px] h-5 bg-slate-900 rounded-full" />
                    <span className="text-[10px] font-black absolute translate-y-6 text-slate-400">-</span>
                 </div>
              </div>
              <div className="w-12 h-1 bg-slate-900" />
           </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <Card title="Pencil Battery Drain Lab">
          <div className="space-y-12 py-10 px-4 flex flex-col items-center">
            <div className="grid grid-cols-2 gap-8 w-full max-w-md">
              <BatteryVisual level={primaryLevel} type="primary" />
              <BatteryVisual level={secondaryLevel} type="secondary" />
            </div>

            <div className="w-full flex flex-col items-center gap-6">
              <button 
                disabled={primaryLevel === 0 && secondaryLevel === 0}
                onClick={() => {
                  if (primaryLevel > 0 || secondaryLevel > 0) {
                    setIsDraining(!isDraining);
                  }
                }}
                className={`w-full max-w-sm px-12 py-6 rounded-3xl font-black text-xl shadow-2xl transition-all flex items-center justify-center gap-3 ${
                  primaryLevel === 0 && secondaryLevel === 0 ? 'bg-slate-200 text-slate-400 cursor-not-allowed opacity-50' : 
                  isDraining ? 'bg-rose-100 text-rose-600 scale-95' : 'bg-slate-900 text-white hover:scale-105 active:scale-95'
                }`}
              >
                {isDraining ? (
                  <>
                    <Activity className="animate-pulse" /> Stop Using
                  </>
                ) : (
                  <>
                    <Zap /> Turn Device ON
                  </>
                )}
              </button>

              <div className="flex gap-4 w-full max-w-sm">
                {primaryLevel === 0 && !isDraining && (
                  <button 
                    onClick={() => setPrimaryLevel(100)}
                    className="flex-1 px-4 py-4 bg-slate-100 text-slate-600 rounded-2xl font-black text-[10px] uppercase border-2 border-slate-200 hover:bg-white hover:border-orange-400 hover:text-orange-600 transition-all shadow-sm"
                  >
                    Buy New Primary 🛒
                  </button>
                )}
                {secondaryLevel < 100 && !isDraining && (
                  <button 
                    onClick={() => setSecondaryLevel(100)}
                    className="flex-1 px-4 py-4 bg-cyan-500 text-white rounded-2xl font-black text-[10px] uppercase shadow-lg shadow-cyan-200 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2"
                  >
                    <RefreshCcw size={14} className="animate-spin-slow" /> Recharge ⚡
                  </button>
                )}
              </div>
            </div>
          </div>
        </Card>

        <Card title="Sustainability Lab">
          <div className="h-full flex flex-col items-center justify-center p-8 text-center space-y-8">
             <div className="relative">
                <div className="w-32 h-32 bg-cyan-100 rounded-full flex items-center justify-center rotate-12">
                   <Battery className="text-cyan-500" size={64} />
                </div>
                <div className="absolute -bottom-2 -right-2 bg-white rounded-2xl shadow-xl p-3 border-2 border-cyan-50">
                   <RefreshCcw className="text-cyan-500 animate-spin-slow" size={32} />
                </div>
             </div>
             <div className="space-y-4">
                <div className="bg-slate-50 p-6 rounded-[2.5rem] border border-slate-100 italic">
                  <p className="text-slate-600 font-bold leading-relaxed">
                    "Tashi says: Secondary batteries use special chemistry (like Lithium) that can reverse the drain. Just like charging your phone every night!"
                  </p>
                </div>
                <div className="flex flex-col gap-3">
                   <div className="p-4 bg-rose-50 rounded-2xl text-left border border-rose-100 flex items-center gap-4">
                      <div className="w-10 h-10 bg-rose-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <ZapOff className="text-rose-600" size={20} />
                      </div>
                      <div>
                        <p className="font-black text-rose-600 text-[10px] uppercase">Primary Limit</p>
                        <p className="text-sm font-bold text-slate-800">Use once &rarr; Trash</p>
                      </div>
                   </div>
                   <div className="p-4 bg-cyan-50 rounded-2xl text-left border border-cyan-100 flex items-center gap-4">
                      <div className="w-10 h-10 bg-cyan-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <RefreshCcw className="text-cyan-600" size={20} />
                      </div>
                      <div>
                        <p className="font-black text-cyan-600 text-[10px] uppercase">Secondary Power</p>
                        <p className="text-sm font-bold text-slate-800">Use &rarr; Recharge &rarr; Repeat</p>
                      </div>
                   </div>
                </div>
             </div>
          </div>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <Card title="Series Connection (Strength)">
          <div className="h-full flex flex-col items-center justify-between p-8 space-y-10">
            <div className="flex items-center">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center">
                  <div className="w-12 h-20 bg-slate-900 rounded-lg border-2 border-slate-700 relative flex items-center justify-center overflow-hidden">
                    <div className="absolute top-0 w-3 h-1 bg-orange-400 rounded-t-sm" />
                    <span className="text-white/20 font-black text-[8px] rotate-90">1.5V</span>
                  </div>
                  {i < 3 && <div className="w-4 h-[2px] bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.8)]" />}
                </div>
              ))}
            </div>
            
            <div className="text-center space-y-3">
              <div className="inline-flex flex-col bg-blue-50 px-8 py-4 rounded-[2rem] border border-blue-100 shadow-sm">
                <p className="text-[10px] font-black text-blue-500 uppercase tracking-widest">Combined Strength</p>
                <div className="flex items-baseline justify-center gap-1">
                   <p className="text-4xl font-black text-slate-900">4.5</p>
                   <p className="text-sm font-bold text-slate-500">Volts</p>
                </div>
              </div>
              <p className="text-xs text-slate-500 font-medium max-w-sm">
                "Pema says: Series is like stacking batteries to reach a high shelf. Each one adds its power together!"
              </p>
            </div>
          </div>
        </Card>

        <Card title="Parallel Connection (Life)">
          <div className="h-full flex flex-col items-center justify-between p-8 space-y-10">
             <div className="flex flex-col gap-2 relative">
                <div className="absolute -left-4 inset-y-0 w-1 bg-emerald-500 rounded-full" />
                <div className="absolute -right-4 inset-y-0 w-1 bg-emerald-500 rounded-full" />
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex items-center justify-center">
                    <div className="w-28 h-10 bg-slate-900 rounded-lg border-2 border-slate-700 relative flex items-center justify-center">
                      <div className="absolute right-0 w-1 h-3 bg-orange-400 rounded-r-sm" />
                      <span className="text-white/10 font-black text-[8px]">1000 mAh</span>
                    </div>
                  </div>
                ))}
             </div>

             <div className="text-center space-y-3">
              <div className="inline-flex flex-col bg-emerald-50 px-8 py-4 rounded-[2rem] border border-emerald-100 shadow-sm">
                <p className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">Combined Capacity</p>
                <div className="flex items-baseline justify-center gap-1">
                   <p className="text-4xl font-black text-slate-900">3000</p>
                   <p className="text-sm font-bold text-slate-500">mAh</p>
                </div>
              </div>
              <p className="text-xs text-slate-500 font-medium max-w-sm">
                "Tashi says: Parallel is like a team of friends holding a heavy box. It doesn't make the box lighter, but they can hold it much longer!"
              </p>
            </div>
          </div>
        </Card>
      </div>

      <Card title="When to use what?">
        <div className="grid md:grid-cols-2 gap-6 p-2">
           <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100 space-y-4">
              <div className="flex items-center gap-3">
                 <div className="p-2 bg-blue-100 text-blue-600 rounded-xl"><Zap size={20} /></div>
                 <h5 className="font-black text-slate-900 uppercase text-xs tracking-widest">Use Series for...</h5>
              </div>
              <ul className="space-y-2">
                 {["High power toys", "Electric Cars", "Big Flashlights"].map(item => (
                   <li key={item} className="flex items-center gap-2 text-sm text-slate-600 font-medium">
                      <div className="w-1.5 h-1.5 bg-blue-400 rounded-full" /> {item}
                   </li>
                 ))}
              </ul>
           </div>
           <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100 space-y-4">
              <div className="flex items-center gap-3">
                 <div className="p-2 bg-emerald-100 text-emerald-600 rounded-xl"><Clock size={20} /></div>
                 <h5 className="font-black text-slate-900 uppercase text-xs tracking-widest">Use Parallel for...</h5>
              </div>
              <ul className="space-y-2">
                 {["Solar power backup", "Long-life sensors", "Emergency Lights"].map(item => (
                   <li key={item} className="flex items-center gap-2 text-sm text-slate-600 font-medium">
                      <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full" /> {item}
                   </li>
                 ))}
              </ul>
           </div>
        </div>
      </Card>
    </div>
  );
}

function CompVsDevSection() {
  return (
    <div className="space-y-12">
      <SectionIntro 
        title="Parts vs Machines" 
        subtitle="Ingredients vs The Cake"
        analogy="Components are the ingredients (sugar, flour). Electronic Devices are the finished cake you can eat!"
        realLife="The Resistor is a component. Your Playstation or Laptop is a device!"
        Icon={Cpu}
      />

      <div className="grid lg:grid-cols-2 gap-8">
        <Card title="Electronic Components">
          <div className="space-y-8 p-4">
             <div className="grid grid-cols-2 gap-4">
                {[
                  { name: "Resistor", icon: <Activity size={24} /> },
                  { name: "Capacitor", icon: <Battery size={24} /> },
                  { name: "LED", icon: <Lightbulb size={24} /> },
                  { name: "Sensor", icon: <Waves size={24} /> },
                ].map((c) => (
                  <div key={c.name} className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col items-center gap-2 group hover:bg-orange-50 hover:border-orange-100 transition-all">
                    <div className="p-3 bg-white rounded-xl shadow-sm group-hover:text-orange-500">{c.icon}</div>
                    <span className="font-black text-[10px] text-slate-500 uppercase">{c.name}</span>
                  </div>
                ))}
             </div>
             <p className="text-sm text-slate-500 text-center font-medium leading-relaxed bg-slate-100/50 p-4 rounded-xl italic">
               "Components are tiny parts that only do ONE thing really well."
             </p>
          </div>
        </Card>

        <Card title="Electronic Devices">
          <div className="space-y-8 p-4">
            <div className="grid grid-cols-2 gap-4">
                {[
                  { name: "Robot", icon: "🤖" },
                  { name: "Tablet", icon: "📱" },
                  { name: "Camera", icon: "📷" },
                  { name: "Radio", icon: "📻" },
                ].map((d) => (
                  <div key={d.name} className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col items-center gap-2 group hover:bg-blue-50 hover:border-blue-100 transition-all">
                    <div className="text-3xl">{d.icon}</div>
                    <span className="font-black text-[10px] text-slate-500 uppercase">{d.name}</span>
                  </div>
                ))}
            </div>
            <p className="text-sm text-slate-500 text-center font-medium leading-relaxed bg-slate-100/50 p-4 rounded-xl italic">
               "Devices use HUNDREDS of components to do amazing things together."
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}

function ResistorSection() {
  const [resistance, setResistance] = useState(50);
  
  return (
    <div className="space-y-12">
      <SectionIntro 
        title="The Resistor" 
        subtitle="The Traffic Controller"
        analogy="Imagine a narrow hallway where you have to crawl. It slows you down! A resistor does the same to electricity by making the path narrow."
        realLife="Used in dimming light switches or making your speaker volume softer!"
        Icon={Activity}
      />

      <div className="flex justify-center -mt-6 mb-8">
        <div className="bg-white border-2 border-slate-100 rounded-3xl p-6 shadow-sm flex flex-col items-center gap-4 transition-transform hover:scale-105">
           <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Schematic Symbol</div>
           <div className="flex items-center px-8">
              <div className="w-8 h-1 bg-slate-900" />
              <svg width="60" height="40" viewBox="0 0 60 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M0 20L5 20L10 10L20 30L30 10L40 30L50 10L55 20L60 20" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <div className="w-8 h-1 bg-slate-900" />
           </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <Card title="Interactive Simulation">
          <div className="space-y-12 py-8 px-4">
            <div className="relative h-28 bg-slate-100 rounded-3xl flex items-center px-4 border border-slate-200 overflow-hidden shadow-inner">
               {/* Connections */}
              <div className="absolute inset-y-0 left-0 w-16 bg-slate-200 flex items-center justify-center">
                 <div className="w-full h-1 bg-slate-400" />
              </div>
              <div className="absolute inset-y-0 right-0 w-16 bg-slate-200 flex items-center justify-center">
                 <div className="w-full h-1 bg-slate-400" />
              </div>
              
              {/* Pipe Visual */}
              <div className="w-full h-14 bg-slate-300 rounded-2xl relative overflow-hidden flex items-center border-t-2 border-b-2 border-slate-400">
                <motion.div 
                  animate={{ height: `${100 - (resistance * 0.8) + 10}%` }}
                  className="absolute inset-x-12 bg-slate-500/80 rounded-md mx-auto transition-all duration-300 z-10" 
                />
                
                {/* Electrons */}
                <div className="absolute inset-0 flex items-center justify-around z-20">
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                    <motion.div 
                      key={i}
                      animate={{ x: [-80, 500] }}
                      transition={{ 
                        duration: (resistance / 20) + 1.5, 
                        repeat: Infinity, 
                        ease: "linear",
                        delay: i * 0.3
                      }}
                      className="w-4 h-4 bg-yellow-400 rounded-full shadow-[0_0_10px_rgba(250,204,21,0.8)] border border-yellow-200"
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-6 pt-4">
              <div className="flex justify-between font-black text-xs text-slate-400 uppercase tracking-widest">
                <span>Wide Path</span>
                <span>Narrow Path</span>
              </div>
              <input 
                type="range" 
                min="10" 
                max="90" 
                value={resistance} 
                onChange={(e) => setResistance(parseInt(e.target.value))}
                className="w-full h-4 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-orange-500"
              />
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex items-center justify-between">
                <span className="font-bold text-slate-500">Resistance Power</span>
                <span className="text-2xl font-black text-slate-800">{resistance}%</span>
              </div>
            </div>
          </div>
        </Card>

        <Card title="The Result">
          <div className="h-full flex flex-col items-center justify-center space-y-12 py-12">
            <motion.div 
              animate={{ 
                opacity: (100 - resistance) / 100 + 0.1,
                scale: (100 - resistance) / 150 + 0.6,
              }}
              className="relative"
            >
              <div className="absolute inset-0 blur-3xl bg-orange-400 opacity-50" style={{ transform: `scale(${ (100 - resistance) / 50 })` }} />
              <div className="w-40 h-40 bg-white rounded-full flex items-center justify-center shadow-2xl relative border-4 border-slate-50">
                <Zap size={80} className="text-orange-500" />
              </div>
            </motion.div>
            <div className="text-center space-y-2">
              <h4 className="font-black text-3xl text-slate-800 tracking-tight">
                {resistance > 70 ? "Dim Light" : resistance < 30 ? "Full Energy!" : "Medium Power"}
              </h4>
              <p className="text-slate-500 max-w-[280px] leading-relaxed mx-auto">
                Higher resistance means fewer electrons can pass through, so the light gets dimmer!
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

function CapacitorSection() {
  const [charge, setCharge] = useState(0);
  const [charging, setCharging] = useState(false);
  const [isDischarging, setIsDischarging] = useState(false);

  useEffect(() => {
    let interval: any;
    if (charging && charge < 100) {
      interval = setInterval(() => {
        setCharge(c => Math.min(c + 1, 100));
      }, 20);
    } else if (isDischarging && charge > 0) {
      interval = setInterval(() => {
        setCharge(c => Math.max(c - 2, 0));
      }, 40);
    } else {
      setCharging(false);
      if (charge === 0) setIsDischarging(false);
    }
    return () => clearInterval(interval);
  }, [charging, charge, isDischarging]);

  return (
    <div className="space-y-12">
      <SectionIntro 
        title="The Capacitor" 
        subtitle="The Energy Bucket"
        analogy="Think of a water tank. You can fill it up slowly and then dump all the water at once for a big splash! A capacitor holds energy exactly like that."
        realLife="Camera flash - it fills up slowly, then makes a HUGE burst of light!"
        Icon={Battery}
      />

      <div className="flex justify-center -mt-6 mb-8">
        <div className="bg-white border-2 border-slate-100 rounded-3xl p-6 shadow-sm flex flex-col items-center gap-4 transition-transform hover:scale-105">
           <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Schematic Symbol</div>
           <div className="flex items-center px-8">
              <div className="w-12 h-1 bg-slate-900" />
              <div className="flex gap-2 items-center">
                 <div className="w-1.5 h-10 bg-slate-900 rounded-full" />
                 <div className="w-1.5 h-10 bg-slate-900 rounded-full" />
              </div>
              <div className="w-12 h-1 bg-slate-900" />
           </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <Card title="Interactive Tank">
          <div className="space-y-10 py-4 flex flex-col items-center px-4">
            <div className="relative w-44 h-72 border-[10px] border-slate-300 rounded-b-[4rem] rounded-t-3xl overflow-hidden bg-white shadow-xl">
              <motion.div 
                initial={false}
                animate={{ height: `${charge}%` }}
                className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-blue-600 to-blue-400"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center font-black text-3xl text-slate-900 mix-blend-overlay">
                {charge}%
                <span className="text-xs uppercase tracking-widest mt-1 opacity-50">Stored</span>
              </div>
              <div className="absolute top-4 inset-x-4 h-1 bg-white/20 rounded-full" />
            </div>

            <div className="flex flex-col sm:flex-row gap-4 w-full">
              <button 
                onMouseDown={() => { setCharging(true); setIsDischarging(false); }}
                onMouseUp={() => setCharging(false)}
                onMouseLeave={() => setCharging(false)}
                onTouchStart={() => { setCharging(true); setIsDischarging(false); }}
                onTouchEnd={() => setCharging(false)}
                disabled={charge >= 100}
                className="flex-1 py-5 bg-blue-600 text-white rounded-3xl font-black hover:bg-blue-700 disabled:opacity-50 flex items-center justify-center gap-3 shadow-lg shadow-blue-200 transition-all active:scale-95"
              >
                <div className="bg-white/20 p-2 rounded-full"><Droplet size={20} /></div> Fill Up!
              </button>
              <button 
                onClick={() => { setIsDischarging(true); setCharging(false); }}
                disabled={charge <= 0}
                className="flex-1 py-5 bg-orange-500 text-white rounded-3xl font-black hover:bg-orange-600 disabled:opacity-50 flex items-center justify-center gap-3 shadow-lg shadow-orange-200 transition-all active:scale-95"
              >
                <div className="bg-white/20 p-2 rounded-full"><Zap size={20} /></div> Flash!
              </button>
            </div>
          </div>
        </Card>

        <Card title="The Big Burst">
          <div className="h-full flex flex-col items-center justify-center space-y-12 py-12">
            <div className="relative h-64 flex items-center justify-center w-full">
              <motion.div 
                animate={{ 
                  scale: isDischarging && charge > 0 ? [1, 2.5, 1.2] : 1,
                  opacity: isDischarging && charge > 0 ? 1 : 0.2,
                  filter: isDischarging && charge > 0 ? 'blur(0px)' : 'blur(10px)',
                  backgroundColor: isDischarging && charge > 0 ? "#FDE68A" : "#F1F5F9"
                }}
                transition={{ duration: 0.15 }}
                className="w-48 h-48 rounded-full flex items-center justify-center shadow-2xl border-[12px] border-white z-10"
              >
                <Zap size={100} className={isDischarging && charge > 0 ? "text-orange-600 fill-orange-200" : "text-slate-300"} />
              </motion.div>
              
              {isDischarging && charge > 20 && (
                <motion.div 
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 6, opacity: 0 }}
                  transition={{ duration: 0.5, repeat: Infinity }}
                  className="absolute w-32 h-32 bg-orange-100 rounded-full -z-10"
                />
              )}
            </div>
            <div className="text-center space-y-2">
              <h4 className="font-black text-3xl text-slate-800">
                {isDischarging && charge > 0 ? "BOOM! Energy Burst!" : "Charging State"}
              </h4>
              <p className="text-slate-500 max-w-[280px] leading-relaxed mx-auto">
                Capacitors are for when we need a LOT of energy at the same time, very quickly!
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

function DiodeSection({ title }: { title: string }) {
  const [direction, setDirection] = useState<'forward' | 'reverse'>('forward');
  
  return (
    <div className="space-y-12">
      <SectionIntro 
        title={title} 
        subtitle="The One-Way Security Door"
        analogy="Think of a supermarket door that only opens for people going in. If you try to go out, it stays shut tight! Diode is a one-way gate."
        realLife="Protects gadgets from damage if the batteries are put in upside down!"
        Icon={ArrowRight}
      />

      <div className="flex justify-center -mt-6 mb-8">
        <div className="bg-white border-2 border-slate-100 rounded-3xl p-6 shadow-sm flex flex-col items-center gap-4 transition-transform hover:scale-105">
           <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Schematic Symbol</div>
           <div className="flex items-center px-8 relative">
              <div className="w-8 h-1 bg-slate-900" />
              <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M10 10V30L30 20L10 10Z" fill="white" stroke="#0f172a" strokeWidth="3" strokeLinejoin="round"/>
                <path d="M30 10V30" stroke="#0f172a" strokeWidth="3" strokeLinecap="round"/>
              </svg>
              <div className="w-8 h-1 bg-slate-900" />
           </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <Card title="Traffic Control">
          <div className="space-y-12 py-8 flex flex-col items-center px-4">
            {/* Circuit Line */}
            <div className="relative w-full h-32 bg-slate-50 rounded-[2.5rem] flex items-center px-8 border border-slate-100 shadow-inner overflow-hidden">
               {/* Connections */}
              <div className="absolute inset-y-0 left-0 w-16 bg-slate-200/50" />
              <div className="absolute inset-y-0 right-0 w-16 bg-slate-200/50" />
              
              <div className="w-full flex items-center justify-center relative h-full">
                {/* Flow Visual */}
                <div className="absolute inset-0 flex items-center pointer-events-none">
                   {(direction === 'forward') && Array.from({ length: 8 }).map((_, i) => (
                    <motion.div 
                      key={i}
                      animate={{ x: [-100, 480] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear", delay: i * 0.4 }}
                      className="w-5 h-2 bg-yellow-400 rounded-full absolute left-0 shadow-[0_0_8px_orange]"
                    />
                  ))}
                  {(direction === 'reverse') && Array.from({ length: 3 }).map((_, i) => (
                    <motion.div 
                      key={i}
                      animate={{ x: [400, 240] }}
                      transition={{ duration: 1, repeat: Infinity, ease: "easeOut", delay: i * 0.3 }}
                      className="w-4 h-2 bg-red-400 rounded-full absolute left-0"
                    />
                  ))}
                </div>

                {/* The Diode Gate */}
                <motion.div 
                  className="w-24 h-24 bg-slate-900 rounded-3xl flex items-center justify-center border-[6px] border-white shadow-2xl z-10"
                  animate={{ rotate: direction === 'forward' ? 0 : 180 }}
                >
                  <ArrowRight className="text-white" size={48} strokeWidth={3} />
                </motion.div>
                
                {/* Visual Blocking Wall */}
                <div className="w-1.5 h-24 bg-slate-800 absolute left-[50%] translate-x-12 rounded-full" />
              </div>
            </div>

            <div className="w-full space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <button 
                  onClick={() => setDirection('forward')}
                  className={`py-5 rounded-[2rem] font-black flex items-center justify-center gap-3 transition-all shadow-xl active:scale-95 text-lg ${
                    direction === 'forward' 
                      ? 'bg-green-600 text-white ring-4 ring-green-100/50 scale-105' 
                      : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                  }`}
                >
                  Forward Bias
                </button>
                <button 
                  onClick={() => setDirection('reverse')}
                  className={`py-5 rounded-[2rem] font-black flex items-center justify-center gap-3 transition-all shadow-xl active:scale-95 text-lg ${
                    direction === 'reverse' 
                      ? 'bg-rose-600 text-white ring-4 ring-rose-100/50 scale-105' 
                      : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                  }`}
                >
                  Reverse Bias
                </button>
              </div>
              <div className={`p-6 rounded-3xl border-2 text-center transition-all duration-500 ${
                direction === 'forward' 
                  ? 'bg-green-50 border-green-200 text-green-700' 
                  : 'bg-rose-50 border-rose-200 text-rose-700'
              }`}>
                <p className="font-black text-xl uppercase tracking-tighter">
                  {direction === 'forward' ? '✔ Gate Open' : '✘ Gate Closed'}
                </p>
                <p className="text-sm font-bold opacity-70">
                  {direction === 'forward' ? 'Electricity is ZOOMING through!' : 'STOP! The door is locked tight!'}
                </p>
              </div>
            </div>
          </div>
        </Card>

        <Card title="The Result">
          <div className="h-full flex flex-col items-center justify-center space-y-12 py-12">
            <motion.div 
              animate={{ 
                opacity: direction === 'forward' ? 1 : 0.1,
                scale: direction === 'forward' ? 1 : 0.7,
                filter: direction === 'forward' ? 'drop-shadow(0 0 50px rgba(74, 222, 128, 0.4))' : 'grayscale(1)'
              }}
              className="w-48 h-48 bg-white rounded-[3rem] flex items-center justify-center border-8 border-slate-100 shadow-2xl"
            >
              <div className={`w-32 h-32 rounded-[2rem] flex items-center justify-center transition-colors duration-500 ${
                direction === 'forward' ? 'bg-green-500 text-white' : 'bg-slate-200 text-slate-400'
              }`}>
                <Play size={64} fill="currentColor" />
              </div>
            </motion.div>
            <div className="text-center space-y-2">
              <h4 className="font-black text-3xl text-slate-800">
                {direction === 'forward' ? "Machine is ON!" : "Machine is OFF!"}
              </h4>
              <p className="text-slate-500 max-w-[280px] mx-auto leading-relaxed">
                Electricity only flows in the direction the arrow is pointing. One-way only!
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

function DcMotorSection() {
  const [speed, setSpeed] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);

  return (
    <div className="space-y-12">
      <SectionIntro 
        title="DC Motor" 
        subtitle="The Spin Master"
        analogy="Think of a spinning top or a fan. As long as you keep giving it energy, it keeps spinning and spinning. It's the muscles of our machines!"
        realLife="Toy car wheels, desk fans, and hair dryers all use DC motors to spin!"
        Icon={Wind}
      />

      <div className="grid lg:grid-cols-2 gap-8">
        <Card title="Motor Control">
          <div className="space-y-10 py-8 px-4 flex flex-col items-center">
            <div className="relative w-64 h-64 flex items-center justify-center">
              <div className="absolute inset-0 bg-slate-100 rounded-[3rem] border-2 border-slate-200" />
              <motion.div 
                animate={{ rotate: direction * (speed > 0 ? 360 : 0) }}
                transition={{ duration: speed > 0 ? 5 / (speed/10) : 0, repeat: Infinity, ease: "linear" }}
                className="w-48 h-48 bg-slate-800 rounded-full flex items-center justify-center relative border-8 border-slate-700 shadow-2xl"
              >
                <div className="w-4 h-4 bg-slate-400 rounded-full z-20" />
                {/* Propeller blades */}
                <div className="absolute w-40 h-8 bg-slate-500 rounded-full" />
                <div className="absolute w-8 h-40 bg-slate-500 rounded-full" />
                <div className="absolute top-2 left-[50%] -translate-x-1/2 w-4 h-4 bg-orange-400 rounded-full" />
              </motion.div>
            </div>

            <div className="w-full space-y-6">
              <div className="bg-slate-50 p-6 rounded-3xl space-y-4">
                <div className="flex justify-between font-black text-xs text-slate-400 uppercase tracking-widest">
                  <span>Off</span>
                  <span>Fast!</span>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max="100" 
                  value={speed} 
                  onChange={(e) => setSpeed(parseInt(e.target.value))}
                  className="w-full h-4 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-orange-500"
                />
              </div>

              <button 
                onClick={() => setDirection(d => d === 1 ? -1 : 1)}
                className="w-full py-4 bg-white border-2 border-slate-200 text-slate-800 rounded-2xl font-black flex items-center justify-center gap-2 hover:bg-slate-50 transition-all active:scale-95 shadow-sm"
              >
                <RefreshCcw size={20} className={direction === -1 ? 'rotate-180 transition-transform' : 'transition-transform'} /> 
                Flip Spin Direction
              </button>
            </div>
          </div>
        </Card>

        <Card title="How it Works">
          <div className="h-full flex flex-col items-center justify-center space-y-8 py-10 px-4 text-center">
            <div className={`w-28 h-28 rounded-[2rem] flex items-center justify-center shadow-lg transition-all duration-300 ${speed > 0 ? 'bg-orange-500 text-white animate-bounce' : 'bg-slate-100 text-slate-400'}`}>
              <Wind size={48} />
            </div>
            <div className="space-y-4">
              <h4 className="font-black text-3xl text-slate-900">
                {speed === 0 ? "Stopped" : speed < 40 ? "Slow Spin" : speed < 80 ? "Medium Speed" : "TURBO SPIN!"}
              </h4>
              <p className="text-slate-500 leading-relaxed max-w-sm">
                Electricity flows through tiny magnets inside the motor. This makes it push itself around in a circle, over and over!
              </p>
              <div className="pt-4 flex flex-col gap-2">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400 font-bold">Spinning:</span>
                  <span className="text-slate-800 font-black">{direction === 1 ? "Clockwise" : "Counter-Clockwise"}</span>
                </div>
                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${speed}%` }}
                    className="h-full bg-orange-400"
                  />
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

function ServoMotorSection() {
  const [angle, setAngle] = useState(90);

  return (
    <div className="space-y-12">
      <SectionIntro 
        title="Servo Motor" 
        subtitle="The Precise Pointer"
        analogy="Imagine your arm. You can move it to point exactly at the door, or the window. A servo doesn't just spin; it moves to a spot and stays there!"
        realLife="Robot arms, steering in remote cars, and the tiny flap on airplane wings!"
        Icon={Settings}
      />

      <div className="grid lg:grid-cols-2 gap-8">
        <Card title="Angle Control (0° to 360° Full Range)">
          <div className="space-y-12 py-8 px-4 flex flex-col items-center">
            <div className="relative w-64 h-64 bg-slate-800 rounded-3xl border-4 border-slate-700 shadow-2xl flex items-center justify-center overflow-hidden">
              {/* Compass Style Background */}
              <div className="absolute inset-4 border border-slate-700 rounded-full border-dashed" />
              
              {/* Servo Horn - Full 360 Rotation */}
              <motion.div 
                animate={{ rotate: angle - 90 }}
                transition={{ type: "spring", stiffness: 100, damping: 15 }}
                className="w-16 h-16 bg-slate-600 rounded-full border-4 border-slate-400 z-20 flex items-center justify-center relative"
              >
                <div className="w-4 h-4 bg-white rounded-full shadow-[0_0_10px_white]" />
                <div className="absolute w-32 h-6 bg-slate-300 rounded-full left-1/2 -translate-y-1/2 flex items-center justify-end px-3">
                   <div className="w-3 h-3 bg-blue-500 rounded-full shadow-[0_0_8px_rgba(59,130,246,0.6)]" />
                </div>
              </motion.div>

              <div className="absolute top-4 right-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">360° Mode</div>
              
              {/* Degree Guides */}
              <div className="absolute top-4 left-1/2 -translate-x-1/2 text-[10px] font-bold text-slate-500">0°</div>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 text-[10px] font-bold text-slate-500">90°</div>
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-[10px] font-bold text-slate-500">180°</div>
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[10px] font-bold text-slate-500">270°</div>
            </div>

            <div className="w-full space-y-6">
              <div className="flex justify-between items-center bg-slate-900 p-4 rounded-2xl text-white px-8 ring-4 ring-slate-100">
                <span className="font-black text-xs uppercase tracking-widest opacity-50">Current Angle</span>
                <span className="text-4xl font-black tabular-nums">{angle}°</span>
              </div>
              
              <div className="space-y-4">
                <input 
                  type="range" 
                  min="0" 
                  max="360" 
                  value={angle} 
                  onChange={(e) => setAngle(parseInt(e.target.value))}
                  className="w-full h-4 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
              </div>

              <div className="grid grid-cols-5 gap-2">
                {[0, 90, 180, 270, 360].map(val => (
                  <button 
                    key={val}
                    onClick={() => setAngle(val)}
                    className={`py-3 rounded-xl font-bold text-[10px] transition-all ${angle === val ? 'bg-blue-600 text-white shadow-lg scale-105' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}`}
                  >
                    {val}°
                  </button>
                ))}
              </div>
            </div>
          </div>
        </Card>

        <Card title="Tesla-Style Optimus Hand">
          <div className="h-full flex flex-col items-center justify-center space-y-8 py-10 px-4 text-center">
            <div className="relative w-80 h-96 flex flex-col items-center justify-center bg-white rounded-[3rem] border border-slate-100 shadow-2xl overflow-hidden">
              {/* Sleek Tesla-style backdrop */}
              <div className="absolute inset-0 bg-gradient-to-b from-slate-50 to-white pointer-events-none" />
              
              {/* Industrial Arm Base */}
              <div className="absolute bottom-[-20px] w-48 h-32 bg-slate-900 rounded-t-[4rem] border-x-8 border-t-8 border-slate-800 z-0 shadow-2xl" />
              
              {/* Forearm Assembly */}
              <div className="w-20 h-48 bg-white border-4 border-slate-200 rounded-full absolute bottom-12 z-10 shadow-lg flex flex-col items-center pt-8">
                <div className="w-12 h-1 bg-slate-100 rounded-full mb-2" />
                <div className="w-8 h-1 bg-slate-100 rounded-full" />
                <div className="absolute bottom-6 w-full flex flex-col items-center gap-1">
                   <div className="w-10 h-10 bg-slate-900 rounded-full border-4 border-slate-800" />
                   <span className="text-[8px] font-bold text-slate-400">ACTUATOR_V1</span>
                </div>
              </div>

              {/* Rotating Hand Assembly (Optimized for 360) */}
              <motion.div 
                animate={{ rotate: angle }}
                transition={{ type: "spring", stiffness: 40, damping: 14 }}
                className="relative z-20 flex flex-col items-center mt-[-80px]"
                style={{ originY: "140px" }}
              >
                {/* The Palm - Sleek White & Carbon Fiber Look */}
                <div className="w-28 h-24 bg-white rounded-[2rem] border-4 border-slate-100 shadow-xl relative flex flex-col items-center justify-center overflow-hidden">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.02)_100%)]" />
                  
                  {/* Internal Sensors Label */}
                  <div className="w-14 h-8 bg-slate-900 rounded-xl flex items-center justify-center mb-1">
                     <span className="text-[10px] font-black text-white">{angle}°</span>
                  </div>

                  {/* Finger Bases */}
                  <div className="flex gap-2 absolute top-[-10px]">
                     {[...Array(4)].map((_, i) => (
                       <div key={i} className="w-5 h-8 bg-slate-200 rounded-full border-2 border-white shadow-sm" />
                     ))}
                  </div>
                  
                  {/* Realistic Metallic Fingers */}
                  {[
                    { t: -60, l: 8, h: 60, delay: 0 },
                    { t: -75, l: 30, h: 75, delay: 0.1 },
                    { t: -75, l: 52, h: 75, delay: 0.2 },
                    { t: -60, l: 74, h: 60, delay: 0.3 }
                  ].map((f, i) => (
                    <motion.div 
                      key={i} 
                      className="absolute bg-white border-2 border-slate-100 rounded-full w-5 flex flex-col gap-1 items-center p-0.5"
                      style={{ top: f.t, left: f.l, height: f.h }}
                    >
                      <div className="w-full h-1/3 bg-slate-50 rounded-full border border-slate-100/50" />
                      <div className="w-full h-1/3 bg-slate-50 rounded-full border border-slate-100/50" />
                    </motion.div>
                  ))}
                  
                  {/* Thumb - Opposable Style */}
                  <div className="absolute top-10 -right-14 w-16 h-6 bg-white border-2 border-slate-100 rounded-full origin-left -rotate-[30deg] shadow-md flex items-center justify-center">
                    <div className="w-1/2 h-full bg-slate-50 rounded-full border-r border-slate-200/50" />
                  </div>
                </div>
              </motion.div>
              
              {/* Central Axis Point */}
              <div className="w-10 h-10 bg-slate-900 rounded-full border-4 border-slate-800 absolute z-30 shadow-2xl flex items-center justify-center">
                <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(59,130,246,0.6)]" />
              </div>

              <div className="absolute top-10 px-6 py-2 bg-slate-900 rounded-full flex items-center gap-2">
                 <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                 <span className="text-[10px] font-black text-white uppercase tracking-[0.2em]">TESLA_OPTIMUS_SYSTEM</span>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-black text-3xl text-slate-900 tracking-tight">Optimus Precision</h4>
              <p className="text-slate-500 leading-relaxed max-w-sm mx-auto font-medium">
                Modern humanoid robots use high-torque servos to achieve fluid, human-like motion. Tesla's Optimus hand can rotate 360 degrees for maximum flexibility!
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

function JumperWireSection() {
  const [selectedWire, setSelectedWire] = useState<'MM' | 'FF' | 'MF'>('MM');

  return (
    <div className="space-y-16">
      <SectionIntro 
        title="Jumper Wires"
        subtitle="The Bridges of Electronics"
        analogy="Jumper wires are like the colorful highway connectors that link different cities (components) together so electricity can travel!"
        realLife="Just like we have different types of plugs for our phones and TVs, jumper wires have different 'ends' to solve different puzzles."
        Icon={ExternalLink}
      />

      <div className="grid lg:grid-cols-2 gap-8">
        <Card title="Wire Matcher">
          <div className="space-y-12 py-10 px-4 flex flex-col items-center">
             <div className="relative w-full h-40 flex items-center justify-around bg-slate-50 rounded-[3rem] border border-slate-100 shadow-inner p-8">
                {/* Left Side (Connector A) */}
                <div className="flex flex-col items-center gap-2">
                   <div className="text-[10px] font-black text-slate-400 uppercase">Side A</div>
                   <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg transition-all duration-500 ${selectedWire === 'FF' ? 'bg-rose-500' : 'bg-blue-500'}`}>
                      {selectedWire === 'MM' || selectedWire === 'MF' ? (
                         <div className="w-2 h-10 bg-slate-200 rounded-full border-2 border-slate-300" />
                      ) : (
                         <div className="w-4 h-4 bg-slate-900 rounded-full border-2 border-slate-700 shadow-inner" />
                      )}
                   </div>
                   <span className="text-xs font-bold text-slate-600">{(selectedWire === 'MM' || selectedWire === 'MF') ? 'Male (Pin)' : 'Female (Socket)'}</span>
                </div>

                {/* The Wire Body */}
                <motion.div 
                   animate={{ 
                      backgroundColor: selectedWire === 'MM' ? '#3B82F6' : selectedWire === 'FF' ? '#F43F5E' : '#8B5CF6'
                   }}
                   className="h-2 flex-grow mx-4 rounded-full shadow-sm relative overflow-hidden"
                >
                   <motion.div 
                      animate={{ x: [ -20, 100 ] }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                      className="absolute inset-y-0 w-8 bg-white/30 skew-x-12"
                   />
                </motion.div>

                {/* Right Side (Connector B) */}
                <div className="flex flex-col items-center gap-2">
                   <div className="text-[10px] font-black text-slate-400 uppercase">Side B</div>
                   <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg transition-all duration-500 ${selectedWire === 'MM' ? 'bg-blue-500' : 'bg-rose-500'}`}>
                      {selectedWire === 'MM' ? (
                         <div className="w-2 h-10 bg-slate-200 rounded-full border-2 border-slate-300" />
                      ) : (
                         <div className="w-4 h-4 bg-slate-900 rounded-full border-2 border-slate-700 shadow-inner" />
                      )}
                   </div>
                   <span className="text-xs font-bold text-slate-600">{selectedWire === 'MM' ? 'Male (Pin)' : 'Female (Socket)'}</span>
                </div>
             </div>

             <div className="grid grid-cols-3 gap-4 w-full">
                {[
                   { id: 'MM', l: 'Male to Male', d: 'Breadboard to Breadboard', c: 'blue' },
                   { id: 'FF', l: 'Female to Female', d: 'Sensor to Sensor', c: 'rose' },
                   { id: 'MF', l: 'Male to Female', d: 'Arduino to Sensor', c: 'violet' }
                ].map((type) => (
                   <button 
                      key={type.id}
                      onClick={() => setSelectedWire(type.id as any)}
                      className={`p-4 rounded-3xl border-2 transition-all active:scale-95 text-center flex flex-col items-center gap-1
                         ${selectedWire === type.id 
                            ? `border-${type.c}-500 bg-${type.c}-50 shadow-lg scale-105` 
                            : 'border-slate-100 bg-white hover:border-slate-200 text-slate-400'}`}
                   >
                      <span className={`text-xs font-black uppercase tracking-tighter ${selectedWire === type.id ? `text-${type.c}-600` : ''}`}>{type.id}</span>
                      <span className={`text-[10px] font-bold ${selectedWire === type.id ? 'text-slate-700' : ''}`}>{type.l}</span>
                   </button>
                ))}
             </div>
          </div>
        </Card>

        <Card title="Which Wire When?">
          <div className="h-full flex flex-col justify-center space-y-6 py-4">
             <div className="p-8 bg-white border-2 border-slate-100 rounded-[3rem] space-y-6">
                <div className="flex items-center gap-4">
                   <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center">
                      <Zap size={24} className="text-blue-600" />
                   </div>
                   <div>
                      <h5 className="font-black text-xl text-slate-900 leading-none">The Male Pin</h5>
                      <p className="text-xs font-medium text-slate-500">Points out like a finger!</p>
                   </div>
                </div>
                <p className="text-sm font-medium text-slate-600 leading-relaxed">
                   Pins go **INTO** holes. If you are plugging into a breadboard or an Arduino, you need a **Male** end.
                </p>
                <div className="pt-4 border-t border-slate-100 flex items-center gap-4">
                   <div className="w-12 h-12 bg-rose-100 rounded-2xl flex items-center justify-center">
                      <Shield size={24} className="text-rose-600" />
                   </div>
                   <div>
                      <h5 className="font-black text-xl text-slate-900 leading-none">The Female Socket</h5>
                      <p className="text-xs font-medium text-slate-500">A cozy hole for a pin!</p>
                   </div>
                </div>
                <p className="text-sm font-medium text-slate-600 leading-relaxed">
                   Sockets receive pins. If you are connecting directly to a sensor with its own pins sticking out, you need a **Female** end.
                </p>
             </div>

             <div className="p-8 bg-slate-900 rounded-[3rem] text-white flex items-center gap-6 shadow-2xl">
                <div className="w-16 h-16 bg-violet-500 rounded-3xl flex items-center justify-center shrink-0 shadow-lg shadow-violet-500/20">
                   <MessageCircle className="text-white" size={32} />
                </div>
                <p className="text-sm font-bold leading-relaxed">
                   "Pema says: Remember! Male = Pin, Female = Socket. Mixing them is like solving a puzzle!"
                </p>
             </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

function BreadboardSection() {
  const [hoveredHole, setHoveredHole] = useState<{ r: number; c: number } | null>(null);
  const [isPowerOn, setIsPowerOn] = useState(false);

  return (
    <div className="space-y-16">
      <SectionIntro 
        title="The Breadboard"
        subtitle="Your Electronic Playground"
        analogy="A Breadboard is like a huge parking lot where all the spots in the same row are connected by secret underground tunnels!"
        realLife="Engineers use breadboards to build and test their inventions before they make them permanent. It's like a rough draft for a book!"
        Icon={LayoutGrid}
      />

      <div className="grid lg:grid-cols-2 gap-8">
        <Card title="Interactive Connection Map">
          <div className="space-y-8 py-4 flex flex-col items-center">
             <div className="relative bg-[#E2E8F0] p-12 rounded-[4rem] shadow-2xl border-t-8 border-slate-300 overflow-hidden">
                {/* Visual Current Particles (Power Rails) */}
                {isPowerOn && (
                   <>
                      {/* Top Rail Particles */}
                      <div className="absolute inset-x-12 top-11 flex justify-between pointer-events-none opacity-50">
                         {[...Array(16)].map((_, i) => (
                            <motion.div 
                               key={`pt-${i}`}
                               animate={{ x: [0, 40] }}
                               transition={{ duration: 1, repeat: Infinity, ease: "linear", delay: i * 0.1 }}
                               className="w-1.5 h-1.5 bg-red-400 rounded-full shadow-[0_0_8px_white]"
                            />
                         ))}
                      </div>
                      {/* Bottom Rail Particles */}
                      <div className="absolute inset-x-12 bottom-11 flex justify-between pointer-events-none opacity-50">
                         {[...Array(16)].map((_, i) => (
                            <motion.div 
                               key={`pb-${i}`}
                               animate={{ x: [0, 40] }}
                               transition={{ duration: 1, repeat: Infinity, ease: "linear", delay: i * 0.1 }}
                               className="w-1.5 h-1.5 bg-red-400 rounded-full shadow-[0_0_8px_white]"
                            />
                         ))}
                      </div>
                   </>
                )}

                {/* Power Rails Top */}
                <div className="flex gap-4 mb-12 relative z-10">
                   {[...Array(8)].map((_, i) => (
                      <div key={i} className="flex flex-col gap-4">
                         <div className={`w-8 h-8 rounded-full border border-slate-300 flex items-center justify-center shadow-inner transition-colors duration-500 ${isPowerOn ? 'bg-red-500 border-red-400 scale-110 shadow-lg' : 'bg-white'}`}>
                            <div className={`w-2 h-2 rounded-full ${isPowerOn ? 'bg-white animate-pulse' : 'bg-red-400 opacity-30'}`} />
                         </div>
                         <div className={`w-8 h-8 rounded-full border border-slate-300 flex items-center justify-center shadow-inner transition-colors duration-500 ${isPowerOn ? 'bg-blue-500 border-blue-400 scale-110 shadow-lg' : 'bg-white'}`}>
                            <div className={`w-2 h-2 rounded-full ${isPowerOn ? 'bg-white animate-pulse' : 'bg-blue-400 opacity-30'}`} />
                         </div>
                      </div>
                   ))}
                </div>

                {/* Main Grid */}
                <div className="grid grid-cols-8 gap-x-6 gap-y-4 relative z-10">
                   {[...Array(5)].map((_, r) => (
                      [...Array(8)].map((_, c) => {
                         const isColumnActive = isPowerOn && hoveredHole?.c === c;
                         return (
                            <div 
                               key={`${r}-${c}`}
                               onMouseEnter={() => setHoveredHole({r, c})}
                               onMouseLeave={() => setHoveredHole(null)}
                               className={`w-10 h-10 rounded-2xl transition-all duration-300 cursor-pointer flex items-center justify-center relative
                                  ${isColumnActive ? 'bg-orange-500 scale-125 shadow-2xl rotate-12 z-20' : 'bg-white border border-slate-300 hover:border-orange-300 shadow-sm'}`}
                            >
                               {isColumnActive && (
                                  <motion.div 
                                     animate={{ y: [-15, 15] }}
                                     transition={{ duration: 0.5, repeat: Infinity, ease: "linear" }}
                                     className="absolute inset-x-0 top-0 h-1 bg-white/40 blur-[1px]"
                                  />
                               )}
                               <div className={`w-2.5 h-2.5 rounded-full ${isColumnActive ? 'bg-white' : 'bg-slate-200'}`} />
                            </div>
                         );
                      })
                   ))}
                </div>

                <div className="h-12 flex items-center justify-center">
                   <div className="w-full h-1.5 bg-slate-400/20 rounded-full mx-10 border-t border-slate-300/30" />
                </div>
                
                {/* Main Grid Bottom */}
                <div className="grid grid-cols-8 gap-x-6 gap-y-4 relative z-10">
                   {[...Array(5)].map((_, r) => (
                      [...Array(8)].map((_, c) => {
                         const isColumnActive = isPowerOn && hoveredHole?.c === c;
                         return (
                            <div 
                               key={`b-${r}-${c}`}
                               onMouseEnter={() => setHoveredHole({r: r + 5, c})}
                               onMouseLeave={() => setHoveredHole(null)}
                               className={`w-10 h-10 rounded-2xl transition-all duration-300 cursor-pointer flex items-center justify-center relative
                                  ${isColumnActive ? 'bg-orange-500 scale-125 shadow-2xl rotate-12 z-20' : 'bg-white border border-slate-300 hover:border-orange-300 shadow-sm'}`}
                            >
                               {isColumnActive && (
                                  <motion.div 
                                     animate={{ y: [-15, 15] }}
                                     transition={{ duration: 0.5, repeat: Infinity, ease: "linear" }}
                                     className="absolute inset-x-0 top-0 h-1 bg-white/40 blur-[1px]"
                                  />
                               )}
                               <div className={`w-2.5 h-2.5 rounded-full ${isColumnActive ? 'bg-white' : 'bg-slate-200'}`} />
                            </div>
                         );
                      })
                   ))}
                </div>

                {/* Power Rails Bottom */}
                <div className="flex gap-4 mt-12 relative z-10">
                   {[...Array(8)].map((_, i) => (
                      <div key={i} className="flex flex-col gap-4">
                         <div className={`w-8 h-8 rounded-full border border-slate-300 flex items-center justify-center shadow-inner transition-colors duration-500 ${isPowerOn ? 'bg-red-500 border-red-400 scale-110 shadow-lg' : 'bg-white'}`}>
                            <div className={`w-2 h-2 rounded-full ${isPowerOn ? 'bg-white animate-pulse' : 'bg-red-400 opacity-30'}`} />
                         </div>
                         <div className={`w-8 h-8 rounded-full border border-slate-300 flex items-center justify-center shadow-inner transition-colors duration-500 ${isPowerOn ? 'bg-blue-500 border-blue-400 scale-110 shadow-lg' : 'bg-white'}`}>
                            <div className={`w-2 h-2 rounded-full ${isPowerOn ? 'bg-white animate-pulse' : 'bg-blue-400 opacity-30'}`} />
                         </div>
                      </div>
                   ))}
                </div>
             </div>

             <div className="flex flex-col items-center gap-6 w-full max-w-sm">
                <button 
                   onClick={() => setIsPowerOn(!isPowerOn)}
                   className={`group relative w-full py-6 rounded-[2.5rem] font-black flex items-center justify-center gap-4 transition-all shadow-2xl active:scale-95 text-xl overflow-hidden
                      ${isPowerOn ? 'bg-red-600 text-white animate-pulse' : 'bg-slate-900 text-white hover:bg-slate-800'}`}
                >
                   <div className="absolute inset-0 bg-gradient-to-r from-red-500/0 via-white/10 to-red-500/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                   <Battery size={28} className={isPowerOn ? 'rotate-12 transition-transform' : ''} />
                   {isPowerOn ? 'Disconnect Battery' : 'Connect 9V Battery'}
                </button>

                <div className="p-6 bg-orange-50 rounded-[2.5rem] border border-orange-100 flex items-center gap-5 shadow-sm">
                   <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shrink-0 shadow-lg">
                      <Zap className="text-orange-600 animate-bounce" size={28} />
                   </div>
                   <p className="text-sm font-bold text-slate-700 text-left leading-relaxed">
                      {isPowerOn 
                         ? "Power is flowing! Notice how the top rails distribute electricity horizontally, while the holes below transfer it vertically!"
                         : "Tashi says: Connect the battery to see how electricity 'wakes up' the hidden metal strips inside the board!"}
                   </p>
                </div>
             </div>
          </div>
        </Card>

        <Card title="Internal Circuitry">
          <div className="h-full flex flex-col justify-between space-y-8 py-4">
             <div className="space-y-4">
                {[
                   { t: "Power Rails (Horizontal)", d: "Think of these as the main highways. Connect them once, and electricity reaches every corner!", c: "bg-red-50 text-red-600", i: <Zap size={20} /> },
                   { t: "Terminal Strips (Vertical)", d: "Connected in groups of 5. Inserting a component here shares power with everything else in that group.", c: "bg-blue-50 text-blue-600", i: <Layers size={20} /> }
                ].map((part, i) => (
                   <motion.div 
                      key={i}
                      whileHover={{ scale: 1.02, x: 10 }}
                      className={`p-7 rounded-[3rem] border border-opacity-50 ${part.c.split(' ')[0]} border-current flex items-center gap-6 cursor-default transition-all shadow-sm hover:shadow-md`}
                   >
                      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 shadow-inner ${part.c}`}>
                         {part.i}
                      </div>
                      <div>
                         <h5 className="font-black text-xl tracking-tight leading-none mb-1">{part.t}</h5>
                         <p className="text-sm font-bold opacity-60 leading-tight">{part.d}</p>
                      </div>
                   </motion.div>
                ))}
             </div>

             <div className="p-8 bg-slate-900 rounded-[3rem] text-white flex items-center gap-6 shadow-2xl relative overflow-hidden group">
                <div className="absolute -inset-1 bg-gradient-to-r from-orange-500 to-amber-500 rounded-[3rem] blur opacity-20 group-hover:opacity-40 transition duration-1000" />
                <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center shrink-0 backdrop-blur-md">
                   <Lightbulb className="text-orange-400 group-hover:rotate-12 transition-transform" size={32} />
                </div>
                <div className="space-y-1 relative z-10">
                   <p className="text-[10px] font-black text-orange-400 uppercase tracking-widest">Mastering the Board</p>
                   <p className="text-sm font-bold leading-relaxed">
                      "Pema's Secret: Avoid short circuits! Never connect a wire between the positive (+) and negative (-) rails directly."
                   </p>
                </div>
             </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

function QuizSection() {
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);

  const questions = [
    {
      q: "Which part is like a narrow hallway that slows down electricity?",
      options: ["Battery", "Resistor", "Lightbulb"],
      answer: 1
    },
    {
      q: "A Capacitor is like a _____ for electricity.",
      options: ["Water bucket", "One-way gate", "Bicycle"],
      answer: 0
    },
    {
      q: "Which one only lets electricity go in one direction?",
      options: ["Resistor", "Capacitor", "Diode"],
      answer: 2
    },
    {
      q: "What component would you use for a toy car's wheels to make them spin?",
      options: ["DC Motor", "Servo Motor", "Resistor"],
      answer: 0
    },
    {
      q: "Which motor is used when you need to point at a specific angle (like a robot arm)?",
      options: ["DC Motor", "Servo Motor", "Battery"],
      answer: 1
    },
    {
      q: "Everything in the world is made of these tiny 'LEGO bricks':",
      options: ["Atoms", "Plastic", "Glue"],
      answer: 0
    },
    {
      q: "A material that stops electricity from crossing is called a...",
      options: ["Conductor", "Messenger", "Insulator"],
      answer: 2
    },
    {
      q: "Which of these is a finished Electronic DEVICE (the final machine)?",
      options: ["Resistor", "Laptop", "Capacitor"],
      answer: 1
    },
    {
      q: "Solar energy takes power from the _____ and turns it into electricity.",
      options: ["Wind", "Sun", "Moon"],
      answer: 1
    },
    {
      q: "On a Breadboard, which holes are usually connected together?",
      options: ["Holes in the same row/column", "Only holes with the same color", "No holes are connected"],
      answer: 0
    },
    {
      q: "What type of jumper wire has a 'pin' on one end and a 'socket' on the other?",
      options: ["Male to Male", "Female to Female", "Male to Female"],
      answer: 2
    }
  ];

  const handleNext = () => {
    if (selected === questions[currentQ].answer) setScore(s => s + 1);
    if (currentQ < questions.length - 1) {
      setCurrentQ(currentQ + 1);
      setSelected(null);
    } else {
      setShowResult(true);
    }
  };

  if (showResult) {
    return (
      <div className="max-w-xl mx-auto text-center space-y-12 py-12">
        <motion.div 
          initial={{ scale: 0, rotate: -45 }}
          animate={{ scale: 1, rotate: 0 }}
          className="w-44 h-44 bg-orange-100 rounded-[3rem] flex items-center justify-center mx-auto shadow-xl relative"
        >
          <Heart className="text-orange-500 fill-orange-500" size={80} />
          <motion.div 
            animate={{ scale: [1, 1.2, 1] }} 
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="absolute -top-4 -right-4 bg-white p-4 rounded-full shadow-lg"
          >
            <Zap className="text-orange-500" size={32} />
          </motion.div>
        </motion.div>
        <div className="space-y-4">
          <h2 className="text-6xl font-black text-slate-900 tracking-tighter text-center">Certified!</h2>
          <p className="text-slate-500 text-xl font-medium text-center">
            You scored <span className="text-orange-500 font-black">{score}</span> out of {questions.length}! <br />
            You are now an official <span className="text-slate-800 font-bold underline decoration-orange-300">Tiny Circuit Master</span>.
          </p>
        </div>
        <button 
          onClick={() => window.location.reload()}
          className="w-full py-6 bg-slate-900 text-white rounded-[2rem] font-black shadow-2xl hover:scale-105 active:scale-95 transition-all text-xl"
        >
          Play Again
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-12 py-4">
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-orange-100 text-orange-600 rounded-full text-xs font-black uppercase tracking-widest">
          Question {currentQ + 1} of {questions.length}
        </div>
        <h3 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">{questions[currentQ].q}</h3>
      </div>

      <div className="grid gap-4">
        {questions[currentQ].options.map((opt, i) => (
          <button
            key={i}
            onClick={() => setSelected(i)}
            className={`w-full p-8 text-left rounded-[2rem] font-black text-xl border-4 transition-all duration-300 ${
              selected === i 
                ? 'bg-orange-500 border-orange-200 text-white shadow-2xl shadow-orange-100 translate-y-[-4px]' 
                : 'bg-white border-slate-100 text-slate-700 hover:border-slate-300 hover:translate-y-[-2px]'
            }`}
          >
            <div className="flex justify-between items-center">
              {opt}
              {selected === i && <Heart className="fill-white" size={24} />}
            </div>
          </button>
        ))}
      </div>

      <button 
        onClick={handleNext}
        disabled={selected === null}
        className="w-full py-6 bg-slate-900 text-white rounded-[2rem] font-black text-2xl shadow-2xl disabled:opacity-30 transition-all flex items-center justify-center gap-3 active:scale-95"
      >
        {currentQ === questions.length - 1 ? "Get Results!" : "Next Lesson"} <ArrowRight size={28} />
      </button>
    </div>
  );
}

// --- UI Helpers ---

function SectionIntro({ title, subtitle, analogy, realLife, Icon }: { 
  title: string; 
  subtitle: string;
  analogy: string;
  realLife: string;
  Icon: any;
}) {
  return (
    <div className="mb-12">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row md:items-center gap-6 mb-10"
      >
        <div className="w-20 h-20 bg-white rounded-[1.5rem] shadow-xl border border-slate-100 flex items-center justify-center shrink-0">
          <Icon className="text-orange-500" size={40} />
        </div>
        <div>
          <h2 className="text-5xl font-black tracking-tighter text-slate-900 leading-none">{title}</h2>
          <p className="text-xl font-bold text-orange-500 mt-2">{subtitle}</p>
        </div>
      </motion.div>
      
      <div className="grid md:grid-cols-2 gap-6">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-4 opacity-5">
            <User size={80} />
          </div>
          <div className="flex items-center gap-2 text-slate-400 mb-4 font-black uppercase tracking-widest text-[10px]">
            <User size={14} /> The Body/Nature Analogy
          </div>
          <p className="text-slate-600 leading-relaxed text-lg font-medium">"{analogy}"</p>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-orange-500 p-8 rounded-[2.5rem] shadow-xl shadow-orange-100 relative overflow-hidden text-white"
        >
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Brain size={80} />
          </div>
          <div className="flex items-center gap-2 text-orange-200 mb-4 font-black uppercase tracking-widest text-[10px]">
            <Brain size={14} /> Where to find it?
          </div>
          <p className="leading-relaxed text-lg font-bold">"{realLife}"</p>
        </motion.div>
      </div>
    </div>
  );
}

function Card({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="bg-white/80 backdrop-blur-md rounded-[3rem] border border-slate-200/50 p-8 shadow-sm flex flex-col h-full relative group hover:shadow-xl transition-all duration-500 hover:border-slate-300">
      <h3 className="font-black text-slate-400 uppercase tracking-[0.2em] text-[10px] mb-8 flex items-center gap-3">
        <div className="w-3 h-3 rounded-full bg-orange-400 animate-pulse" />
        {title}
      </h3>
      <div className="flex-1">
        {children}
      </div>
    </div>
  );
}
