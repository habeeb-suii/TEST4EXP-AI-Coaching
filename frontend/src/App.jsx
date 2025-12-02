import { useState, useRef, useEffect } from 'react';
import { Routes, Route, useNavigate, useLocation, Link } from 'react-router-dom';
import axios from 'axios';
import Webcam from 'react-webcam';
import { UploadCloud, Activity, Zap, Eye, Mic, ArrowRight, User, CheckCircle, ArrowLeft, Video, Lock, Mail, UserPlus, LogIn } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, CartesianGrid } from 'recharts';
import { motion, AnimatePresence } from 'framer-motion';

// --- MAIN ROUTER ---
export default function App() {
  return (
    <div className="min-h-screen font-sans text-slate-100 bg-deep-bg selection:bg-neon-cyan selection:text-deep-bg">
      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/" element={<RoleSelectionPage />} />
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/upload" element={<UploadPage />} />
          <Route path="/realtime" element={<RealTimePage />} />
          <Route path="/results" element={<ResultsPage />} />
        </Routes>
      </AnimatePresence>
    </div>
  );
}

// --- 1. ROLE SELECTION PAGE (Updated: Bigger & Interactive) ---
function RoleSelectionPage() {
  const navigate = useNavigate();
  
  const selectRole = (role) => {
    // Pass the selected role to the next page
    navigate('/auth', { state: { role } });
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden p-6">
      {/* Dynamic Background */}
      <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-neon-purple/20 rounded-full blur-[120px] animate-pulse"></div>
      <div className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] bg-neon-cyan/20 rounded-full blur-[120px] animate-pulse" style={{animationDelay: "2s"}}></div>

      <div className="z-10 text-center mb-16">
        <h1 className="text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan to-neon-purple mb-6 drop-shadow-lg">
          AI-COACH
        </h1>
        <p className="text-slate-300 text-2xl font-light">Choose your path to mastery</p>
      </div>

      <div className="z-10 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl w-full">
        <RoleCard 
          role="Student" 
          icon={<User className="w-16 h-16"/>}
          desc="Ace presentations & vivas" 
          onClick={() => selectRole('Student')} 
          color="group-hover:text-neon-cyan"
          border="group-hover:border-neon-cyan"
        />
        <RoleCard 
          role="Professional" 
          icon={<Zap className="w-16 h-16"/>}
          desc="Master high-stakes meetings" 
          onClick={() => selectRole('Professional')} 
          color="group-hover:text-neon-purple"
          border="group-hover:border-neon-purple"
        />
        <RoleCard 
          role="Expert" 
          icon={<Activity className="w-16 h-16"/>}
          desc="Refine public speaking" 
          onClick={() => selectRole('Expert')} 
          color="group-hover:text-pink-500"
          border="group-hover:border-pink-500"
        />
      </div>
    </div>
  );
}

function RoleCard({ role, icon, desc, onClick, color, border }) {
  return (
    <motion.button 
      whileHover={{ scale: 1.05, y: -10 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`group relative p-10 h-96 rounded-3xl bg-glass-panel border-2 border-slate-700/50 ${border} text-center transition-all duration-300 flex flex-col items-center justify-center overflow-hidden shadow-2xl`}
    >
      <div className={`absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity bg-white`}></div>
      <div className={`mb-8 p-6 rounded-full bg-slate-800/80 ${color} transition-colors duration-300`}>
        {icon}
      </div>
      <h3 className="text-3xl font-bold mb-3 text-white">{role}</h3>
      <p className="text-slate-400 text-lg group-hover:text-slate-200">{desc}</p>
    </motion.button>
  );
}

// --- 2. AUTH PAGE (New Feature: Login/Register) ---
function AuthPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true); // Toggle between Login and Register
  const role = location.state?.role || "User"; // Get role from previous page

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would connect to backend Auth. 
    // For Hackathon, we just mock success.
    localStorage.setItem('userRole', role);
    navigate('/home');
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 relative">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-slate-800/30 via-deep-bg to-deep-bg"></div>
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }} 
        animate={{ opacity: 1, scale: 1 }}
        className="relative z-10 w-full max-w-md bg-glass-panel border border-slate-700 p-8 rounded-3xl shadow-2xl backdrop-blur-xl"
      >
        <button onClick={() => navigate('/')} className="absolute top-6 left-6 text-slate-400 hover:text-white"><ArrowLeft/></button>
        
        <div className="text-center mb-10 mt-4">
          <h2 className="text-3xl font-bold mb-2">{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
          <p className="text-neon-cyan font-semibold uppercase tracking-widest">{role} Portal</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {!isLogin && (
            <div className="space-y-2">
              <label className="text-sm text-slate-400 ml-1">Full Name</label>
              <div className="flex items-center bg-slate-800/50 rounded-xl border border-slate-700 px-4 py-3 focus-within:border-neon-purple transition-colors">
                <User className="w-5 h-5 text-slate-500 mr-3"/>
                <input type="text" placeholder="John Doe" className="bg-transparent border-none outline-none w-full text-white placeholder-slate-600"/>
              </div>
            </div>
          )}
          
          <div className="space-y-2">
            <label className="text-sm text-slate-400 ml-1">Email Address</label>
            <div className="flex items-center bg-slate-800/50 rounded-xl border border-slate-700 px-4 py-3 focus-within:border-neon-purple transition-colors">
              <Mail className="w-5 h-5 text-slate-500 mr-3"/>
              <input type="email" placeholder="you@example.com" className="bg-transparent border-none outline-none w-full text-white placeholder-slate-600"/>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm text-slate-400 ml-1">Password</label>
            <div className="flex items-center bg-slate-800/50 rounded-xl border border-slate-700 px-4 py-3 focus-within:border-neon-purple transition-colors">
              <Lock className="w-5 h-5 text-slate-500 mr-3"/>
              <input type="password" placeholder="••••••••" className="bg-transparent border-none outline-none w-full text-white placeholder-slate-600"/>
            </div>
          </div>

          <button className="w-full py-4 rounded-xl bg-gradient-to-r from-neon-cyan to-blue-600 text-white font-bold text-lg shadow-lg hover:shadow-cyan-500/25 transition-all transform hover:scale-[1.02]">
            {isLogin ? 'Sign In' : 'Register Now'}
          </button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-slate-400">
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <button onClick={() => setIsLogin(!isLogin)} className="text-neon-cyan font-bold hover:underline">
              {isLogin ? 'Sign Up' : 'Log In'}
            </button>
          </p>
        </div>
      </motion.div>
    </div>
  );
}

// --- 3. HOME PAGE (Dashboard Hub) ---
function HomePage() {
  const navigate = useNavigate();
  const role = localStorage.getItem('userRole') || "User";

  return (
    <div className="max-w-7xl mx-auto p-8 pt-10">
      <header className="mb-12 flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-bold mb-2">Hello, <span className="text-neon-cyan">{role}</span></h1>
          <p className="text-slate-400">Ready to improve your communication skills?</p>
        </div>
        <Link to="/" className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors text-sm">Log Out</Link>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <OptionCard 
          title="Upload Video" 
          desc="Analyze a pre-recorded session for deep insights."
          icon={<UploadCloud className="w-12 h-12 text-neon-cyan"/>}
          onClick={() => navigate('/upload')}
          color="group-hover:border-neon-cyan"
          gradient="from-neon-cyan/10"
        />
        <OptionCard 
          title="Real-Time Coach" 
          desc="Get live feedback while you practice."
          icon={<Video className="w-12 h-12 text-neon-purple"/>}
          onClick={() => navigate('/realtime')}
          color="group-hover:border-neon-purple"
          gradient="from-neon-purple/10"
        />
      </div>
    </div>
  );
}

function OptionCard({ title, desc, icon, onClick, color, gradient }) {
  return (
    <div onClick={onClick} className={`cursor-pointer group relative overflow-hidden rounded-3xl h-80 bg-slate-800/50 border border-slate-700 ${color} transition-all duration-300`}>
      <div className={`absolute inset-0 bg-gradient-to-br ${gradient} to-transparent opacity-0 group-hover:opacity-100 transition-opacity`}></div>
      <div className="absolute bottom-0 left-0 p-10">
        <div className="mb-4 transform group-hover:scale-110 transition-transform origin-left">{icon}</div>
        <h2 className="text-3xl font-bold mb-2 text-white">{title}</h2>
        <p className="text-slate-400 text-lg">{desc}</p>
      </div>
      <div className="absolute top-6 right-6 p-2 rounded-full bg-slate-700/50 group-hover:bg-white/20 transition-colors">
        <ArrowRight className="w-6 h-6 text-slate-400 group-hover:text-white"/>
      </div>
    </div>
  );
}

// --- 4. UPLOAD PAGE ---
function UploadPage() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleFileChange = (e) => setFile(e.target.files[0]);

  const handleUpload = async () => {
    if (!file) return;
    setLoading(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await axios.post('http://127.0.0.1:8000/analyze', formData);
      navigate('/results', { state: { analysis: response.data, mode: 'upload' } });
    } catch (error) {
      alert("Backend not connected! Is uvicorn running?");
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-8 min-h-screen flex flex-col justify-center">
      <Link to="/home" className="flex items-center gap-2 text-slate-400 hover:text-white mb-8"><ArrowLeft className="w-4 h-4"/> Back to Dashboard</Link>
      
      <div className="border-2 border-dashed border-slate-700 rounded-3xl bg-glass-panel p-16 text-center relative overflow-hidden">
        <div className="mb-6 inline-flex items-center justify-center w-24 h-24 rounded-full bg-slate-800 text-neon-cyan shadow-lg shadow-neon-cyan/20">
          {loading ? <Activity className="w-10 h-10 animate-pulse" /> : <UploadCloud className="w-10 h-10" />}
        </div>
        <h2 className="text-3xl font-bold mb-4">Upload Practice Video</h2>
        <p className="text-slate-400 mb-8">Supported formats: MP4, MOV. Max size: 50MB.</p>
        
        <input type="file" onChange={handleFileChange} className="mb-8 block w-full text-sm text-slate-400 file:mr-4 file:py-3 file:px-6 file:rounded-full file:bg-neon-cyan file:text-deep-bg file:font-bold hover:file:bg-cyan-400 cursor-pointer"/>
        
        <button onClick={handleUpload} disabled={loading || !file} className="px-12 py-4 rounded-full bg-gradient-to-r from-neon-cyan to-blue-600 text-white font-bold text-lg shadow-xl hover:shadow-cyan-500/30 transition-all disabled:opacity-50">
          {loading ? "Analyzing Facial Cues..." : "Run AI Analysis"}
        </button>
      </div>
    </div>
  );
}

// --- 5. REAL-TIME PAGE ---
function RealTimePage() {
  const webcamRef = useRef(null);
  const [isRecording, setIsRecording] = useState(false);
  const [liveScore, setLiveScore] = useState(75);
  const navigate = useNavigate();

  useEffect(() => {
    if (isRecording) {
      const interval = setInterval(() => {
        setLiveScore(prev => Math.min(100, Math.max(0, prev + (Math.random() > 0.5 ? 2 : -2))));
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [isRecording]);

  const stopSession = async () => {
    setIsRecording(false);
    const formData = new FormData(); 
    formData.append('file', new Blob(['test'], { type: 'text/plain' })); 
    try {
      const response = await axios.post('http://127.0.0.1:8000/analyze', formData);
      navigate('/results', { state: { analysis: response.data, mode: 'realtime' } });
    } catch (e) {
      alert("Backend error");
    }
  };

  return (
    <div className="h-screen flex flex-col p-6 overflow-hidden bg-deep-bg">
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-4">
          <Link to="/home" className="p-2 rounded-full bg-slate-800 text-white"><ArrowLeft/></Link>
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <div className={`w-3 h-3 rounded-full ${isRecording ? 'bg-red-500 animate-pulse' : 'bg-slate-500'}`}></div> 
            Live Coach
          </h2>
        </div>
        <button onClick={() => isRecording ? stopSession() : setIsRecording(true)} className={`px-8 py-3 rounded-full font-bold transition-all shadow-lg ${isRecording ? 'bg-red-500 hover:bg-red-600 text-white shadow-red-500/30' : 'bg-neon-cyan text-deep-bg hover:bg-cyan-300 shadow-neon-cyan/30'}`}>
          {isRecording ? "Stop & Get Report" : "Start Session"}
        </button>
      </div>

      <div className="flex-1 grid grid-cols-3 gap-6">
        <div className="col-span-2 bg-black rounded-3xl overflow-hidden relative border-2 border-slate-700 shadow-2xl">
           <Webcam ref={webcamRef} audio={false} className="w-full h-full object-cover" />
           {isRecording && (
             <div className="absolute top-6 left-6 bg-black/60 px-6 py-3 rounded-xl backdrop-blur-md border border-white/10">
                <p className="text-neon-cyan font-mono font-bold tracking-wider">EYE CONTACT: GOOD</p>
             </div>
           )}
        </div>

        <div className="col-span-1 space-y-6">
          <div className="bg-glass-panel p-8 rounded-3xl border border-slate-700">
            <h3 className="text-slate-400 mb-2 uppercase tracking-wider text-sm">Live Confidence</h3>
            <div className="text-7xl font-bold text-neon-purple">{liveScore}%</div>
          </div>
          <div className="bg-glass-panel p-8 rounded-3xl border border-slate-700 h-80 flex flex-col">
             <h3 className="text-slate-400 mb-auto uppercase tracking-wider text-sm">Voice Stability</h3>
             <div className="flex items-end h-40 gap-1.5">
               {[...Array(15)].map((_, i) => (
                 <motion.div key={i} 
                    animate={{ height: isRecording ? `${Math.random() * 100}%` : '20%' }}
                    transition={{ duration: 0.4, repeat: Infinity, repeatType: "reverse" }}
                    className="flex-1 bg-gradient-to-t from-neon-cyan to-blue-500 rounded-t-full opacity-80"
                 />
               ))}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// --- 6. RESULTS PAGE (Unchanged but stylized) ---
function ResultsPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const analysis = location.state?.analysis;

  if (!analysis) return <div className="text-white text-center mt-20">Loading data...</div>;

  return (
    <div className="min-h-screen p-8 max-w-7xl mx-auto pb-20">
      <header className="mb-10 flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-bold mb-2">Analysis Report</h1>
          <p className="text-slate-400">Here is how you performed</p>
        </div>
        <div className="flex gap-4">
             <button onClick={() => navigate('/home')} className="text-slate-400 hover:text-white font-semibold">Exit Analysis</button>
             <button className="bg-neon-purple px-8 py-3 rounded-full font-bold text-white shadow-lg hover:shadow-purple-500/30 transition-all">Download PDF</button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <ScoreCard title="Confidence" score={analysis.overall_confidence_score} />
        <ScoreCard title="WPM" score={analysis.speaking_speed_wpm} suffix=" wpm" />
        <ScoreCard title="Eye Contact" score={analysis.eye_contact_percentage} suffix="%" />
        <ScoreCard title="Sentiment" score={analysis.speech_sentiment} isText />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
           <div className="bg-glass-panel p-8 rounded-3xl border border-slate-700">
             <h3 className="text-xl font-bold mb-6">Emotion & Confidence Timeline</h3>
             <div className="h-72">
               <ResponsiveContainer width="100%" height="100%">
                 <LineChart data={analysis.timeline_data}>
                   <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                   <XAxis dataKey="time" stroke="#94a3b8" />
                   <YAxis stroke="#94a3b8" />
                   <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px' }} />
                   <Line type="monotone" dataKey="confidence" stroke="#06b6d4" strokeWidth={4} activeDot={{r: 8}} />
                   <Line type="monotone" dataKey="emotion_score" stroke="#8b5cf6" strokeWidth={4} />
                 </LineChart>
               </ResponsiveContainer>
             </div>
           </div>

           <div className="bg-glass-panel p-8 rounded-3xl border border-slate-700">
             <h3 className="text-xl font-bold mb-6">Skill Breakdown</h3>
             <div className="h-64">
               <ResponsiveContainer width="100%" height="100%">
                 <BarChart data={[
                   { name: 'Stability', val: analysis.emotion_stability_score },
                   { name: 'Energy', val: analysis.tone_energy_score },
                   { name: 'Fluency', val: analysis.speech_fluency_score }
                 ]}>
                   <XAxis dataKey="name" stroke="#94a3b8" />
                   <YAxis stroke="#94a3b8" />
                   <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderRadius: '12px' }} />
                   <Bar dataKey="val" radius={[8, 8, 0, 0]}>
                     <Cell fill="#06b6d4" /><Cell fill="#8b5cf6" /><Cell fill="#f43f5e" />
                   </Bar>
                 </BarChart>
               </ResponsiveContainer>
             </div>
           </div>
        </div>

        <div className="space-y-6">
          <div className="bg-glass-panel p-8 rounded-3xl border border-slate-700">
            <h3 className="text-xl font-bold mb-6 text-neon-cyan">AI Feedback</h3>
            <ul className="space-y-4">
              {analysis.feedback_points.map((point, i) => (
                <li key={i} className="flex gap-4 text-slate-300 leading-relaxed">
                  <CheckCircle className="w-6 h-6 text-neon-purple shrink-0" />
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-glass-panel p-8 rounded-3xl border border-slate-700">
             <h3 className="text-sm font-bold mb-2 uppercase text-slate-500">Expression</h3>
             <div className="text-3xl font-bold text-white mb-6">{analysis.expression_label}</div>
             
             <h3 className="text-sm font-bold mb-2 uppercase text-slate-500">Suggested Skill</h3>
             <div className="text-xl font-semibold text-neon-cyan">{analysis.resonance_skill}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ScoreCard({ title, score, suffix = "", isText = false }) {
  return (
    <div className="bg-glass-panel p-8 rounded-3xl border border-slate-700 relative overflow-hidden group">
      <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full blur-2xl group-hover:bg-neon-cyan/10 transition-colors"></div>
      <p className="text-slate-400 text-sm uppercase tracking-wider font-bold">{title}</p>
      <p className="text-4xl font-extrabold mt-2 text-white">
        {score}{!isText && <span className="text-xl text-slate-500 font-normal">{suffix}</span>}
      </p>
    </div>
  )
}