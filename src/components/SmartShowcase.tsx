import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Cpu, Activity, Signal, Zap, ShieldCheck, Thermometer, Wind, RefreshCw, Layers } from 'lucide-react';
import { MOCK_SENSORS } from '../data';
import { SensorNode } from '../types';

export default function SmartShowcase() {
  const [sensors, setSensors] = useState<SensorNode[]>(MOCK_SENSORS);
  const [selectedId, setSelectedId] = useState<string>('sn-01');
  const [isSimulatingLoad, setIsSimulatingLoad] = useState(false);
  const [simulationCycles, setSimulationCycles] = useState(0);

  const activeSensor = sensors.find((s) => s.id === selectedId) || sensors[0];

  // Live telemetry loop - adds minor fluctuations to mimic a live sensor feed
  useEffect(() => {
    const interval = setInterval(() => {
      setSensors((prevSensors) =>
        prevSensors.map((sensor) => {
          // If we are actively simulating a heavy truck crossing, trigger predictable high shear force, vibration etc.
          let delta = (Math.random() - 0.5) * (sensor.type === 'vibration' ? 0.002 : sensor.type === 'strain' ? 0.8 : 0.2);
          let baseValue = sensor.reading + delta;

          // Soft clamping
          if (sensor.type === 'strain' && baseValue > 250) baseValue = 240;
          if (sensor.type === 'vibration' && baseValue > 0.1) baseValue = 0.05;

          const updatedHistory = [...sensor.history.slice(1), parseFloat(baseValue.toFixed(4))];

          return {
            ...sensor,
            reading: parseFloat(baseValue.toFixed(4)),
            history: updatedHistory
          };
        })
      );
    }, 1800);

    return () => clearInterval(interval);
  }, []);

  // Trigger Heavy Vehicle Loading Simulation
  const triggerVehicleSimulation = () => {
    if (isSimulatingLoad) return;
    setIsSimulatingLoad(true);
    setSimulationCycles(0);

    // Initial shock wave across the sensor nodes
    setSensors((prevSensors) =>
      prevSensors.map((sensor) => {
        let spikeValue = sensor.reading;
        let sensorStatus: 'optimal' | 'warning' | 'critical' = sensor.status;
        
        if (sensor.type === 'strain') {
          spikeValue = 245.8; // High tension
          sensorStatus = 'warning';
        }
        if (sensor.type === 'vibration') {
          spikeValue = 0.095; // Intense vibration
          sensorStatus = 'critical';
        }
        if (sensor.type === 'displacement') {
          spikeValue = 18.2; // Deck sag
          sensorStatus = 'warning';
        }

        const updatedHistory = [...sensor.history.slice(1), spikeValue];
        return {
          ...sensor,
          reading: spikeValue,
          status: sensorStatus,
          history: updatedHistory
        };
      })
    );

    // Phase 2: Resonance decay (after 1.2s)
    setTimeout(() => {
      setSensors((prevSensors) =>
        prevSensors.map((sensor) => {
          let decayValue = sensor.reading;
          if (sensor.type === 'strain') decayValue = 168.3;
          if (sensor.type === 'vibration') decayValue = 0.038;
          if (sensor.type === 'displacement') decayValue = 9.4;

          return {
            ...sensor,
            reading: parseFloat(decayValue.toFixed(4)),
            history: [...sensor.history.slice(1), parseFloat(decayValue.toFixed(4))]
          };
        })
      );
    }, 1200);

    // Phase 3: Perfect structural stabilization (after 3s)
    setTimeout(() => {
      setSensors((prevSensors) =>
        prevSensors.map((sensor) => {
          let stabilizedValue = sensor.reading;
          if (sensor.type === 'strain') stabilizedValue = 142.1;
          if (sensor.type === 'vibration') stabilizedValue = 0.012;
          if (sensor.type === 'displacement') stabilizedValue = 4.2;

          return {
            ...sensor,
            reading: stabilizedValue,
            status: 'optimal',
            history: [...sensor.history.slice(1), stabilizedValue]
          };
        })
      );
      setIsSimulatingLoad(false);
    }, 3200);
  };

  // Helper to draw an SVG Sparkline trace for the sensor graphs
  const drawSparkline = (values: number[]) => {
    const width = 280;
    const height = 65;
    const minVal = Math.min(...values) * 0.95;
    const maxVal = Math.max(...values) * 1.05;
    const valRange = maxVal - minVal || 1;

    const points = values
      .map((val, i) => {
        const x = (i / (values.length - 1)) * width;
        const y = height - ((val - minVal) / valRange) * height + 2; // offset padding
        return `${x},${y}`;
      })
      .join(' ');

    return (
      <svg className="w-full h-16 text-cyan-400 font-mono overflow-visible" stroke="currentColor" fill="none" strokeWidth="2.5">
        <polyline strokeLinecap="round" strokeLinejoin="round" points={points} />
      </svg>
    );
  };

  return (
    <section id="showcase" className="py-24 bg-[#041212] border-b border-white/5 relative overflow-hidden">
      {/* Structural Blueprint Grid Background overlay */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:3rem_3rem] opacity-70" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 space-y-16">
        {/* Title headers */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6">
          <div className="space-y-4 text-left max-w-2xl">
            <div className="inline-block px-3 py-1 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] font-bold uppercase tracking-[0.2em]">
              Design Progress Tracking
            </div>
            <h3 className="font-sans font-black text-3xl sm:text-4xl text-white tracking-tight leading-none">
              Client Portal Dashboard
            </h3>
            <p className="font-sans text-xs text-slate-400">
              We keep you updated at every step of the design phase. From initial 2D drafting to finalized BOQ schedules, our interactive milestones ensure complete transparency.
            </p>
          </div>

          <button
            id="simulation-trigger-btn"
            onClick={triggerVehicleSimulation}
            disabled={isSimulatingLoad}
            className={`px-6 py-4 rounded-none text-xs font-bold uppercase tracking-widest flex items-center space-x-2 transition-all cursor-pointer ${
              isSimulatingLoad
                ? 'bg-teal-500/20 text-teal-400 border border-teal-500/30 cursor-not-allowed'
                : 'bg-teal-500 hover:bg-teal-600 text-white shadow-none active:scale-95 border-none'
            }`}
          >
            <RefreshCw className={`w-4 h-4 ${isSimulatingLoad ? 'animate-spin' : ''}`} />
            <span>{isSimulatingLoad ? 'Updating Status...' : 'Simulate Progress Update'}</span>
          </button>
        </div>

        {/* Sandbox Board: SVG/Deck + Data Panel */}
        <div id="showcase-dashboard" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Visual Bridge Cable Blueprint (L-Grid 7) */}
          <div className="lg:col-span-7 bg-[#020B0B] border border-white/10 rounded-none p-6 flex flex-col justify-between relative min-h-[400px]">
            {/* Header tags */}
            <div className="flex justify-between items-center mb-6">
              <div className="text-left">
                <p className="text-[9px] text-slate-500 font-bold uppercase tracking-widest font-sans">ACTIVE PROJECT</p>
                <div className="flex items-center space-x-2 mt-1">
                  <Layers className="w-3.5 h-3.5 text-cyan-400" />
                  <span className="text-xs font-bold text-white">Modern Villa Phase II</span>
                </div>
              </div>
              <div className="px-3 py-1 bg-white/5 border border-white/10 rounded-none flex items-center space-x-2 text-[10px] font-mono font-semibold text-slate-300">
                <div className="w-2 h-2 bg-emerald-500" />
                <span>PHASE ACTIVE</span>
              </div>
            </div>

            {/* Visual Vector Suspension Bridge Layout */}
            <div id="bridge-canvas-container" className="relative flex-1 w-full flex items-center justify-center py-10">
              
              {/* Interactive Vector Overlay */}
              <svg className="w-full h-40 text-slate-800 pointer-events-none stroke-current" fill="none" strokeWidth="1.5">
                {/* Visual House Outline */}
                <path d="M 10 90 L 10 40 L 50 10 L 90 40 L 90 90 Z" stroke="#334155" strokeWidth="3" vectorEffect="non-scaling-stroke"/>
                <rect x="35" y="60" width="30" height="30" stroke="#475569" strokeWidth="2" vectorEffect="non-scaling-stroke"/>
                <rect x="20" y="45" width="20" height="20" stroke="#475569" strokeWidth="2" vectorEffect="non-scaling-stroke"/>
                <rect x="60" y="45" width="20" height="20" stroke="#475569" strokeWidth="2" vectorEffect="non-scaling-stroke"/>
              </svg>

              {/* Sensor Node Plot Dots mapped dynamically */}
              {sensors.map((sensor) => {
                const isSelected = sensor.id === selectedId;
                const statusColors = {
                  optimal: 'bg-emerald-500 border-emerald-300 shadow-emerald-500/20',
                  warning: 'bg-teal-500 border-teal-350 shadow-teal-500/30',
                  critical: 'bg-red-500 border-red-300 shadow-red-500/50'
                };

                return (
                  <button
                    key={sensor.id}
                    id={`sensor-dot-${sensor.id}`}
                    onClick={() => setSelectedId(sensor.id)}
                    style={{ left: `${sensor.coordinates.x}%`, top: `${sensor.coordinates.y}%` }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 p-2 group/dot focus:outline-none cursor-pointer"
                    title={sensor.name}
                  >
                    {/* Ring highlight */}
                    <span className={`absolute inset-0 rounded-full scale-100 group-hover/dot:scale-150 transition-transform duration-300 opacity-20 ${
                      isSelected ? 'bg-teal-400 scale-[2.2] animate-pulse' : 'bg-[#041212]'
                    }`} />
                    
                    {/* Living glowing dot */}
                    <div className={`w-3.5 h-3.5 rounded-none border-2 shadow-lg transition-transform duration-300 ${statusColors[sensor.status]} ${
                      isSelected ? 'scale-125 border-white ring-2 ring-teal-500/40' : ''
                    }`} />

                    {/* Sensor small code tag overlay */}
                    <span className="hidden sm:inline-block absolute top-7 left-1/2 -translate-x-1/2 bg-[#041212] text-[8px] border border-white/10 text-slate-400 font-mono px-1.5 py-0.5 rounded-none shadow-sm opacity-0 group-hover/dot:opacity-100 transition-opacity whitespace-nowrap">
                      {sensor.id}
                    </span>
                  </button>
                );
              })}

              {/* Visual simulated car element moving across the bridge during "simulate" */}
              <AnimatePresence>
                {isSimulatingLoad && (
                  <motion.div
                    id="simulated-vehicle-carrier"
                    initial={{ left: '5%' }}
                    animate={{ left: '95%' }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 3.2, ease: 'linear' }}
                    className="absolute bottom-[8.5%] w-8 h-4 bg-teal-500 rounded-none border border-white shadow-md flex items-center justify-center text-[7px] text-white font-mono font-bold uppercase"
                  >
                    32T
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Footer specifications indicator */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-white/10">
              <div className="text-left">
                <span className="text-[10px] text-slate-500 uppercase tracking-widest font-sans font-bold flex items-center">
                  <Wind className="w-3 h-3 text-sky-400 mr-1" />
                  <span>Wind Velocity</span>
                </span>
                <p className="text-xs font-semibold text-slate-300 font-mono mt-1">
                  {isSimulatingLoad ? '42.8 km/h' : '18.4 km/h'}
                </p>
              </div>
              <div className="text-left">
                <span className="text-[10px] text-slate-500 uppercase tracking-widest font-sans font-bold flex items-center">
                  <Thermometer className="w-3 h-3 text-teal-400 mr-1" />
                  <span>Amb Temperature</span>
                </span>
                <p className="text-xs font-semibold text-slate-300 font-mono mt-1">29.5 °C</p>
              </div>
              <div className="text-left">
                <span className="text-[10px] text-slate-500 uppercase tracking-widest font-sans font-bold flex items-center">
                  <Activity className="w-3 h-3 text-red-500 mr-1" />
                  <span>Friction Coeff</span>
                </span>
                <p className="text-xs font-semibold text-slate-300 font-mono mt-1">0.72 optimal</p>
              </div>
              <div className="text-left col-span-1">
                <span className="text-[10px] text-slate-500 uppercase tracking-widest font-sans font-bold">
                  Telemetry Channel
                </span>
                <p className="text-xs font-semibold text-teal-400 font-mono mt-1 flex items-center">
                  <Signal className="w-3.5 h-3.5 text-cyan-400 mr-1 animate-pulse" />
                  <span>4G LoRa Sync</span>
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Telemetry Analytics Dashboard (L-Grid 5) */}
          <div className="lg:col-span-5 bg-[#020B0B] border border-white/10 rounded-none p-6 flex flex-col justify-between">
            <div className="space-y-6">
              {/* Node Title & Identity */}
              <div className="flex items-start justify-between border-b border-white/10 pb-5">
                <div className="text-left space-y-1">
                  <span className="font-sans text-[9px] font-bold text-teal-400 uppercase tracking-widest">
                    Active Diagnostic Node
                  </span>
                  <h4 className="font-sans font-bold text-lg text-white tracking-tight leading-snug">
                    {activeSensor.name}
                  </h4>
                  <p className="text-[11px] text-slate-400 flex items-center font-mono">
                    <span className="w-2 h-2 bg-teal-500 mr-2" />
                    {activeSensor.location}
                  </p>
                </div>
                <div className="px-2.5 py-1.5 bg-white/5 border border-white/10 rounded-none text-center">
                  <p className="text-[9px] text-slate-500 font-sans font-bold uppercase leading-none">NODE ID</p>
                  <p className="font-mono text-xs font-bold text-white mt-1">{activeSensor.id}</p>
                </div>
              </div>

              {/* Grid with Live Values */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#041212] p-3.5 border border-white/5 rounded-none text-left">
                  <span className="text-[9px] text-slate-550 font-bold uppercase tracking-widest font-sans">
                    Current Reading
                  </span>
                  <p className="text-xl font-black text-white font-mono mt-1 flex items-baseline">
                    <span>{activeSensor.reading}</span>
                    <span className="text-xs font-light text-slate-400 ml-1">{activeSensor.unit}</span>
                  </p>
                </div>

                <div className="bg-[#041212] p-3.5 border border-white/5 rounded-none text-left">
                  <span className="text-[9px] text-slate-550 font-bold uppercase tracking-widest font-sans">
                    System State
                  </span>
                  <p className="text-sm font-bold uppercase font-sans mt-2 flex items-center">
                    <span className={`w-2 h-2 mr-2 ${
                      activeSensor.status === 'optimal'
                        ? 'bg-emerald-400'
                        : activeSensor.status === 'warning'
                        ? 'bg-teal-400'
                        : 'bg-red-500'
                    }`} />
                    <span className={`${
                      activeSensor.status === 'optimal'
                        ? 'text-emerald-400'
                        : activeSensor.status === 'warning'
                        ? 'text-teal-400'
                        : 'text-red-500'
                    }`}>
                      {activeSensor.status.toUpperCase()}
                    </span>
                  </p>
                </div>
              </div>

              {/* Sparkline Graph Plotting values */}
              <div className="space-y-2 text-left">
                <span className="text-[9px] text-slate-550 font-bold uppercase tracking-widest font-sans">
                  Activity Timeline (10 Day Queue)
                </span>
                <div className="bg-[#041212] p-3 rounded-none border border-white/5 min-h-[90px] flex flex-col justify-center">
                  {drawSparkline(activeSensor.history)}
                </div>
                <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                  <span>-10d</span>
                  <span>Design Progress</span>
                  <span>Today</span>
                </div>
              </div>

              {/* Technical description of sensor application */}
              <div className="p-4 bg-[#041212]/40 border border-white/5 rounded-none leading-relaxed text-left text-xs font-sans text-slate-300">
                <p>
                  <strong>Design Tracking:</strong> Phase Status: Continuous client sync maps out design completion indexes. Readings represent {activeSensor.type === 'strain' ? 'foundation mapping phases' : activeSensor.type === 'vibration' ? 'architectural layout updates' : activeSensor.type === 'thermal' ? '3D rendering revisions' : 'BOQ cost estimation iterations'}.
                </p>
              </div>
            </div>

            {/* Safeguard declaration */}
            <div className="pt-4 border-t border-white/10 flex items-center space-x-2 text-xs text-slate-400 justify-center">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Conforms to Sri Lanka Municipal Council Regulations</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
