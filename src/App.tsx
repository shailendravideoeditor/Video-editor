import React, { useState, useEffect, ChangeEvent, FormEvent } from "react";
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence, animate } from "motion/react";
import { 
  Video, 
  Layers, 
  Palette, 
  Music, 
  Youtube, 
  Instagram, 
  Mail, 
  Phone, 
  MapPin, 
  ExternalLink,
  ChevronRight,
  Play,
  Award,
  Users,
  CheckCircle2,
  Coffee,
  Linkedin,
  FileText,
  Loader2,
  Send,
  Volume2,
  VolumeX,
  Sparkles,
  MousePointer2,
  Clock,
  Scissors,
  Type,
  Hand,
  PenTool,
  ArrowLeftRight,
  Move,
  Search,
  Gamepad2,
  Trophy,
  RotateCcw,
  Mouse
} from "lucide-react";

// --- Components ---

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Resume", href: "#resume" },
    { name: "Portfolio", href: "#portfolio" },
    { name: "Services", href: "#services" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? "glass py-3" : "bg-transparent py-6"}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-2xl font-bold tracking-tighter border-2 border-primary/40 px-3 py-1 rounded-sm uppercase"
        >
          shailendra yadav<span className="text-accent">.</span>
        </motion.div>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-sm font-medium text-text-gray hover:text-white transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>

        <motion.a
          href="https://wa.me/919569724425"
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-gradient-primary px-6 py-2 rounded-full text-sm font-bold hover:scale-105 transition-transform shadow-lg shadow-primary/20"
        >
          Contact Now
        </motion.a>
      </div>
    </nav>
  );
};

const Hero = () => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Motion Elements */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
            x: [0, 50, 0],
            y: [0, 30, 0]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-[10%] left-[10%] w-[500px] h-[500px] bg-primary/10 blur-[120px] rounded-full" 
        />
        <motion.div 
          animate={{ 
            scale: [1.2, 1, 1.2],
            rotate: [0, -90, 0],
            x: [0, -50, 0],
            y: [0, -30, 0]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[10%] right-[10%] w-[600px] h-[600px] bg-accent/10 blur-[120px] rounded-full" 
        />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
      </div>
      
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        {/* Decorative Blue Frame */}
        <div className="absolute -inset-8 border border-blue-accent/20 rounded-2xl pointer-events-none z-0 hidden lg:block" />
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full glass text-xs font-semibold mb-6 border-accent/20 text-accent">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
            </span>
            Available for Freelance
          </div>
          <h1 className="text-5xl md:text-7xl font-bold leading-[1.1] mb-6">
            Editing Videos that <br />
            <span className="inline-block bg-gradient-primary px-6 py-2 rounded-sm mt-2 text-white italic shadow-xl shadow-primary/40">Boost Sales</span>
          </h1>
          <p className="text-lg text-text-gray mb-8 max-w-lg">
            I help creators and brands grow with engaging edits, high-impact storytelling, and futuristic motion graphics.
          </p>
          
          <div className="flex flex-wrap gap-4 items-center mb-8">
            <a 
              href="https://wa.me/919569724425" 
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-primary px-8 py-4 rounded-xl font-bold flex items-center gap-2 hover:scale-105 transition-transform glow-purple relative overflow-hidden group"
            >
              <span className="relative z-10">Contact Now (WhatsApp)</span>
              <ChevronRight size={20} className="relative z-10" />
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </a>

            <div className="flex gap-3">
              {[
                { 
                  icon: <Linkedin size={22} />, 
                  href: "https://www.linkedin.com/in/shailendra-yadav-60b9a2294/", 
                  label: "LinkedIn",
                  color: "text-[#0077B5]",
                  glow: "shadow-[#0077B5]/40"
                },
                { 
                  icon: <Instagram size={22} />, 
                  href: "https://www.instagram.com/itz_.shailendra/", 
                  label: "Instagram",
                  color: "text-[#E4405F]",
                  glow: "shadow-[#E4405F]/40"
                },
                { 
                  icon: <FileText size={22} />, 
                  href: "https://i.ibb.co/gx4XP0P/shailendra-video-editor-resume.jpg", 
                  label: "Resume",
                  color: "text-accent",
                  glow: "shadow-accent/40"
                },
              ].map((social, idx) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ 
                    opacity: 1, 
                    y: [0, -5, 0],
                  }}
                  transition={{ 
                    delay: 0.5 + (idx * 0.1),
                    animate: {
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: idx * 0.5
                    }
                  }}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className={`relative glass p-4 rounded-2xl border-white/10 flex items-center justify-center group hover:border-white/30 transition-all duration-300 ${social.color} hover:shadow-2xl ${social.glow}`}
                  title={`View ${social.label}`}
                >
                  {social.icon}
                  {/* Tooltip */}
                  <span className="absolute -top-10 left-1/2 -translate-x-1/2 glass px-2 py-1 rounded text-[10px] font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none border-white/10">
                    {social.label}
                  </span>
                  {/* Pulse Effect */}
                  <span className={`absolute inset-0 rounded-2xl animate-pulse opacity-0 group-hover:opacity-20 bg-current transition-opacity`} />
                </motion.a>
              ))}
            </div>
          </div>
          
          <div className="flex flex-wrap gap-4 items-center">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <img 
                  key={i}
                  src={`https://picsum.photos/seed/user${i}/100/100`} 
                  className="w-10 h-10 rounded-full border-2 border-background object-cover"
                  alt="Client"
                />
              ))}
              <div className="w-10 h-10 rounded-full border-2 border-background bg-glass flex items-center justify-center text-[10px] font-bold">
                50+
              </div>
            </div>
            <span className="text-sm text-text-gray font-medium">Trusted by 50+ Creators</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{
            rotateX,
            rotateY,
            transformStyle: "preserve-3d",
          }}
          className="relative group perspective-1000"
        >
          {/* Glow Aura Effect */}
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -inset-4 bg-gradient-to-r from-primary via-accent to-pink-500 rounded-[40px] blur-2xl z-0 opacity-40 group-hover:opacity-80 transition-opacity duration-500"
          />

          <motion.div
            animate={{ 
              y: [0, -15, 0],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative z-10 rounded-3xl overflow-hidden border-4 border-primary/50 shadow-[0_0_50px_rgba(106,0,255,0.5)] bg-background/50 backdrop-blur-sm"
          >
            <div className="aspect-video bg-black/40 relative overflow-hidden">
              <motion.img 
                src="https://i.ibb.co/gZ0dLHCQ/Whats-App-Image-2026-03-29-at-11-48-01.jpg" 
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="w-full h-full object-cover opacity-90"
                alt="Shailendra Yadav"
                style={{
                  transform: "translateZ(50px)",
                }}
              />
              
              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60" />
            </div>
          </motion.div>
          
          {/* Floating Cards with Parallax */}
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            style={{ transform: "translateZ(80px)" }}
            className="absolute -top-6 -right-6 glass p-4 rounded-2xl border-accent/30 z-20 hidden md:block shadow-xl"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 bg-accent/20 rounded-lg text-accent">
                <Layers size={20} />
              </div>
              <div>
                <div className="text-[10px] text-text-gray uppercase tracking-wider font-bold">Motion Graphics</div>
                <div className="text-sm font-bold">Premium Assets</div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            style={{ transform: "translateZ(100px)" }}
            className="absolute -bottom-6 -left-6 glass p-4 rounded-2xl border-blue-accent/30 z-20 hidden md:block shadow-xl"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-accent/20 rounded-lg text-blue-accent">
                <Video size={20} />
              </div>
              <div>
                <div className="text-[10px] text-text-gray uppercase tracking-wider font-bold">Video Editing</div>
                <div className="text-sm font-bold">4K Cinematic</div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

const About = () => {
  const stats = [
    { label: "Happy Clients", value: "50+", icon: <Users size={24} /> },
    { label: "Projects", value: "120+", icon: <CheckCircle2 size={24} /> },
    { label: "Videos Edited", value: "300+", icon: <Video size={24} /> },
    { label: "Cups of Coffee", value: "1000+", icon: <Coffee size={24} /> },
  ];

  const info = [
    { label: "Birthday", value: "17 May 2004" },
    { label: "Age", value: "22" },
    { label: "City", value: "Noida, India" },
    { label: "Degree", value: "BCA (2022–2025)" },
    { label: "Phone", value: "+91 95697 24425" },
    { label: "Email", value: "shailendraabhistar@gmail.com" },
    { label: "Freelance", value: "Available" },
  ];

  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            whileInView={{ opacity: 1, x: 0 }}
            initial={{ opacity: 0, x: -50 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square rounded-3xl overflow-hidden border border-white/10 relative group">
              <img 
                src="https://i.ibb.co/gZ0dLHCQ/Whats-App-Image-2026-03-29-at-11-48-01.jpg" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                alt="Shailendra Yadav"
              />
              <div className="absolute inset-0 bg-linear-to-t from-background via-transparent to-transparent opacity-60" />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-gradient-primary p-8 rounded-3xl shadow-2xl">
              <div className="text-4xl font-bold">2.5+</div>
              <div className="text-xs uppercase tracking-widest font-bold opacity-80">Years Exp.</div>
            </div>
          </motion.div>

          <motion.div
            whileInView={{ opacity: 1, x: 0 }}
            initial={{ opacity: 0, x: 50 }}
            viewport={{ once: true }}
          >
            <h2 className="text-accent font-bold uppercase tracking-widest text-sm mb-4">About Me</h2>
            <h3 className="text-4xl font-bold mb-6">Shailendra Yadav</h3>
            <p className="text-text-gray mb-8 leading-relaxed">
              Passionate video editor with 2.5+ years of experience in creating engaging digital content. Specialized in YouTube videos, Instagram reels, cinematic edits, and podcast-style talking head content. Currently working at Inconnect News and freelancing for creators and brands.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
              {info.map((item) => (
                <div key={item.label} className="flex flex-col">
                  <span className="text-xs text-text-gray uppercase font-bold mb-1">{item.label}</span>
                  <span className="font-semibold">{item.value}</span>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {stats.map((stat) => (
                <div key={stat.label} className="glass p-4 rounded-2xl text-center border-white/5">
                  <div className="text-accent mb-2 flex justify-center">{stat.icon}</div>
                  <div className="text-xl font-bold">{stat.value}</div>
                  <div className="text-[10px] text-text-gray uppercase font-bold">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const TimelineClip = ({ clip, playheadX, ratProgress, gameStatus, containerWidth }: any) => {
  const isOver = useTransform([playheadX, ratProgress], ([pX, rP]) => {
    if (!containerWidth) return 0;
    if (gameStatus !== 'idle') {
      return Number(rP) >= clip.start && Number(rP) <= clip.start + clip.width ? 1 : 0;
    }
    const percent = (Number(pX) / containerWidth) * 100;
    return percent >= clip.start && percent <= clip.start + clip.width ? 1 : 0;
  });

  return (
    <motion.div
      className={`absolute top-1 bottom-1 rounded-md border border-white/10 flex items-center px-4 overflow-hidden transition-all duration-300 ${clip.color} hover:brightness-125`}
      style={{
        left: `${clip.start}%`,
        width: `${clip.width}%`,
      }}
    >
      <motion.div 
        className="absolute inset-0 bg-white/20 pointer-events-none"
        style={{ opacity: isOver }}
      />
      <div className="flex flex-col">
        <span className="text-[11px] font-bold uppercase tracking-tighter opacity-60 truncate">
          {clip.label}
        </span>
        <span className="text-[8px] font-mono opacity-30">
          00:00:{clip.start}:00
        </span>
      </div>
    </motion.div>
  );
};

const TimelineAnimation = () => {
  const [activeTab, setActiveTab] = useState("premiere");
  const [activeTool, setActiveTool] = useState("selection");
  const [containerWidth, setContainerWidth] = useState(0);
  const containerRef = React.useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const playheadX = useSpring(mouseX, { damping: 30, stiffness: 200 });
  
  // Real-time timecode state
  const [timecode, setTimecode] = useState("00:00:00:00");

  useEffect(() => {
    if (containerRef.current) {
      setContainerWidth(containerRef.current.offsetWidth);
      const handleResize = () => setContainerWidth(containerRef.current?.offsetWidth || 0);
      window.addEventListener("resize", handleResize);
      return () => window.removeEventListener("resize", handleResize);
    }
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mouseX.set(x);
    mouseY.set(y);
    
    // Update timecode based on position
    if (containerWidth > 0) {
      const progress = Math.max(0, Math.min(1, x / containerWidth));
      const totalFrames = 3000; // 100 seconds at 30fps
      const currentFrame = Math.floor(progress * totalFrames);
      
      const hh = Math.floor(currentFrame / (30 * 60 * 60)).toString().padStart(2, '0');
      const mm = Math.floor((currentFrame / (30 * 60)) % 60).toString().padStart(2, '0');
      const ss = Math.floor((currentFrame / 30) % 60).toString().padStart(2, '0');
      const ff = Math.floor(currentFrame % 30).toString().padStart(2, '0');
      
      setTimecode(`${hh}:${mm}:${ss}:${ff}`);
    }
  };

  const tabs = [
    { id: "premiere", label: "Premiere Pro", icon: Video, color: "text-primary" },
    { id: "ae", label: "After Effects", icon: Sparkles, color: "text-accent" },
    { id: "photoshop", label: "Photoshop", icon: Palette, color: "text-blue-accent" },
  ];

  const tools = [
    { id: "selection", icon: MousePointer2, label: "Selection Tool (V)" },
    { id: "track-select", icon: ChevronRight, label: "Track Select Forward (A)" },
    { id: "ripple", icon: ArrowLeftRight, label: "Ripple Edit (B)" },
    { id: "razor", icon: Scissors, label: "Razor Tool (C)" },
    { id: "slip", icon: Move, label: "Slip Tool (Y)" },
    { id: "pen", icon: PenTool, label: "Pen Tool (P)" },
    { id: "hand", icon: Hand, label: "Hand Tool (H)" },
    { id: "text", icon: Type, label: "Type Tool (T)" },
  ];

  const clips = [
    { start: 5, width: 15, label: "Intro", color: "bg-primary/30" },
    { start: 22, width: 25, label: "Main Sequence", color: "bg-accent/30" },
    { start: 50, width: 10, label: "B-Roll", color: "bg-blue-accent/30" },
    { start: 62, width: 20, label: "Interview", color: "bg-primary/30" },
    { start: 85, width: 10, label: "Outro", color: "bg-accent/30" },
  ];

  // Game State
  const [gameStatus, setGameStatus] = useState<'idle' | 'playing' | 'gameover' | 'winner'>('idle');
  const [currentClipIndex, setCurrentClipIndex] = useState(0);
  const ratProgress = useMotionValue(0);
  const ratYMotion = useMotionValue(0);
  const [isJumping, setIsJumping] = useState(false);

  // Premiere horizontal scrub effect
  const timelineX = useTransform([playheadX, ratProgress], ([pX, rP]) => {
    if (!containerWidth) return 0;
    if (gameStatus !== 'idle') {
      return -(Number(rP) / 100) * (containerWidth * 0.2);
    }
    const progress = Number(pX) / containerWidth;
    return -progress * 40; // Subtle horizontal shift
  });

  const startGame = () => {
    setCurrentClipIndex(0);
    const firstClip = clips[0];
    ratProgress.set(firstClip.start + firstClip.width / 2);
    ratYMotion.set(0);
    setGameStatus('playing');
    setIsJumping(false);
  };

  const jump = () => {
    if (gameStatus !== 'playing' || isJumping) return;
    
    const nextIndex = currentClipIndex + 1;
    if (nextIndex >= clips.length) return;

    setIsJumping(true);
    const nextClip = clips[nextIndex];
    const targetX = nextClip.start + nextClip.width / 2;

    // Arc Jump Animation
    animate(ratProgress, targetX, { duration: 0.6, ease: "easeInOut" });
    animate(ratYMotion, 60, { duration: 0.3, ease: "easeOut" }).then(() => {
      animate(ratYMotion, 0, { duration: 0.3, ease: "easeIn" }).then(() => {
        setIsJumping(false);
        setCurrentClipIndex(nextIndex);
        if (nextIndex === clips.length - 1) {
          setTimeout(() => setGameStatus('winner'), 300);
        }
      });
    });
  };

  useEffect(() => {
    if (activeTab !== 'premiere' && gameStatus === 'playing') {
      setGameStatus('idle');
    }
  }, [activeTab, gameStatus]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        e.preventDefault();
        jump();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameStatus, isJumping, currentClipIndex]);

  // AE interactive transforms
  const aeParallaxX = useTransform(mouseX, (val) => (val - containerWidth / 2) * 0.05);
  const aeParallaxY = useTransform(mouseY, (val) => (val - 225) * 0.05);

  // Photoshop interactive transforms
  const psParallaxX = useTransform(mouseX, (val) => (val - containerWidth / 2) * 0.02);
  const psParallaxY = useTransform(mouseY, (val) => (val - 225) * 0.02);

  // Cursor transforms
  const cursorX = useTransform(playheadX, (v) => v - 16);
  const cursorY = useTransform(mouseY, (v) => v - 16);

  // Rat character transforms
  const ratLeft = useTransform(ratProgress, (v) => `${v}%`);
  const ratTop = useTransform(ratYMotion, (v) => `${32 - v}px`);

  return (
    <section className="py-16 bg-black/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-8">
          <div>
            <h2 className="text-accent font-bold uppercase tracking-widest text-sm mb-4">The Workflow</h2>
            <h3 className="text-4xl font-bold">Creative Command Center</h3>
          </div>
          
          {/* Tab Switcher */}
          <div className="flex p-1 glass rounded-xl border-white/5">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all relative z-10 ${
                  activeTab === tab.id ? "text-white" : "text-text-gray hover:text-white"
                }`}
              >
                {activeTab === tab.id && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-white/5 rounded-lg border border-white/10"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <tab.icon className={`w-4 h-4 relative z-10 ${activeTab === tab.id ? tab.color : "text-text-gray"}`} />
                <span className="relative z-10">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div 
          ref={containerRef}
          className="relative h-[360px] glass rounded-2xl border-white/5 overflow-hidden cursor-none group bg-black/40 shadow-inner flex"
          onMouseMove={handleMouseMove}
        >
          {/* Vertical Toolbar (Premiere Style) */}
          <div className="w-12 border-r border-white/5 flex flex-col items-center py-4 gap-2 bg-black/20 z-40">
            {tools.map((tool) => (
              <button
                key={tool.id}
                onClick={() => setActiveTool(tool.id)}
                className={`p-2 rounded-md transition-all relative group/tool ${
                  activeTool === tool.id ? "bg-primary/20 text-primary" : "text-text-gray hover:text-white hover:bg-white/5"
                }`}
                title={tool.label}
              >
                <tool.icon className="w-4 h-4 relative z-10" />
                {activeTool === tool.id && (
                  <motion.div
                    layoutId="activeTool"
                    className="absolute inset-0 bg-primary/10 rounded-md border border-primary/20"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
                  />
                )}
                {/* Tooltip */}
                <div className="absolute left-full ml-2 px-2 py-1 bg-black/80 text-[10px] whitespace-nowrap rounded opacity-0 group-hover/tool:opacity-100 transition-opacity pointer-events-none border border-white/10 z-50">
                  {tool.label}
                </div>
              </button>
            ))}
          </div>

          <div className="flex-1 relative">
            <AnimatePresence mode="wait" initial={false}>
              {activeTab === "premiere" && (
                <motion.div
                  key="premiere"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="absolute inset-0"
                >
                  {/* Timeline Header/Ruler */}
                  <motion.div 
                    style={{ x: timelineX }}
                    className="absolute top-0 left-0 w-[120%] h-10 border-b border-white/5 flex items-end px-4 pb-1 gap-4 opacity-30"
                  >
                    {Array.from({ length: 120 }).map((_, i) => (
                      <div key={i} className={`w-px bg-white/40 ${i % 5 === 0 ? "h-5" : "h-2"}`} />
                    ))}
                  </motion.div>

                  {/* Tracks Area */}
                  <motion.div 
                    style={{ x: timelineX }}
                    className="absolute inset-0 pt-10 px-8 flex flex-col gap-3 w-[120%]"
                  >
                    {/* Track V3 */}
                    <div className="relative w-full h-8 bg-white/[0.01] rounded-lg border border-white/[0.03] flex items-center opacity-40">
                      <div className="absolute left-[10%] w-[15%] h-full bg-blue-accent/10 border border-white/5 rounded" />
                    </div>

                    {/* Track V2 */}
                    <div className="relative w-full h-8 bg-white/[0.01] rounded-lg border border-white/[0.03] flex items-center opacity-60">
                      <div className="absolute left-[30%] w-[20%] h-full bg-accent/10 border border-white/5 rounded" />
                    </div>

                    {/* Track V1 (Main) */}
                    <div className="relative w-full h-14 bg-white/[0.02] rounded-lg border border-white/[0.05] flex items-center shadow-inner">
                      {clips.map((clip, i) => (
                        <TimelineClip 
                          key={i} 
                          clip={clip} 
                          playheadX={playheadX} 
                          ratProgress={ratProgress}
                          gameStatus={gameStatus}
                          containerWidth={containerWidth} 
                        />
                      ))}
                    </div>

                    {/* The Rat Character */}
                    {gameStatus !== 'idle' && (
                      <motion.div
                        style={{ 
                          left: ratLeft,
                          top: ratTop
                        }}
                        animate={{ 
                          rotate: isJumping ? [0, 360] : 0
                        }}
                        transition={{ 
                          rotate: { duration: 0.6 }
                        }}
                        className="absolute z-50 pointer-events-none"
                      >
                        <div className="relative -translate-y-full">
                          <Mouse className="w-6 h-6 text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]" />
                          <motion.div 
                            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
                            transition={{ duration: 0.5, repeat: Infinity }}
                            className="absolute inset-0 bg-white/20 blur-md rounded-full"
                          />
                        </div>
                      </motion.div>
                    )}

                    {/* Track A1 (Audio) */}
                    <div className="relative w-full h-12 bg-white/[0.01] rounded-lg border border-white/[0.03] flex items-center">
                      <div className="absolute left-[5%] right-[5%] h-px bg-white/10" />
                      <div className="flex items-center h-full w-full px-4 gap-[1px]">
                        {Array.from({ length: 200 }).map((_, i) => (
                          <motion.div 
                            key={i} 
                            animate={{ 
                              height: [`${Math.random() * 30 + 10}%`, `${Math.random() * 70 + 20}%`, `${Math.random() * 30 + 10}%`] 
                            }}
                            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: i * 0.005 }}
                            className="w-px bg-blue-accent/30" 
                          />
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              )}

              {activeTab === "ae" && (
                <motion.div
                  key="ae"
                  initial={{ opacity: 0, scale: 0.99, y: 5 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 1.01, y: -5 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 flex items-center justify-center bg-black/20"
                >
                  <div className="relative w-full max-w-3xl h-48 flex items-center justify-center gap-12">
                    {/* Composition Viewport */}
                    <motion.div 
                      style={{ x: aeParallaxX, y: aeParallaxY }}
                      className="absolute inset-0 border border-white/5 rounded-xl bg-black/40 flex items-center justify-center overflow-hidden shadow-2xl"
                    >
                      <div className="absolute inset-0 grid grid-cols-12 grid-rows-12 opacity-5">
                        {Array.from({ length: 144 }).map((_, i) => (
                          <div key={i} className="border-[0.5px] border-white" />
                        ))}
                      </div>
                      
                      {/* Floating Motion Elements */}
                      {[1, 2, 3].map((i) => (
                        <motion.div
                          key={i}
                          animate={{
                            y: [0, -20, 0],
                            rotate: [0, 10, -10, 0],
                            scale: [1, 1.05, 1],
                          }}
                          transition={{
                            duration: 5 + i,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: i * 0.7,
                          }}
                          className="w-24 h-24 glass rounded-2xl border-white/10 flex flex-col items-center justify-center relative group shadow-2xl mx-3"
                        >
                          <div className={`w-8 h-8 rounded-lg ${i === 1 ? "bg-primary/50" : i === 2 ? "bg-accent/50" : "bg-blue-accent/50"} blur-md group-hover:blur-xl transition-all shadow-lg`} />
                          <div className="mt-3 text-[8px] font-mono opacity-40 uppercase tracking-[0.3em]">
                            Layer_{i}
                          </div>
                          
                          {/* Keyframes Path */}
                          <div className="absolute -right-6 top-1/2 -translate-y-1/2 flex flex-col gap-2">
                            <motion.div 
                              animate={{ scale: [1, 1.4, 1], opacity: [0.3, 1, 0.3] }}
                              transition={{ duration: 2, repeat: Infinity, delay: i }}
                              className="w-1.5 h-1.5 bg-accent rotate-45 shadow-[0_0_10px_rgba(255,77,157,0.5)]" 
                            />
                            <div className="w-1.5 h-1.5 bg-white/10 rotate-45" />
                          </div>
                        </motion.div>
                      ))}
                    </motion.div>
                    
                    {/* Motion Path SVG */}
                    <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-10">
                      <motion.path
                        d="M 100 200 Q 400 50 700 200 T 1200 200"
                        fill="none"
                        stroke="white"
                        strokeWidth="1"
                        strokeDasharray="4 4"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                      />
                    </svg>
                  </div>
                </motion.div>
              )}

              {activeTab === "photoshop" && (
                <motion.div
                  key="photoshop"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="absolute inset-0 flex items-center justify-center p-8 bg-black/20 overflow-hidden"
                >
                  <motion.div 
                    style={{ x: psParallaxX, y: psParallaxY }}
                    className="relative w-full max-w-4xl h-full grid grid-cols-4 gap-4"
                  >
                    {/* Layered Artboards */}
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                      <motion.div
                        key={i}
                        whileHover={{ 
                          scale: 1.02, 
                          y: -3,
                          rotate: Math.random() * 2 - 1,
                          borderColor: "rgba(255,255,255,0.2)",
                          boxShadow: "0 10px 20px rgba(0,0,0,0.3)"
                        }}
                        className="glass rounded-xl border-white/5 p-3 flex flex-col gap-2 group cursor-pointer relative overflow-hidden transition-colors hover:bg-white/[0.02]"
                      >
                        <div className={`w-full aspect-video rounded-lg bg-gradient-to-br ${i % 2 === 0 ? "from-primary/10 to-accent/10" : "from-blue-accent/10 to-primary/10"} group-hover:opacity-100 opacity-40 transition-all`} />
                        <div className="space-y-1.5">
                          <div className="h-0.5 w-3/4 bg-white/10 rounded-full" />
                          <div className="h-0.5 w-1/2 bg-white/5 rounded-full" />
                        </div>
                        
                        {/* Selection Handles */}
                        <div className="absolute top-1 left-1 w-1 h-1 bg-blue-accent opacity-0 group-hover:opacity-100" />
                        <div className="absolute top-1 right-1 w-1 h-1 bg-blue-accent opacity-0 group-hover:opacity-100" />
                        <div className="absolute bottom-1 left-1 w-1 h-1 bg-blue-accent opacity-0 group-hover:opacity-100" />
                        <div className="absolute bottom-1 right-1 w-1 h-1 bg-blue-accent opacity-0 group-hover:opacity-100" />
                      </motion.div>
                    ))}
                    
                    {/* Floating Layers Panel */}
                    <motion.div 
                      animate={{ y: [0, 8, 0] }}
                      transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                      className="absolute top-0 -right-8 w-36 h-48 glass rounded-xl border-white/10 p-3 flex flex-col gap-2 opacity-50 backdrop-blur-2xl shadow-2xl"
                    >
                      <div className="text-[8px] font-bold opacity-30 uppercase tracking-widest mb-1">Layers</div>
                      {[1, 2, 3, 4, 5].map(l => (
                        <div key={l} className="flex items-center gap-2 p-1 rounded bg-white/5 border border-white/5">
                          <div className="w-4 h-4 rounded bg-white/10" />
                          <div className="h-0.5 w-8 bg-white/20 rounded" />
                        </div>
                      ))}
                    </motion.div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Global Playhead (Premiere Focus) */}
            <motion.div 
              className="absolute top-0 bottom-0 w-px bg-accent z-30 pointer-events-none shadow-[0_0_20px_rgba(255,77,157,0.8)]"
              style={{ 
                x: playheadX,
                opacity: (activeTab === "premiere" && gameStatus === 'idle') ? 1 : 0.1
              }}
            >
              {/* Playhead Handle */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-5 h-5 bg-accent rotate-45 -translate-y-1/2 shadow-2xl border border-white/20" />
              
              {/* Playhead Glow */}
              <div className="absolute inset-0 w-12 -left-6 bg-gradient-to-r from-transparent via-accent/10 to-transparent" />
            </motion.div>

            {/* Custom Cursor / Software Pointer */}
            <motion.div
              className="absolute w-8 h-8 border border-white/40 rounded-full pointer-events-none z-50 flex items-center justify-center mix-blend-difference"
              style={{ 
                x: cursorX,
                y: cursorY,
                opacity: gameStatus === 'idle' ? 1 : 0
              }}
            >
              <div className="w-1.5 h-1.5 bg-white rounded-full shadow-[0_0_10px_rgba(255,255,255,0.8)]" />
              {/* Crosshair lines */}
              <div className="absolute w-full h-px bg-white/20" />
              <div className="absolute h-full w-px bg-white/20" />
            </motion.div>

            {/* Winner Overlay */}
            <AnimatePresence>
              {gameStatus === 'winner' && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 z-[60] bg-black/80 backdrop-blur-sm flex flex-col items-center justify-center overflow-hidden"
                >
                  {/* Confetti Particles */}
                  {Array.from({ length: 20 }).map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ y: -20, x: Math.random() * 800 - 400, opacity: 1 }}
                      animate={{ 
                        y: 400, 
                        rotate: 360,
                        opacity: 0
                      }}
                      transition={{ duration: 2, delay: i * 0.1, repeat: Infinity }}
                      className={`absolute w-2 h-2 rounded-full ${i % 3 === 0 ? 'bg-primary' : i % 3 === 1 ? 'bg-accent' : 'bg-blue-accent'}`}
                    />
                  ))}
                  
                  <motion.div
                    initial={{ scale: 0.8, y: 20 }}
                    animate={{ scale: 1, y: 0 }}
                    className="text-center relative z-10"
                  >
                    <Trophy className="w-16 h-16 text-accent mx-auto mb-4 drop-shadow-[0_0_20px_rgba(255,77,157,0.5)]" />
                    <h4 className="text-5xl font-bold text-white mb-2">Edit Completed 🎬</h4>
                    <p className="text-text-gray mb-8">You mastered the timeline!</p>
                    <button 
                      onClick={startGame}
                      className="px-8 py-3 bg-accent text-white rounded-xl font-bold hover:scale-105 transition-transform shadow-[0_0_20px_rgba(255,77,157,0.3)]"
                    >
                      Play Again
                    </button>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Timecode & Status Bar */}
            <div className="absolute bottom-4 left-16 right-8 flex justify-between items-center z-40">
              <div className="flex gap-6 items-center">
                {gameStatus === 'idle' ? (
                  <button 
                    onClick={startGame}
                    className="flex items-center gap-2 px-4 py-2 bg-primary/20 text-primary rounded-xl border border-primary/30 font-bold text-xs hover:bg-primary/30 transition-colors"
                  >
                    <Gamepad2 className="w-4 h-4" />
                    START EDIT GAME
                  </button>
                ) : (
                  <div className="flex gap-2">
                    <button 
                      onClick={jump}
                      className="flex items-center gap-2 px-6 py-2 bg-white text-black rounded-xl font-bold text-xs hover:scale-105 transition-transform shadow-xl"
                    >
                      JUMP
                    </button>
                    <button 
                      onClick={() => setGameStatus('idle')}
                      className="p-2 bg-white/10 text-white rounded-xl hover:bg-white/20 transition-colors"
                      title="Reset Game"
                    >
                      <RotateCcw className="w-4 h-4" />
                    </button>
                  </div>
                )}
                
                <motion.div 
                  layout
                  className="flex items-center gap-3 px-3 py-1.5 bg-black/80 rounded-xl border border-white/10 font-mono text-[11px] text-accent shadow-2xl backdrop-blur-xl"
                >
                  <Clock className="w-3.5 h-3.5" />
                  <span className="tracking-widest">{gameStatus === 'playing' ? `CURRENT CLIP: ${clips[currentClipIndex].label}` : timecode}</span>
                </motion.div>
                
                <div className="flex gap-4 items-center">
                  <div className="flex gap-1.5">
                    {tabs.map(t => (
                      <div 
                        key={t.id}
                        className={`w-1.5 h-1.5 rounded-full transition-all duration-500 ${
                          activeTab === t.id ? "bg-accent scale-125 shadow-[0_0_8px_rgba(255,77,157,0.6)]" : "bg-white/10"
                        }`} 
                      />
                    ))}
                  </div>
                  <span className="text-[9px] font-mono opacity-30 uppercase tracking-[0.2em]">
                    {activeTab === "premiere" ? "Mercury Playback Engine" : activeTab === "ae" ? "Cinema 4D Renderer" : "Creative Cloud Sync"}
                  </span>
                </div>
              </div>
              
              <div className="flex items-center gap-4 opacity-40">
                <div className="flex items-center gap-2 text-[9px] font-mono">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                  LIVE PREVIEW
                </div>
                <div className="w-px h-3 bg-white/20" />
                <div className="text-[9px] font-mono">30 FPS</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Skills = () => {
  const skills = [
    { name: "Adobe Premiere Pro", level: 95 },
    { name: "After Effects", level: 85 },
    { name: "Photoshop", level: 80 },
    { name: "Storytelling", level: 90 },
    { name: "Color Grading", level: 85 },
    { name: "Sound Design", level: 80 },
  ];

  return (
    <section className="py-24 bg-white/2">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-accent font-bold uppercase tracking-widest text-sm mb-4">Expertise</h2>
          <h3 className="text-4xl font-bold">My Creative Arsenal</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
          {skills.map((skill) => (
            <div key={skill.name}>
              <div className="flex justify-between mb-2">
                <span className="font-bold">{skill.name}</span>
              </div>
              <div className="h-2 bg-white/5 rounded-full overflow-hidden relative">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ 
                    duration: 1.5, 
                    ease: "easeInOut" 
                  }}
                  className="h-full bg-gradient-primary relative shadow-[0_0_15px_rgba(168,85,247,0.4)]"
                >
                  {/* Subtle gradient movement overlay */}
                  <motion.div
                    animate={{
                      x: ["-100%", "100%"],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent w-full h-full"
                  />
                </motion.div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ReelCard = ({ id, activeVideoId, setActiveVideoId }: any) => {
  const [isHovered, setIsHovered] = useState(false);
  const isPlaying = activeVideoId === id;

  return (
    <motion.div 
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => setActiveVideoId(activeVideoId === id ? null : id)}
      whileHover={{ scale: 1.05, y: -5 }}
      className="aspect-[9/16] glass rounded-2xl overflow-hidden border-white/5 relative group cursor-pointer shadow-lg hover:shadow-accent/20 transition-all duration-500"
    >
      {isPlaying ? (
        <iframe 
          className="w-full h-full"
          src={`https://www.youtube.com/embed/${id}?autoplay=1&mute=0&controls=1&loop=1&playlist=${id}&modestbranding=1`}
          title="Reel Player"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      ) : (
        <>
          {isHovered ? (
            <div className="w-full h-full relative">
              <iframe 
                className="w-full h-full scale-110 pointer-events-none"
                src={`https://www.youtube.com/embed/${id}?autoplay=1&mute=1&controls=0&loop=1&playlist=${id}&modestbranding=1`}
                title="Reel Preview"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              ></iframe>
              <div className="absolute top-4 right-4 bg-black/40 backdrop-blur-md p-2 rounded-full border border-white/10">
                <VolumeX size={16} className="text-white/60" />
              </div>
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/10 group-hover:bg-transparent transition-colors duration-500">
                <div className="w-14 h-14 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 group-hover:scale-110 transition-transform">
                  <Play fill="white" size={24} className="ml-1" />
                </div>
                <span className="mt-3 text-[10px] font-bold uppercase tracking-widest text-white/60">Click for Sound</span>
              </div>
            </div>
          ) : (
            <>
              <img 
                src={`https://img.youtube.com/vi/${id}/hqdefault.jpg`} 
                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500"
                alt="Reel Thumbnail"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-transparent transition-colors duration-500">
                <div className="w-14 h-14 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 group-hover:scale-110 transition-transform">
                  <Play fill="white" size={24} className="ml-1" />
                </div>
              </div>
            </>
          )}
          <div className="absolute top-4 right-4 bg-black/40 backdrop-blur-md p-2 rounded-full border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity">
            <Volume2 size={16} className="text-accent" />
          </div>
        </>
      )}
      <div className="absolute bottom-4 left-4 z-10">
        <Youtube size={18} className="text-white/60 group-hover:text-accent transition-colors" />
      </div>
      <div className="absolute inset-0 border-2 border-transparent group-hover:border-accent/30 rounded-2xl pointer-events-none transition-colors duration-500" />
    </motion.div>
  );
};

const VideoCard = ({ video, activeVideoId, setActiveVideoId }: any) => {
  const isPlaying = activeVideoId === video.id;
  
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="glass rounded-3xl overflow-hidden border-white/5 group cursor-pointer"
      onClick={() => setActiveVideoId(activeVideoId === video.id ? null : video.id)}
    >
      <div className="aspect-video relative">
        {isPlaying ? (
          <iframe 
            className="w-full h-full"
            src={video.type === "youtube" 
              ? `https://www.youtube.com/embed/${video.id}?autoplay=1&mute=0&controls=1` 
              : `https://www.instagram.com/reel/${video.id}/embed`}
            title={video.title}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        ) : (
          <div className="w-full h-full relative">
            <img 
              src={video.type === "youtube" 
                ? `https://img.youtube.com/vi/${video.id}/hqdefault.jpg`
                : `https://picsum.photos/seed/${video.id}/640/360`} 
              className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500"
              alt={video.title}
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-transparent transition-colors duration-500">
              <div className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 group-hover:scale-110 transition-transform">
                <Play fill="white" size={32} className="ml-1" />
              </div>
            </div>
          </div>
        )}
      </div>
      <div className="p-6 flex justify-between items-center">
        <span className="font-bold">{video.type === "youtube" ? "YouTube Content" : "Instagram Content"}</span>
        <div className="p-2 bg-white/5 rounded-full text-text-gray group-hover:text-accent transition-colors">
          {video.type === "youtube" ? <Youtube size={20} /> : <Instagram size={20} />}
        </div>
      </div>
    </motion.div>
  );
};

const Portfolio = () => {
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);
  
  const youtubeVideos = [
    { id: "SGCmGcJb7MA", title: "Project 1", type: "youtube" },
    { id: "wLkRFVqGLkA", title: "Project 2", type: "youtube" },
    { id: "MHNKGeL4FsI", title: "Project 3", type: "youtube" },
    { id: "u1LC71EFQTU", title: "Project 4", type: "youtube" },
    { id: "I0UXQX4krMA", title: "Project 5", type: "youtube" },
    { id: "DU7QLvwkmBT", title: "Instagram Content", type: "instagram" },
  ];

  const reels = [
    "qDoaFKn-jhQ",
    "ynllfoXQ6zc",
    "n4cfIr3Vrn4",
    "0ard1N-X5S4",
    "PHpQHxvrzn0",
    "iJYZdYJ0FBo"
  ];

  return (
    <section id="portfolio" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-accent font-bold uppercase tracking-widest text-sm mb-4">Portfolio</h2>
          <h3 className="text-4xl font-bold">Featured YouTube Edits</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          {youtubeVideos.map((video) => (
            <VideoCard 
              key={video.id} 
              video={video} 
              activeVideoId={activeVideoId} 
              setActiveVideoId={setActiveVideoId} 
            />
          ))}
        </div>

        <div className="text-center mb-16">
          <h3 className="text-4xl font-bold">Shorts & Reels</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {reels.map((id) => (
            <ReelCard 
              key={id} 
              id={id} 
              activeVideoId={activeVideoId} 
              setActiveVideoId={setActiveVideoId} 
            />
          ))}
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    { 
      title: "Video Editing", 
      desc: "Professional cinematic editing for high-end digital content.", 
      icon: <Video size={32} /> 
    },
    { 
      title: "Social Media Content", 
      desc: "Engaging reels and shorts designed to go viral.", 
      icon: <Instagram size={32} /> 
    },
    { 
      title: "YouTube Editing", 
      desc: "Retention-focused editing for long-form YouTube creators.", 
      icon: <Youtube size={32} /> 
    },
    { 
      title: "Motion Graphics", 
      desc: "Futuristic animations and visual elements for your brand.", 
      icon: <Layers size={32} /> 
    },
    { 
      title: "Color Grading", 
      desc: "Professional color correction and cinematic grading.", 
      icon: <Palette size={32} /> 
    },
    { 
      title: "Ads & Promos", 
      desc: "High-converting video ads for marketing and sales.", 
      icon: <Award size={32} /> 
    },
  ];

  return (
    <section id="services" className="py-24 bg-white/2 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] bg-primary/5 blur-[150px] rounded-full" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-accent font-bold uppercase tracking-widest text-sm mb-4">Services</h2>
          <h3 className="text-4xl font-bold">What I Can Do For You</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <motion.div 
              key={service.title}
              whileHover={{ y: -10 }}
              className="glass p-8 rounded-3xl border-white/5 hover:border-accent/30 transition-colors group"
            >
              <div className="w-16 h-16 bg-gradient-primary rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-primary/20 group-hover:scale-110 transition-transform">
                {service.icon}
              </div>
              <h4 className="text-xl font-bold mb-4">{service.title}</h4>
              <p className="text-text-gray text-sm leading-relaxed">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Resume = () => {
  return (
    <section id="resume" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-accent font-bold uppercase tracking-widest text-sm mb-4">Resume</h2>
          <h3 className="text-4xl font-bold">My Professional Journey</h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h4 className="text-2xl font-bold mb-8 flex items-center gap-3">
              <span className="w-8 h-8 bg-accent/20 rounded-lg flex items-center justify-center text-accent">
                <Award size={18} />
              </span>
              Education
            </h4>
            
            <div className="space-y-8 border-l-2 border-white/10 ml-4 pl-8 relative">
              <div className="relative">
                <div className="absolute -left-[41px] top-0 w-4 h-4 rounded-full bg-accent border-4 border-background" />
                <div className="text-accent font-bold mb-1">2022 – 2025</div>
                <h5 className="text-lg font-bold">Bachelor of Computer Applications (BCA)</h5>
                <p className="text-sm text-text-gray italic mb-2">United University, Prayagraj</p>
                <p className="text-sm text-text-gray">Focused on software development and digital media technologies.</p>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-2xl font-bold mb-8 flex items-center gap-3">
              <span className="w-8 h-8 bg-blue-accent/20 rounded-lg flex items-center justify-center text-blue-accent">
                <Layers size={18} />
              </span>
              Experience
            </h4>
            
            <div className="space-y-12 border-l-2 border-white/10 ml-4 pl-8 relative">
              <div className="relative">
                <div className="absolute -left-[41px] top-0 w-4 h-4 rounded-full bg-blue-accent border-4 border-background" />
                <div className="text-blue-accent font-bold mb-1">Dec 2025 – Present</div>
                <h5 className="text-lg font-bold">Video Editor</h5>
                <p className="text-sm text-text-gray italic mb-2">Inconnect News</p>
                <ul className="text-sm text-text-gray list-disc ml-4 space-y-1">
                  <li>News & social media editing</li>
                  <li>Motion graphics & captions</li>
                  <li>Fast-paced workflow management</li>
                </ul>
              </div>

              <div className="relative">
                <div className="absolute -left-[41px] top-0 w-4 h-4 rounded-full bg-blue-accent border-4 border-background" />
                <div className="text-blue-accent font-bold mb-1">July – Nov 2025</div>
                <h5 className="text-lg font-bold">Senior Video Editor</h5>
                <p className="text-sm text-text-gray italic mb-2">Digital Hexa</p>
                <ul className="text-sm text-text-gray list-disc ml-4 space-y-1">
                  <li>Marketing & promotional videos</li>
                  <li>Multi-client editing and coordination</li>
                </ul>
              </div>

              <div className="relative">
                <div className="absolute -left-[41px] top-0 w-4 h-4 rounded-full bg-blue-accent border-4 border-background" />
                <div className="text-blue-accent font-bold mb-1">2024 – Present</div>
                <h5 className="text-lg font-bold">Freelance Video Editor</h5>
                <p className="text-sm text-text-gray italic mb-2">Self-Employed</p>
                <p className="text-sm text-text-gray">Working with clients like Transforming 360, Digital Hexa, and Dr. Arim / Dr. Sabeela.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    // Construct WhatsApp message
    const waMessage = encodeURIComponent(`*New Inquiry from Portfolio*\n\n*Name:* ${formData.name}\n*Email:* ${formData.email}\n*Subject:* ${formData.subject}\n*Message:* ${formData.message}`);
    const waUrl = `https://wa.me/919569724425?text=${waMessage}`;

    // Construct Email message
    const mailtoUrl = `mailto:shailendraabhistar@gmail.com?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`)}`;

    // Simulate a small delay for the "loading" effect
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Open WhatsApp
    window.open(waUrl, '_blank');
    
    // Also trigger email
    window.location.href = mailtoUrl;

    setStatus('success');
    setFormData({ name: "", email: "", subject: "", message: "" });

    setTimeout(() => setStatus('idle'), 5000);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-accent font-bold uppercase tracking-widest text-sm mb-4">Get In Touch</h2>
          <h3 className="text-4xl md:text-5xl font-bold">Let's Create Something <span className="text-gradient-primary">Epic</span></h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-1 space-y-8">
            <div className="glass p-8 rounded-3xl border-white/5 space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-accent/20 rounded-2xl flex items-center justify-center text-accent shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h5 className="font-bold mb-1">Phone / WhatsApp</h5>
                  <p className="text-sm text-text-gray">+91 95697 24425</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/20 rounded-2xl flex items-center justify-center text-primary shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <h5 className="font-bold mb-1">Email</h5>
                  <p className="text-sm text-text-gray">shailendraabhistar@gmail.com</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-accent/20 rounded-2xl flex items-center justify-center text-blue-accent shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h5 className="font-bold mb-1">Location</h5>
                  <p className="text-sm text-text-gray">Jhunsi Prayagraj, UP, India</p>
                </div>
              </div>
            </div>

            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="relative group"
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-primary to-accent rounded-3xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
              <a 
                href="https://wa.me/919569724425" 
                target="_blank"
                rel="noopener noreferrer"
                className="relative block w-full bg-background border border-white/10 p-6 rounded-3xl text-center font-bold text-xl transition-all"
              >
                Direct WhatsApp Chat
              </a>
            </motion.div>
          </div>

          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="glass p-6 md:p-10 rounded-3xl border-white/5 space-y-6 relative">
              {status === 'success' && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute inset-0 z-20 bg-background/80 backdrop-blur-md flex flex-col items-center justify-center rounded-3xl text-center p-6"
                >
                  <div className="w-20 h-20 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mb-4">
                    <CheckCircle2 size={40} />
                  </div>
                  <h4 className="text-2xl font-bold mb-2">Message Sent Successfully!</h4>
                  <p className="text-text-gray mb-6">I'll get back to you as soon as possible.</p>
                  <button 
                    type="button"
                    onClick={() => setStatus('idle')}
                    className="px-8 py-3 bg-white text-background font-bold rounded-xl hover:bg-accent hover:text-white transition-all"
                  >
                    Send Another
                  </button>
                </motion.div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="block text-xs font-bold uppercase text-text-gray tracking-wider ml-1">Your Name</label>
                  <input 
                    required
                    type="text" 
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 focus:outline-none focus:border-accent focus:ring-4 focus:ring-accent/10 transition-all duration-300 placeholder:text-white/20"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-xs font-bold uppercase text-text-gray tracking-wider ml-1">Your Email</label>
                  <input 
                    required
                    type="email" 
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 focus:outline-none focus:border-accent focus:ring-4 focus:ring-accent/10 transition-all duration-300 placeholder:text-white/20"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="block text-xs font-bold uppercase text-text-gray tracking-wider ml-1">Subject</label>
                <input 
                  required
                  type="text" 
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 focus:outline-none focus:border-accent focus:ring-4 focus:ring-accent/10 transition-all duration-300 placeholder:text-white/20"
                  placeholder="Project Inquiry"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-xs font-bold uppercase text-text-gray tracking-wider ml-1">Message</label>
                <textarea 
                  required
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 focus:outline-none focus:border-accent focus:ring-4 focus:ring-accent/10 transition-all duration-300 resize-none placeholder:text-white/20"
                  placeholder="Tell me about your project, goals, and timeline..."
                ></textarea>
              </div>
              
              <button 
                disabled={status === 'loading'}
                className="w-full group relative overflow-hidden bg-white text-background font-bold py-5 rounded-2xl hover:text-white transition-all duration-500 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <div className="absolute inset-0 bg-gradient-primary translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
                <span className="relative flex items-center justify-center gap-2">
                  {status === 'loading' ? (
                    <>
                      <Loader2 className="animate-spin" size={20} />
                      Processing...
                    </>
                  ) : (
                    <>
                      <Send size={20} />
                      Send Message
                    </>
                  )}
                </span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
        <div>
          <div className="text-2xl font-bold tracking-tighter mb-2 border-2 border-primary/50 px-3 py-1 inline-block rounded-sm uppercase">
            shailendra yadav<span className="text-accent">.</span>
          </div>
          <p className="text-sm text-text-gray">© 2026 Shailendra Yadav. All rights reserved.</p>
        </div>

        <div className="flex items-center gap-6">
          <p className="text-sm text-text-gray italic">Let's build the future of video.</p>
        </div>

        <div className="text-sm text-text-gray">
          Designed for <span className="text-white font-bold">High Conversion</span>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen grid-bg selection:bg-accent selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <About />
        <TimelineAnimation />
        <Skills />
        <Resume />
        <Portfolio />
        <Services />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
