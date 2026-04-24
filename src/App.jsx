import React, { useState, useEffect, useRef } from 'react';
import { 
  Search, BookOpen, Star, PlayCircle, Clock, Users, 
  ChevronRight, Heart, Menu, X, Sun, Moon, LogIn, 
  User, CheckCircle, MonitorPlay, BarChart, Settings, 
  LogOut, Award, Flame, Zap, MessageCircle, Send, 
  Bot, Sparkles, GraduationCap, ArrowUpCircle, Play,
  Share2, MessageSquare, MousePointer2, Compass,
  ShoppingCart, ShieldCheck, CreditCard, Volume2, Maximize, Settings2
} from 'lucide-react';

// --- MOCK DATA ---
const COURSES = [
  {
    id: 1,
    title: "Complete Web Development Bootcamp 2026",
    instructor: "Sarah Jenkins",
    rating: 4.8,
    reviews: 12450,
    price: 89.99,
    originalPrice: 199.99,
    thumbnail: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=600",
    videoBg: "bg-gradient-to-br from-blue-600 to-indigo-900",
    duration: "65 hours",
    level: "Beginner",
    category: "Development",
    tags: ["React", "Node.js", "MongoDB"],
    progress: 45,
    chapters: ["1. HTML5 & CSS3 Masters", "2. JavaScript Algorithms", "3. React 19+ Deep Dive"],
    bestseller: true
  },
  {
    id: 2,
    title: "Advanced UI/UX Design Masterclass",
    instructor: "Marcus Chen",
    rating: 4.9,
    reviews: 8230,
    price: 69.99,
    originalPrice: 149.99,
    thumbnail: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=600",
    videoBg: "bg-gradient-to-br from-fuchsia-600 to-pink-900",
    duration: "24 hours",
    level: "Intermediate",
    category: "Design",
    tags: ["Figma", "Prototyping", "Wireframing"],
    progress: 12,
    chapters: ["1. Color Theory & Typrography", "2. Advanced Figma Prototyping", "3. User Testing Metrics"],
    bestseller: true
  },
  {
    id: 3,
    title: "Machine Learning A-Z: AI, Python & R",
    instructor: "Dr. Elena Rostova",
    rating: 4.7,
    reviews: 21000,
    price: 94.99,
    originalPrice: 249.99,
    thumbnail: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&q=80&w=600",
    videoBg: "bg-gradient-to-br from-emerald-600 to-teal-900",
    duration: "42 hours",
    level: "Advanced",
    category: "Data Science",
    tags: ["Python", "TensorFlow", "AI"],
    progress: 88,
    chapters: ["1. Python Data Structures", "2. Neural Networks in TensorFlow", "3. Deploying AI Models"],
    bestseller: false
  },
  {
    id: 4,
    title: "Digital Marketing Masterclass",
    instructor: "James Wilson",
    rating: 4.6,
    reviews: 5400,
    price: 49.99,
    originalPrice: 99.99,
    thumbnail: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?auto=format&fit=crop&q=80&w=600",
    videoBg: "bg-gradient-to-br from-orange-600 to-red-900",
    duration: "30 hours",
    level: "Beginner",
    category: "Business",
    tags: ["SEO", "Social Media", "Ads"],
    chapters: ["1. SEO Fundamentals", "2. Social Media Algorithms", "3. Paid Advertising ROI"],
    bestseller: false
  },
  {
    id: 5,
    title: "The Complete React Native Course",
    instructor: "Alex Rivera",
    rating: 4.8,
    reviews: 9300,
    price: 79.99,
    originalPrice: 159.99,
    thumbnail: "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&q=80&w=600",
    videoBg: "bg-gradient-to-br from-cyan-600 to-blue-900",
    duration: "38 hours",
    level: "Intermediate",
    category: "Development",
    tags: ["React Native", "iOS", "Android"],
    chapters: ["1. React Native CLI", "2. Navigation & Routing", "3. Publishing to App Stores"],
    bestseller: true
  },
  {
    id: 6,
    title: "Financial Modeling & Valuation",
    instructor: "Robert Kiyoshi",
    rating: 4.9,
    reviews: 3200,
    price: 119.99,
    originalPrice: 299.99,
    thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=600",
    videoBg: "bg-gradient-to-br from-green-600 to-emerald-900",
    duration: "55 hours",
    level: "Advanced",
    category: "Finance",
    tags: ["Excel", "Valuation", "Investing"],
    chapters: ["1. Excel Mastery", "2. Discounted Cash Flow (DCF)", "3. Real Estate Modeling"],
    bestseller: false
  }
];

const CATEGORIES = ["Development", "Design", "Business", "Data Science", "Marketing", "Finance"];

const INSTRUCTORS = [
  { id: 1, name: "Sarah Jenkins", role: "Senior Web Developer", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400", students: "142,500", courses: 12, bio: "Sarah is a full-stack engineer with over 10 years of experience building scalable web applications for Fortune 500 companies. She is passionate about teaching and has helped thousands of students transition into tech careers." },
  { id: 2, name: "Marcus Chen", role: "UX/UI Lead at TechCorp", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400", students: "85,200", courses: 8, bio: "Marcus leads the design systems team at a top Silicon Valley firm. His courses focus on practical, industry-standard design workflows, bridging the gap between aesthetic theory and interactive prototyping." },
  { id: 3, name: "Dr. Elena Rostova", role: "AI Researcher", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400", students: "210,000", courses: 5, bio: "Elena holds a PhD in Computer Science with a focus on Deep Learning. Her clear, structured approach to complex algorithms makes her one of the highest-rated data science instructors globally." },
];

const MOCK_REVIEWS = [
  { id: 1, user: "Michael T.", rating: 5, date: "2 weeks ago", text: "Absolutely phenomenal course. The instructor breaks down complex topics into easily digestible pieces. Highly recommend for anyone looking to upskill quickly.", avatar: "MT" },
  { id: 2, user: "Jessica R.", rating: 5, date: "1 month ago", text: "I've taken a lot of courses online, but this one stands out. The real-world projects actually helped me land my first junior role. Worth every penny.", avatar: "JR" },
  { id: 3, user: "David K.", rating: 4, date: "2 months ago", text: "Great content and very well structured. I just wish there were a few more exercises in section 3. Otherwise, perfect!", avatar: "DK" },
];

const BLOG_POSTS = [
  { id: 1, title: "The Future of Web Frameworks in 2026", category: "Development", date: "Oct 12, 2025", image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=600" },
  { id: 2, title: "Mastering Figma's New AI Generation Tools", category: "Design", date: "Sep 28, 2025", image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=600" },
  { id: 3, title: "How to Build a High-Converting Landing Page", category: "Marketing", date: "Sep 15, 2025", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=600" },
];

// --- OUT OF THE BOX FEATURE: LIVE MULTIPLAYER CURSORS ---
const LiveCursors = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-[100] overflow-hidden hidden md:block">
      <div className="absolute animate-cursor-1 flex flex-col items-center drop-shadow-xl">
        <MousePointer2 size={24} className="text-fuchsia-500 fill-fuchsia-500 -rotate-12" />
        <div className="bg-fuchsia-500 text-white text-[10px] font-bold px-2 py-1 rounded-full mt-1 animate-pulse">Alex is exploring</div>
      </div>
      <div className="absolute animate-cursor-2 flex flex-col items-center drop-shadow-xl">
        <MousePointer2 size={24} className="text-emerald-500 fill-emerald-500 -rotate-12" />
        <div className="bg-emerald-500 text-white text-[10px] font-bold px-2 py-1 rounded-full mt-1 animate-pulse">Priya signed up</div>
      </div>
      <div className="absolute animate-cursor-3 flex flex-col items-center drop-shadow-xl">
        <MousePointer2 size={24} className="text-blue-500 fill-blue-500 -rotate-12" />
        <div className="bg-blue-500 text-white text-[10px] font-bold px-2 py-1 rounded-full mt-1 animate-pulse">Sam is viewing UI/UX</div>
      </div>
    </div>
  );
};

// --- REUSABLE COMPONENTS ---

const StarRating = ({ rating }) => (
  <div className="flex items-center space-x-1">
    {[1, 2, 3, 4, 5].map((star) => (
      <Star key={star} size={14} className={star <= Math.round(rating) ? "text-yellow-400 fill-current" : "text-gray-300 dark:text-gray-600"} />
    ))}
    <span className="text-sm font-semibold ml-1 text-gray-700 dark:text-gray-300">{rating}</span>
  </div>
);

const ProgressBar = ({ progress }) => (
  <div className="w-full">
    <div className="flex justify-between text-xs mb-1">
      <span className="text-gray-600 dark:text-gray-400">Progress</span>
      <span className="font-semibold text-indigo-600 dark:text-indigo-400">{progress}%</span>
    </div>
    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
      <div className="bg-indigo-600 h-2 rounded-full transition-all duration-1000 ease-out" style={{ width: `${progress}%` }}></div>
    </div>
  </div>
);

const CourseCard = ({ course, onClick, showProgress = false }) => {
  const [isWishlisted, setIsWishlisted] = useState(false);

  return (
    <div 
      className="group bg-white/70 dark:bg-slate-800/70 backdrop-blur-lg rounded-[2rem] overflow-hidden shadow-sm hover:shadow-[0_8px_30px_rgba(79,70,229,0.15)] dark:hover:shadow-[0_8px_30px_rgba(99,102,241,0.2)] transition-all duration-500 border border-white/50 dark:border-slate-700/50 flex flex-col cursor-pointer transform hover:-translate-y-2 relative"
      onClick={() => onClick(course.id)}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/0 to-fuchsia-500/0 group-hover:from-indigo-500/5 group-hover:to-fuchsia-500/5 transition-colors duration-500 z-0"></div>
      
      <div className="relative aspect-[4/3] overflow-hidden m-2 rounded-[1.5rem] z-10 bg-slate-900">
        <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 group-hover:opacity-40 transition-all duration-700 ease-out" />
        
        <div className="absolute inset-0 flex flex-col justify-center p-6 opacity-0 group-hover:opacity-100 translate-y-8 group-hover:translate-y-0 transition-all duration-500 pointer-events-none">
          <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-3 flex items-center"><PlayCircle size={14} className="mr-2 text-fuchsia-400" /> Syllabus Preview</h4>
          <ul className="space-y-2 text-sm text-gray-200">
            {course.chapters?.map((chapter, idx) => (
              <li key={idx} className="flex items-start line-clamp-1"><ChevronRight size={14} className="mr-1 mt-0.5 shrink-0 text-indigo-400" />{chapter}</li>
            ))}
          </ul>
        </div>

        <div className="absolute bottom-0 left-0 h-1.5 bg-gray-800/50 w-full transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 delay-100">
          <div className="h-full bg-gradient-to-r from-fuchsia-500 to-indigo-500 w-0 group-hover:w-3/4 transition-all duration-[2s] ease-in-out"></div>
        </div>

        <div className="absolute top-3 left-3 flex flex-col items-start gap-2 group-hover:-translate-y-16 transition-transform duration-300">
          <div className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-md px-3 py-1.5 rounded-full text-xs font-bold text-gray-800 dark:text-gray-200 tracking-wide shadow-sm">
            {course.level}
          </div>
          {course.bestseller && (
            <div className="bg-yellow-400 text-yellow-900 px-3 py-1.5 rounded-full text-xs font-extrabold tracking-wide shadow-sm flex items-center">
              <Star size={12} className="mr-1 fill-current" /> Bestseller
            </div>
          )}
        </div>
        
        <button 
          onClick={(e) => { e.stopPropagation(); setIsWishlisted(!isWishlisted); }}
          className="absolute top-3 right-3 p-2.5 rounded-full bg-white/50 dark:bg-black/50 hover:bg-white dark:hover:bg-slate-800 transition-colors backdrop-blur-md shadow-sm z-20 group-hover:-translate-y-10 group-hover:opacity-0"
        >
          <Heart size={16} className={isWishlisted ? "text-red-500 fill-current" : "text-gray-800 dark:text-gray-200"} />
        </button>
      </div>
      
      <div className="p-5 flex flex-col flex-grow relative z-10">
        <div className="flex items-center text-xs font-medium text-indigo-600 dark:text-indigo-400 mb-3 space-x-3">
          <span className="flex items-center bg-indigo-50 dark:bg-indigo-900/30 px-2 py-1 rounded-md"><Clock size={12} className="mr-1" /> {course.duration}</span>
          <span className="flex items-center bg-fuchsia-50 dark:bg-fuchsia-900/30 px-2 py-1 rounded-md text-fuchsia-600 dark:text-fuchsia-400"><BookOpen size={12} className="mr-1" /> {course.category}</span>
        </div>
        <h3 className="font-bold font-display text-xl leading-tight mb-2 text-gray-900 dark:text-white line-clamp-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
          {course.title}
        </h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4 flex-grow font-medium">by {course.instructor}</p>
        
        {!showProgress ? (
          <>
            <div className="flex items-center mb-4"><StarRating rating={course.rating} /><span className="text-xs text-gray-400 ml-2">({course.reviews.toLocaleString()})</span></div>
            <div className="flex items-baseline mt-auto pt-4 border-t border-gray-100 dark:border-slate-700/50">
              <span className="font-extrabold font-display text-2xl text-gray-900 dark:text-white">${course.price}</span>
              <span className="text-sm text-gray-400 line-through ml-2">${course.originalPrice}</span>
            </div>
          </>
        ) : (
          <div className="mt-auto pt-4 border-t border-gray-100 dark:border-slate-700/50"><ProgressBar progress={course.progress} /></div>
        )}
      </div>
    </div>
  );
};

const SkeletonCard = () => (
  <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-lg rounded-[2rem] overflow-hidden shadow-sm border border-white/50 dark:border-slate-700/50 flex flex-col animate-pulse">
    <div className="aspect-[4/3] bg-gray-200 dark:bg-slate-700 m-2 rounded-[1.5rem]"></div>
    <div className="p-5 flex flex-col flex-grow">
      <div className="h-4 bg-gray-200 dark:bg-slate-700 rounded w-1/3 mb-4"></div>
      <div className="h-6 bg-gray-200 dark:bg-slate-700 rounded w-full mb-2"></div>
      <div className="h-6 bg-gray-200 dark:bg-slate-700 rounded w-2/3 mb-4"></div>
      <div className="h-4 bg-gray-200 dark:bg-slate-700 rounded w-1/2 mb-6 flex-grow"></div>
      <div className="h-8 bg-gray-200 dark:bg-slate-700 rounded w-1/4 mt-auto"></div>
    </div>
  </div>
);

// --- OUT OF THE BOX FEATURE: LUMINA FLOW (TIKTOK STYLE DISCOVERY) ---
const FlowDiscoveryPage = ({ navigate }) => {
  return (
    <div className="bg-black min-h-[calc(100vh-80px)] -mt-24 pt-24 overflow-hidden relative">
      <div className="absolute top-28 left-1/2 -translate-x-1/2 z-20 flex space-x-6 text-white/70 font-bold font-display tracking-wider text-sm md:text-base drop-shadow-md">
        <span className="cursor-pointer hover:text-white transition-colors">Following</span>
        <span className="text-white border-b-2 border-white pb-1 cursor-pointer">For You</span>
      </div>

      <div className="h-[calc(100vh-80px)] overflow-y-scroll snap-y snap-mandatory hide-scrollbar pb-20">
        {COURSES.map((course, idx) => (
          <div key={idx} className="h-full w-full max-w-md mx-auto snap-center relative bg-slate-900 md:rounded-[3rem] overflow-hidden my-4 border border-white/10 shadow-2xl group">
            <div className={`absolute inset-0 ${course.videoBg} opacity-80 animate-pulse-slow`}></div>
            <img src={course.thumbnail} alt="bg" className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-50 scale-105 group-hover:scale-110 transition-transform duration-[10s]" />
            
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer" onClick={() => navigate('details', course.id)}>
               <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/50 text-white/80">
                  <Play size={40} className="ml-2" />
               </div>
            </div>

            <div className="absolute right-4 bottom-32 flex flex-col items-center space-y-6 z-20">
              <div className="flex flex-col items-center">
                <button className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/20 hover:text-fuchsia-400 transition-colors border border-white/10"><Heart size={24} /></button>
                <span className="text-white/80 text-xs mt-1 font-bold">12.4k</span>
              </div>
              <div className="flex flex-col items-center">
                <button className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/20 hover:text-blue-400 transition-colors border border-white/10"><MessageSquare size={24} /></button>
                <span className="text-white/80 text-xs mt-1 font-bold">342</span>
              </div>
              <div className="flex flex-col items-center">
                <button className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors border border-white/10"><Share2 size={24} /></button>
                <span className="text-white/80 text-xs mt-1 font-bold">Share</span>
              </div>
            </div>

            <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black/90 via-black/50 to-transparent z-20 pointer-events-none">
              <div className="flex items-center space-x-2 mb-3">
                <span className="px-2 py-1 bg-fuchsia-500/80 backdrop-blur-md text-white text-xs font-bold rounded-md uppercase">{course.category}</span>
                <span className="flex items-center text-yellow-400 text-sm font-bold"><Star size={14} className="fill-current mr-1"/> {course.rating}</span>
              </div>
              <h2 className="text-2xl font-display font-extrabold text-white leading-tight mb-2">{course.title}</h2>
              <p className="text-gray-300 text-sm font-medium line-clamp-2 mb-4">Master the essentials in this quick 60-second trailer breakdown by {course.instructor}.</p>
              
              <button 
                onClick={() => navigate('details', course.id)}
                className="w-full py-3 bg-white text-gray-900 rounded-xl font-bold hover:bg-gray-200 transition-colors flex items-center justify-center pointer-events-auto"
              >
                View Full Course <ChevronRight size={18} className="ml-1" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};


// --- MAIN PAGES ---

const HomePage = ({ navigate, triggerSuccess }) => {
  const [wordIndex, setWordIndex] = useState(0);
  const rotatingWords = ["Future", "Career", "Mindset", "Potential"];

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex(prev => (prev + 1) % rotatingWords.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-24 pb-20">
      <section className="relative pt-32 pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-slate-50 dark:bg-slate-900 -z-20"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] -z-10"></div>
        
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-indigo-500/30 dark:bg-indigo-600/20 rounded-full blur-[100px] animate-pulse-slow -z-10"></div>
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-fuchsia-500/30 dark:bg-fuchsia-600/20 rounded-full blur-[100px] animate-pulse-slow animation-delay-2000 -z-10"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-10">
              <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-white/60 dark:bg-slate-800/60 backdrop-blur-md border border-indigo-100 dark:border-indigo-500/20 text-indigo-700 dark:text-indigo-300 text-sm font-bold shadow-sm">
                <span className="flex h-2 w-2 rounded-full bg-indigo-600 dark:bg-indigo-400 animate-ping mr-2"></span>
                <Award size={16} />
                <span>#1 Platform for Future Tech Leaders</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-display font-extrabold text-gray-900 dark:text-white leading-[1.1] tracking-tight min-h-[160px] md:min-h-[180px]">
                Shape Your <br />
                <span key={wordIndex} className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-fuchsia-500 to-orange-500 animate-fade-in-up">
                  {rotatingWords[wordIndex]}
                </span><br />
                Today.
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-lg leading-relaxed font-light">
                Join millions of visionary learners. Master the tools of tomorrow through immersive, expert-led experiences.
              </p>
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
                <button 
                  onClick={() => navigate('courses')}
                  className="group relative px-8 py-4 rounded-full bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-bold overflow-hidden transition-transform hover:scale-105 shadow-xl shadow-gray-900/20 dark:shadow-white/10"
                >
                  <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-indigo-500 to-fuchsia-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <span className="relative z-10 flex items-center justify-center">
                    Explore Courses <ChevronRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
                  </span>
                </button>
                <button 
                  onClick={() => navigate('flow')}
                  className="px-8 py-4 rounded-full bg-gradient-to-r from-fuchsia-500/10 to-indigo-500/10 backdrop-blur-md text-fuchsia-600 dark:text-fuchsia-400 font-bold border border-fuchsia-500/30 hover:bg-fuchsia-500/20 transition-all shadow-sm flex items-center justify-center group"
                >
                  <Compass size={18} className="mr-2 group-hover:animate-spin" />
                  Lumina Flow
                </button>
              </div>
            </div>
            <div className="hidden lg:block relative">
              <div className="relative z-10">
                <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-fuchsia-500 rounded-[2.5rem] blur opacity-30 animate-pulse"></div>
                <div className="relative rounded-[2.5rem] overflow-hidden border border-white/20 dark:border-slate-700/50 transform transition-transform duration-700 hover:scale-[1.02]">
                  <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800" alt="Students learning" className="w-full h-auto object-cover" />
                </div>
              </div>
              <div className="absolute -left-12 top-1/4 bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl border border-white/40 dark:border-slate-600/40 rounded-2xl p-4 flex items-center space-x-4 shadow-xl z-20 animate-float">
                <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-3 rounded-xl text-white"><MonitorPlay size={24} /></div>
                <div>
                  <p className="font-bold text-gray-900 dark:text-white font-display">2,500+</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Video Courses</p>
                </div>
              </div>
              <div className="absolute -right-8 bottom-1/4 bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl border border-white/40 dark:border-slate-600/40 rounded-2xl p-4 flex items-center space-x-4 shadow-xl z-20 animate-float animation-delay-2000">
                <div className="bg-gradient-to-br from-emerald-400 to-emerald-600 p-3 rounded-xl text-white"><CheckCircle size={24} /></div>
                <div>
                  <p className="font-bold text-gray-900 dark:text-white font-display">Expert</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Instructors</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="absolute inset-0 bg-indigo-600/5 dark:bg-indigo-400/5 rounded-[3rem] -z-10 transform -skew-y-2"></div>
        <div className="py-16">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display font-bold text-gray-900 dark:text-white mb-4">Trending Masterclasses</h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg">Curated programs designed to elevate your expertise.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {COURSES.slice(0, 3).map(course => (
              <CourseCard key={course.id} course={course} onClick={(id) => navigate('details', id)} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

const CourseListingPage = ({ navigate }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, [selectedCategory, searchTerm]);

  const filteredCourses = COURSES.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All" || course.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8 animate-fade-in-up">
        <h1 className="text-3xl font-display font-bold text-gray-900 dark:text-white mb-4">All Courses</h1>
        <div className="relative max-w-xl">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input 
            type="text" 
            placeholder="Search for courses, skills, or instructors..."
            className="w-full pl-12 pr-4 py-4 rounded-2xl border border-gray-200 dark:border-slate-700 bg-white/70 dark:bg-slate-800/70 backdrop-blur-md text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all shadow-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        <aside className="w-full md:w-64 shrink-0 animate-fade-in-up animation-delay-100">
          <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-md p-6 rounded-[2rem] border border-gray-100 dark:border-slate-700 sticky top-24 shadow-sm">
            <h3 className="font-bold text-lg mb-4 text-gray-900 dark:text-white font-display">Categories</h3>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={() => setSelectedCategory("All")}
                  className={`w-full text-left px-4 py-2.5 rounded-xl transition-colors ${selectedCategory === "All" ? "bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400 font-bold" : "text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-slate-700/50 font-medium"}`}
                >
                  All Categories
                </button>
              </li>
              {CATEGORIES.map(cat => (
                <li key={cat}>
                  <button 
                    onClick={() => setSelectedCategory(cat)}
                    className={`w-full text-left px-4 py-2.5 rounded-xl transition-colors ${selectedCategory === cat ? "bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400 font-bold" : "text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-slate-700/50 font-medium"}`}
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        <main className="flex-1">
          <div className="flex justify-between items-center mb-6">
            <p className="text-gray-600 dark:text-gray-400 font-medium">Showing <span className="font-bold text-gray-900 dark:text-white">{filteredCourses.length}</span> results</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {isLoading ? Array(6).fill(0).map((_, i) => <SkeletonCard key={i} />) : 
              filteredCourses.map(course => <CourseCard key={course.id} course={course} onClick={(id) => navigate('details', id)} />)
            }
          </div>
        </main>
      </div>
    </div>
  );
};

const CourseDetailsPage = ({ courseId, navigate, triggerCheckout }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const course = COURSES.find(c => c.id === courseId) || COURSES[0];
  const instructor = INSTRUCTORS.find(i => i.name === course.instructor) || INSTRUCTORS[0];

  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div>
      <div className="bg-slate-950 text-white py-12 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900/40 via-slate-950 to-slate-950 -z-10"></div>
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-fuchsia-600/10 rounded-full blur-[150px] -translate-y-1/2 translate-x-1/3"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row gap-16 items-center relative z-10">
          <div className="flex-1 space-y-6">
            <div className="flex items-center space-x-2 text-sm text-fuchsia-400 font-bold uppercase tracking-wider">
              <span>{course.category}</span>
              <span><ChevronRight size={14} /></span>
              <span>{course.level}</span>
              {course.bestseller && (
                <>
                  <span><ChevronRight size={14} /></span>
                  <span className="bg-yellow-400 text-yellow-900 px-2 py-0.5 rounded text-xs">Bestseller</span>
                </>
              )}
            </div>
            <h1 className="text-4xl md:text-6xl font-display font-extrabold leading-tight">{course.title}</h1>
            <p className="text-xl text-gray-400 max-w-2xl font-light">
              Master the concepts, tools, and methodologies required to succeed. Build real-world projects and elevate your career.
            </p>
            <div className="flex flex-wrap items-center gap-6 text-sm text-gray-300">
              <div className="flex items-center text-yellow-400 bg-yellow-400/10 border border-yellow-400/20 px-4 py-2 rounded-full">
                <span className="font-bold text-lg mr-1">{course.rating}</span>
                <Star size={16} className="fill-current" />
                <span className="text-gray-400 ml-2 font-medium">({course.reviews.toLocaleString()} reviews)</span>
              </div>
              <div className="flex items-center font-medium"><Users size={18} className="mr-2 text-fuchsia-500" /> 45,210 students</div>
            </div>
          </div>

          <div className="w-full md:w-[440px] shrink-0 relative group md:-mb-64 z-30 perspective-1000">
            <div className="absolute -inset-4 bg-gradient-to-r from-fuchsia-600 to-indigo-600 rounded-[3rem] blur-2xl opacity-40 group-hover:opacity-70 transition-opacity duration-700 animate-pulse-slow"></div>
            
            <div className="bg-slate-900 rounded-[2.5rem] overflow-hidden shadow-2xl border border-white/10 text-white relative z-20 transform transition-transform duration-500 group-hover:scale-[1.02]">
              {/* Interactive Player UI */}
              <div className="relative aspect-video bg-black cursor-pointer overflow-hidden group/player">
                <img src={course.thumbnail} alt="preview" className="w-full h-full object-cover opacity-60 group-hover/player:opacity-30 transition-all duration-700" />
                <div className="absolute inset-0 flex items-center justify-center opacity-100 group-hover/player:opacity-0 transition-opacity duration-300">
                  <div className="w-20 h-20 bg-fuchsia-600/90 backdrop-blur-md rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(192,38,211,0.5)] border border-white/20">
                    <Play size={36} className="text-white ml-2 fill-white" />
                  </div>
                </div>
                
                {/* Mock Player Controls (Visible on Hover) */}
                <div className="absolute inset-0 flex flex-col justify-between opacity-0 group-hover/player:opacity-100 transition-opacity duration-300 bg-gradient-to-t from-black/90 via-transparent to-black/40">
                   <div className="p-4 text-xs font-bold tracking-wider text-white/80">Course Preview</div>
                   <div className="p-4 flex flex-col gap-2">
                     <div className="flex-1 h-1.5 bg-white/30 rounded-full overflow-hidden relative cursor-pointer hover:h-2 transition-all">
                        <div className="w-1/3 h-full bg-fuchsia-500 rounded-full"></div>
                        <div className="absolute left-1/3 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-md"></div>
                     </div>
                     <div className="flex items-center justify-between text-white mt-1">
                        <div className="flex items-center gap-4">
                           <Play size={20} className="fill-white hover:text-fuchsia-400 transition-colors" />
                           <Volume2 size={20} className="hover:text-fuchsia-400 transition-colors" />
                           <span className="text-xs font-bold">1:24 / 4:50</span>
                        </div>
                        <div className="flex items-center gap-4">
                           <Settings2 size={18} className="hover:text-fuchsia-400 transition-colors" />
                           <Maximize size={18} className="hover:text-fuchsia-400 transition-colors" />
                        </div>
                     </div>
                   </div>
                </div>
              </div>
              
              <div className="p-8">
                <div className="flex items-baseline mb-6">
                  <span className="text-5xl font-display font-extrabold">${course.price}</span>
                  <span className="text-lg text-gray-500 line-through ml-3">${course.originalPrice}</span>
                  <span className="ml-auto text-emerald-400 font-bold text-sm bg-emerald-400/10 border border-emerald-400/20 px-3 py-1.5 rounded-full">
                    {Math.round((1 - course.price/course.originalPrice) * 100)}% off
                  </span>
                </div>
                
                <button 
                  onClick={() => triggerCheckout(course)}
                  className="w-full py-4 bg-gradient-to-r from-fuchsia-600 to-indigo-600 hover:scale-[1.02] text-white rounded-xl font-bold text-lg mb-4 transition-transform shadow-[0_10px_20px_rgba(192,38,211,0.2)]"
                >
                  Enroll Now
                </button>
                
                <p className="text-center text-xs text-gray-400 mb-6 font-medium">30-Day Money-Back Guarantee</p>
                
                <div className="space-y-4 pt-6 border-t border-white/10">
                  <h4 className="font-bold text-sm uppercase tracking-wider text-gray-400">Course Includes:</h4>
                  <ul className="space-y-3 text-sm text-gray-300 font-medium">
                    <li className="flex items-center"><MonitorPlay size={18} className="mr-3 text-fuchsia-400 shrink-0" /> {course.duration} cinematic video</li>
                    <li className="flex items-center"><BookOpen size={18} className="mr-3 text-fuchsia-400 shrink-0" /> 15 interactive resources</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-32">
        <div className="md:w-[calc(100%-480px)]"> 
          <div className="flex border-b border-gray-200 dark:border-slate-700 mb-8 overflow-x-auto hide-scrollbar">
            {['overview', 'curriculum', 'instructor', 'reviews'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-4 px-6 font-bold whitespace-nowrap border-b-2 transition-colors ${activeTab === tab ? 'border-fuchsia-600 text-fuchsia-600' : 'border-transparent text-gray-500 hover:text-gray-800 dark:hover:text-gray-300'}`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          <div className="min-h-[400px]">
            {activeTab === 'overview' && (
              <div className="space-y-10 animate-fade-in-up">
                <div>
                  <h2 className="text-2xl font-display font-bold text-gray-900 dark:text-white mb-6">What you'll learn</h2>
                  <div className="grid sm:grid-cols-2 gap-4 bg-white/70 dark:bg-slate-800/70 backdrop-blur-md p-8 rounded-[2rem] border border-gray-100 dark:border-slate-700 shadow-sm">
                    {["Build production-ready applications from scratch", "Master modern frontend frameworks", "Implement secure authentication", "Create a professional portfolio"].map((item, i) => (
                      <div key={i} className="flex items-start">
                        <CheckCircle size={20} className="text-emerald-500 mr-3 shrink-0 mt-0.5" />
                        <span className="text-gray-700 dark:text-gray-300 text-sm font-medium">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
            
            {activeTab === 'curriculum' && (
              <div className="space-y-4 animate-fade-in-up">
                {course.chapters?.map((chapter, idx) => (
                  <div key={idx} className="border border-gray-200 dark:border-slate-700 rounded-2xl overflow-hidden shadow-sm">
                    <div className="bg-gray-50 dark:bg-slate-800 p-5 font-bold flex justify-between items-center text-gray-900 dark:text-white cursor-pointer hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors">
                      <span className="flex items-center"><ArrowUpCircle size={18} className="mr-3 text-fuchsia-500" /> {chapter}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'instructor' && (
              <div className="animate-fade-in-up space-y-6">
                <h2 className="text-2xl font-display font-bold text-gray-900 dark:text-white mb-6">About the Instructor</h2>
                <div className="flex flex-col sm:flex-row gap-8 bg-white/70 dark:bg-slate-800/70 backdrop-blur-md p-8 rounded-[2rem] border border-gray-100 dark:border-slate-700 shadow-sm">
                  <div className="shrink-0">
                    <img src={instructor.image} alt={instructor.name} className="w-32 h-32 rounded-full object-cover border-4 border-white dark:border-slate-700 shadow-lg" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-display font-bold text-gray-900 dark:text-white">{instructor.name}</h3>
                    <p className="text-fuchsia-600 dark:text-fuchsia-400 font-medium mb-4">{instructor.role}</p>
                    <div className="flex gap-6 mb-4 text-sm font-medium text-gray-600 dark:text-gray-400">
                      <div className="flex items-center"><Star size={16} className="mr-1 text-yellow-400 fill-current" /> 4.8 Instructor Rating</div>
                      <div className="flex items-center"><Users size={16} className="mr-1" /> {instructor.students} Students</div>
                      <div className="flex items-center"><PlayCircle size={16} className="mr-1" /> {instructor.courses} Courses</div>
                    </div>
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{instructor.bio}</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="animate-fade-in-up">
                 <h2 className="text-2xl font-display font-bold text-gray-900 dark:text-white mb-6 flex items-center">
                    <Star className="text-yellow-400 fill-current mr-2" size={24} /> {course.rating} course rating • {course.reviews.toLocaleString()} ratings
                 </h2>
                 <div className="grid md:grid-cols-2 gap-6">
                    {MOCK_REVIEWS.map(review => (
                      <div key={review.id} className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-md p-6 rounded-3xl border border-gray-100 dark:border-slate-700 shadow-sm">
                         <div className="flex items-center gap-4 mb-4">
                            <div className="w-12 h-12 rounded-full bg-gray-900 dark:bg-slate-700 text-white flex items-center justify-center font-bold font-display">{review.avatar}</div>
                            <div>
                               <h4 className="font-bold text-gray-900 dark:text-white">{review.user}</h4>
                               <div className="flex items-center gap-2">
                                  <StarRating rating={review.rating} />
                                  <span className="text-xs text-gray-500 font-medium">{review.date}</span>
                               </div>
                            </div>
                         </div>
                         <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed">{review.text}</p>
                      </div>
                    ))}
                 </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const DashboardPage = ({ navigate }) => {
  const enrolledCourses = COURSES.filter(c => c.progress !== undefined);

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-slate-900">
      <aside className="hidden md:flex flex-col w-64 bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl border-r border-gray-200/50 dark:border-slate-700/50 pt-8 pb-4 z-10 sticky top-20 h-[calc(100vh-80px)]">
        <div className="px-6 mb-8 text-center">
          <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-indigo-500 to-fuchsia-500 flex items-center justify-center mb-4 shadow-lg p-1">
             <div className="w-full h-full bg-white dark:bg-slate-900 rounded-full flex items-center justify-center">
                <span className="text-2xl font-display font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-indigo-500 to-fuchsia-500">JD</span>
             </div>
          </div>
          <h2 className="font-bold font-display text-xl text-gray-900 dark:text-white">John Doe</h2>
          <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400 mt-1">Level 12 Scholar</p>
        </div>
        
        <nav className="flex-1 space-y-2 px-4">
          <a href="#" className="flex items-center px-4 py-3.5 bg-indigo-50 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 rounded-xl font-bold transition-all shadow-sm"><BookOpen size={20} className="mr-3" /> My Learning</a>
          <a href="#" className="flex items-center px-4 py-3.5 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-slate-700/50 hover:text-gray-900 dark:hover:text-white rounded-xl font-bold transition-all"><Settings size={20} className="mr-3" /> Settings</a>
        </nav>
      </aside>

      <main className="flex-1 p-6 md:p-12 animate-fade-in-up">
        <div className="max-w-5xl mx-auto">
          <div className="bg-gray-900 dark:bg-slate-800 rounded-[2.5rem] p-8 md:p-10 mb-12 relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-64 h-64 bg-fuchsia-500/20 rounded-full blur-[80px]"></div>
            <div className="absolute bottom-0 left-20 w-48 h-48 bg-indigo-500/30 rounded-full blur-[60px]"></div>
            
            <div className="relative z-10 flex flex-col md:flex-row justify-between items-center md:items-start gap-8 text-white">
              <div>
                <h1 className="text-3xl md:text-4xl font-display font-extrabold mb-2 flex items-center">Welcome back, John! <Sparkles size={28} className="ml-3 text-yellow-400" /></h1>
                <p className="text-gray-300 font-medium">You're on a 14-day learning streak. Keep it up!</p>
              </div>
              <div className="flex gap-4">
                <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 flex flex-col items-center justify-center min-w-[100px]">
                  <Flame size={28} className="text-orange-500 mb-1 animate-pulse" />
                  <span className="font-extrabold font-display text-xl">14</span>
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Streak</span>
                </div>
              </div>
            </div>
            <div className="relative z-10 mt-8 pt-8 border-t border-white/10">
              <div className="flex justify-between text-sm font-bold mb-2"><span className="text-gray-300">Level 12</span><span className="text-indigo-300">Level 13 (600 XP to go)</span></div>
              <div className="w-full bg-black/40 rounded-full h-3">
                <div className="bg-gradient-to-r from-indigo-500 to-fuchsia-500 h-3 rounded-full w-[80%] relative shadow-[0_0_15px_rgba(168,85,247,0.5)]"></div>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {enrolledCourses.map(course => <CourseCard key={course.id} course={course} onClick={(id) => navigate('details', id)} showProgress={true} />)}
          </div>
        </div>
      </main>
    </div>
  );
};

const AuthPage = ({ type, navigate, triggerSuccess }) => {
  const isLogin = type === 'login';
  const handleSubmit = (e) => { e.preventDefault(); triggerSuccess(() => navigate('dashboard')); };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12 px-4 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-50/50 via-slate-50 to-slate-50 dark:from-indigo-900/20 dark:via-slate-900 dark:to-slate-900 -z-10"></div>
      <div className="max-w-md w-full bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl p-8 md:p-10 rounded-[2.5rem] shadow-2xl border border-white dark:border-slate-700 animate-fade-in-up">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-600 to-fuchsia-600 text-white mb-6 shadow-lg shadow-indigo-500/30"><BookOpen size={28} /></div>
          <h2 className="text-3xl font-display font-extrabold text-gray-900 dark:text-white">{isLogin ? 'Welcome back' : 'Create account'}</h2>
          <p className="mt-3 text-gray-600 dark:text-gray-400 font-medium">
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <button onClick={() => navigate(isLogin ? 'signup' : 'login')} className="font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 transition-colors">{isLogin ? 'Sign up' : 'Log in'}</button>
          </p>
        </div>
        <form className="space-y-5" onSubmit={handleSubmit}>
          {!isLogin && <div><label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1.5">Full Name</label><input type="text" required className="w-full px-4 py-3.5 rounded-xl border border-gray-200 dark:border-slate-600 bg-gray-50 dark:bg-slate-900/50 outline-none" /></div>}
          <div><label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1.5">Email</label><input type="email" required className="w-full px-4 py-3.5 rounded-xl border border-gray-200 dark:border-slate-600 bg-gray-50 dark:bg-slate-900/50 outline-none" /></div>
          <div><label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1.5">Password</label><input type="password" required className="w-full px-4 py-3.5 rounded-xl border border-gray-200 dark:border-slate-600 bg-gray-50 dark:bg-slate-900/50 outline-none" /></div>
          <button type="submit" className="w-full flex justify-center py-4 px-4 rounded-xl shadow-lg text-white bg-gray-900 dark:bg-indigo-600 hover:scale-[1.02] font-bold transition-transform mt-6">{isLogin ? 'Sign In' : 'Sign Up'}</button>
        </form>
      </div>
    </div>
  );
};

// --- REALISTIC CHECKOUT DRAWER ---
const CheckoutDrawer = ({ course, onClose, onComplete }) => {
  if (!course) return null;

  return (
    <>
      {/* Backdrop overlay */}
      <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-[110] animate-fade-in" onClick={onClose}></div>
      
      {/* Drawer */}
      <div className="fixed top-0 right-0 h-full w-full md:w-[480px] bg-white dark:bg-slate-900 shadow-2xl z-[120] animate-[slideInRight_0.4s_ease-out_forwards] flex flex-col border-l border-gray-200 dark:border-slate-800">
        
        {/* Header */}
        <div className="p-6 border-b border-gray-200 dark:border-slate-800 flex justify-between items-center bg-gray-50 dark:bg-slate-900/50">
          <h2 className="text-xl font-display font-bold text-gray-900 dark:text-white flex items-center">
            <ShoppingCart size={20} className="mr-2" /> Secure Checkout
          </h2>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-slate-800 text-gray-500 transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8 hide-scrollbar">
          
          {/* Order Summary */}
          <div>
            <h3 className="font-bold text-gray-900 dark:text-white mb-4">Order Summary</h3>
            <div className="flex gap-4 mb-4">
              <img src={course.thumbnail} alt={course.title} className="w-24 h-16 object-cover rounded-lg border border-gray-200 dark:border-slate-700" />
              <div>
                <p className="font-bold text-sm text-gray-900 dark:text-white line-clamp-2 leading-tight">{course.title}</p>
                <p className="text-xs text-gray-500 mt-1">by {course.instructor}</p>
              </div>
            </div>
            
            <div className="space-y-3 pt-4 border-t border-gray-200 dark:border-slate-800 text-sm">
              <div className="flex justify-between text-gray-600 dark:text-gray-400">
                <span>Original Price</span>
                <span className="line-through">${course.originalPrice}</span>
              </div>
              <div className="flex justify-between text-emerald-600 dark:text-emerald-400 font-medium">
                <span>Discount</span>
                <span>-${(course.originalPrice - course.price).toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600 dark:text-gray-400">
                <span>Tax</span>
                <span>Calculated at checkout</span>
              </div>
              <div className="flex justify-between text-lg font-bold text-gray-900 dark:text-white pt-3 border-t border-gray-200 dark:border-slate-800">
                <span>Total</span>
                <span>${course.price}</span>
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div>
            <h3 className="font-bold text-gray-900 dark:text-white mb-4">Payment Method</h3>
            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); onComplete(); }}>
              <div className="relative">
                <CreditCard size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input type="text" placeholder="Card number" className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-fuchsia-500" required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <input type="text" placeholder="MM / YY" className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-fuchsia-500" required />
                <input type="text" placeholder="CVC" className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-fuchsia-500" required />
              </div>
              <input type="text" placeholder="Name on card" className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-fuchsia-500" required />
              
              <div className="bg-gray-50 dark:bg-slate-800 p-4 rounded-xl flex items-start gap-3 mt-6 border border-gray-200 dark:border-slate-700">
                 <ShieldCheck size={20} className="text-emerald-500 shrink-0 mt-0.5" />
                 <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                   Payments are secure and encrypted. By completing your purchase you agree to our Terms of Service.
                 </p>
              </div>

              {/* Bottom Sticky Action Area */}
              <div className="pt-6">
                <button type="submit" className="w-full py-4 bg-gray-900 dark:bg-indigo-600 hover:scale-[1.02] text-white rounded-xl font-bold text-lg transition-transform shadow-lg flex items-center justify-center">
                  Pay ${course.price}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};


// --- FOOTER PAGES ---
const HelpSupportPage = () => { /* Add animate-fade-in-up to container */ return <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 animate-fade-in-up">... Coming Soon UI ...</div>; };
const InstructorsPage = () => { /* Add animate-fade-in-up to container */ return <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 animate-fade-in-up">... Coming Soon UI ...</div>; };
const PricingPage = ({ navigate }) => { /* Add animate-fade-in-up to container */ return <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 animate-fade-in-up">... Coming Soon UI ...</div>; };
const BlogPage = () => { /* Add animate-fade-in-up to container */ return <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 animate-fade-in-up">... Coming Soon UI ...</div>; };
const AffiliatePage = ({ navigate }) => { /* Add animate-fade-in-up to container */ return <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 animate-fade-in-up">... Coming Soon UI ...</div>; };
const GenericPage = ({ type }) => { /* Add animate-fade-in-up to container */ return <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 animate-fade-in-up">... Legal Info ...</div>; };


// --- LAYOUT COMPONENTS ---

const Navbar = ({ view, navigate, theme, toggleTheme }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const isLoggedIn = view === 'dashboard';

  return (
    <div className="fixed top-4 left-0 w-full z-50 px-4 sm:px-6 lg:px-8 pointer-events-none">
      <nav className={`max-w-7xl mx-auto pointer-events-auto backdrop-blur-xl border rounded-full shadow-[0_8px_30px_rgba(0,0,0,0.1)] transition-all duration-300 ${view === 'flow' ? 'bg-black/40 border-white/10 text-white' : 'bg-white/80 dark:bg-slate-900/80 border-gray-200/50 dark:border-slate-700/50'}`}>
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center cursor-pointer group" onClick={() => navigate('home')}>
              <div className="w-8 h-8 bg-gradient-to-br from-indigo-600 to-fuchsia-600 text-white rounded-xl flex items-center justify-center mr-3 group-hover:rotate-12 transition-transform shadow-lg shadow-indigo-600/20"><BookOpen size={18} /></div>
              <span className={`font-extrabold font-display text-xl tracking-tight ${view === 'flow' ? 'text-white' : 'text-gray-900 dark:text-white'}`}>Lumina<span className="text-fuchsia-500">.</span></span>
            </div>

            <div className="hidden md:flex items-center space-x-6">
              {view !== 'flow' && (
                 <button onClick={() => navigate('flow')} className="flex items-center text-sm font-bold text-fuchsia-500 hover:text-fuchsia-400 transition-colors animate-pulse"><Compass size={16} className="mr-1" /> Discover</button>
              )}
              <button onClick={() => navigate('courses')} className={`text-sm font-bold transition-colors ${view === 'flow' ? 'text-gray-300 hover:text-white' : 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white'}`}>Catalog</button>
              <button onClick={toggleTheme} className={`p-2 rounded-full transition-colors ${view === 'flow' ? 'text-gray-300 hover:bg-white/10' : 'text-gray-500 hover:bg-gray-100 dark:hover:bg-slate-800'}`}>{theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}</button>

              {isLoggedIn ? (
                <button onClick={() => navigate('dashboard')} className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-fuchsia-500 flex items-center justify-center text-white font-bold hover:ring-4 hover:ring-indigo-500/30 transition-all focus:outline-none">JD</button>
              ) : (
                <div className="flex items-center space-x-3">
                  <button onClick={() => navigate('login')} className={`px-4 py-2 text-sm font-bold transition-colors ${view === 'flow' ? 'text-gray-300 hover:text-white' : 'text-gray-700 dark:text-gray-200 hover:text-gray-900 dark:hover:text-white'}`}>Log in</button>
                  <button onClick={() => navigate('signup')} className={`px-5 py-2 text-sm rounded-full font-bold hover:scale-105 transition-transform shadow-md ${view === 'flow' ? 'bg-white text-black' : 'bg-gray-900 dark:bg-white text-white dark:text-gray-900'}`}>Sign up</button>
                </div>
              )}
            </div>
            <div className="md:hidden flex items-center pointer-events-auto"><button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="focus:outline-none"><Menu size={24} /></button></div>
          </div>
        </div>
      </nav>
    </div>
  );
};

const Footer = ({ navigate }) => (
  <footer className="bg-white dark:bg-slate-900 border-t border-gray-200 dark:border-slate-800 py-12 transition-colors duration-300">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
        <div className="col-span-2 lg:col-span-2">
          <div className="flex items-center mb-6">
            <div className="w-8 h-8 bg-gradient-to-br from-indigo-600 to-fuchsia-600 text-white rounded-xl flex items-center justify-center mr-2">
              <BookOpen size={20} />
            </div>
            <span className="font-extrabold font-display text-2xl tracking-tight text-gray-900 dark:text-white">Lumina<span className="text-fuchsia-500">.</span></span>
          </div>
          <p className="text-gray-500 dark:text-gray-400 max-w-sm mb-6 font-medium">
            Empowering the world to learn new skills, advance their careers, and explore their hobbies.
          </p>
        </div>
        
        <div>
          <h4 className="font-bold font-display text-gray-900 dark:text-white mb-4">Platform</h4>
          <ul className="space-y-3 text-gray-500 dark:text-gray-400 text-sm font-medium">
            <li><button onClick={() => navigate('courses')} className="hover:text-indigo-600 transition-colors">Browse Catalog</button></li>
            <li><button onClick={() => navigate('courses')} className="hover:text-indigo-600 transition-colors">Career Paths</button></li>
            <li><button onClick={() => navigate('pricing')} className="hover:text-indigo-600 transition-colors">Pricing</button></li>
            <li><button onClick={() => navigate('legal', 'business')} className="hover:text-indigo-600 transition-colors">Lumina for Business</button></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-bold font-display text-gray-900 dark:text-white mb-4">Resources</h4>
          <ul className="space-y-3 text-gray-500 dark:text-gray-400 text-sm font-medium">
            <li><button onClick={() => navigate('blog')} className="hover:text-indigo-600 transition-colors">Blog</button></li>
            <li><button onClick={() => navigate('help')} className="hover:text-indigo-600 transition-colors">Help & Support</button></li>
            <li><button onClick={() => navigate('affiliate')} className="hover:text-indigo-600 transition-colors">Affiliate</button></li>
            <li><button onClick={() => navigate('instructors')} className="hover:text-indigo-600 transition-colors">Instructors</button></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-bold font-display text-gray-900 dark:text-white mb-4">Legal</h4>
          <ul className="space-y-3 text-gray-500 dark:text-gray-400 text-sm font-medium">
            <li><button onClick={() => navigate('legal', 'terms')} className="hover:text-indigo-600 transition-colors">Terms of Service</button></li>
            <li><button onClick={() => navigate('legal', 'privacy')} className="hover:text-indigo-600 transition-colors">Privacy Policy</button></li>
            <li><button onClick={() => navigate('legal', 'cookies')} className="hover:text-indigo-600 transition-colors">Cookie Settings</button></li>
          </ul>
        </div>
      </div>
    </div>
  </footer>
);

const AIAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([{ text: "Hi! Need help finding a course?", sender: "bot" }]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef(null);

  useEffect(() => { isOpen && messagesEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, isOpen]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    setMessages(prev => [...prev, { text: input, sender: "user" }]);
    setInput("");
    setTimeout(() => { setMessages(prev => [...prev, { text: "I recommend 'React 19 Deep Dive'. Want to see it?", sender: "bot" }]); }, 1000);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[90]">
      {isOpen && (
        <div className="absolute bottom-20 right-0 w-80 sm:w-96 bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border border-gray-200 dark:border-slate-700 rounded-2xl shadow-2xl overflow-hidden animate-fade-in-up flex flex-col h-[400px]">
          <div className="bg-gradient-to-r from-indigo-600 to-fuchsia-600 p-4 flex justify-between items-center text-white">
            <div className="flex items-center space-x-2"><Bot size={20} /><span className="font-bold font-display">Lumina AI Guide</span></div>
            <button onClick={() => setIsOpen(false)} className="text-white/80 hover:text-white"><X size={18} /></button>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${msg.sender === 'user' ? 'bg-indigo-600 text-white rounded-br-none' : 'bg-gray-100 dark:bg-slate-800 text-gray-800 dark:text-gray-200 rounded-bl-none'}`}>{msg.text}</div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
          <form onSubmit={handleSend} className="p-3 bg-gray-50 dark:bg-slate-800/50 flex items-center gap-2">
            <input type="text" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask anything..." className="flex-1 bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-full px-4 py-2 text-sm outline-none" />
            <button type="submit" className="w-10 h-10 rounded-full bg-indigo-600 text-white flex items-center justify-center shrink-0"><Send size={16} className="ml-1" /></button>
          </form>
        </div>
      )}
      <button onClick={() => setIsOpen(!isOpen)} className="w-14 h-14 bg-gradient-to-r from-indigo-600 to-fuchsia-600 rounded-full flex items-center justify-center text-white shadow-lg hover:scale-110 transition-transform relative group">
        <div className="absolute inset-0 bg-white/20 rounded-full animate-ping opacity-0 group-hover:opacity-100"></div>
        {isOpen ? <X size={24} /> : <MessageCircle size={28} />}
      </button>
    </div>
  );
};


// --- MAIN APP WRAPPER ---

export default function App() {
  const [currentView, setCurrentView] = useState('home'); 
  const [selectedCourseId, setSelectedCourseId] = useState(null);
  const [theme, setTheme] = useState('dark'); 
  const [showSuccess, setShowSuccess] = useState(false);
  const [checkoutCourse, setCheckoutCourse] = useState(null);

  useEffect(() => {
    if (theme === 'dark') document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [theme]);

  const toggleTheme = () => setTheme(prev => prev === 'dark' ? 'light' : 'dark');

  const navigate = (view, data = null) => {
    if (view === 'details' && data) setSelectedCourseId(data);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setCurrentView(view);
  };

  const triggerCheckout = (course) => {
    setCheckoutCourse(course);
  };

  const completeCheckout = () => {
    setCheckoutCourse(null);
    setShowSuccess(true);
    setTimeout(() => { 
      setShowSuccess(false); 
      navigate('dashboard'); 
    }, 2000);
  };

  const triggerSuccessWithoutCheckout = (callback) => {
    setShowSuccess(true);
    setTimeout(() => { setShowSuccess(false); if (callback) callback(); }, 2000);
  };

  const renderView = () => {
    switch (currentView) {
      case 'home': return <HomePage navigate={navigate} triggerSuccess={triggerSuccessWithoutCheckout} />;
      case 'flow': return <FlowDiscoveryPage navigate={navigate} />;
      case 'courses': return <CourseListingPage navigate={navigate} />;
      case 'details': return <CourseDetailsPage courseId={selectedCourseId} navigate={navigate} triggerCheckout={triggerCheckout} />;
      case 'dashboard': return <DashboardPage navigate={navigate} />;
      case 'login':
      case 'signup': return <AuthPage type={currentView} navigate={navigate} triggerSuccess={triggerSuccessWithoutCheckout} />;
      default: return <HomePage navigate={navigate} triggerSuccess={triggerSuccessWithoutCheckout} />;
    }
  };

  // Turn off cursors inside specific views like the flow page
  const showCursors = !['login', 'signup', 'flow'].includes(currentView);

  return (
    <div className={`min-h-screen font-sans transition-colors duration-300 ${theme === 'dark' ? 'dark bg-slate-900' : 'bg-slate-50'}`}>
      <style dangerouslySetInnerHTML={{__html: `
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Outfit:wght@400;500;600;700;800;900&display=swap');
        body { font-family: 'Inter', sans-serif; }
        .font-display { font-family: 'Outfit', sans-serif; }
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-in-up { animation: fadeInUp 0.5s ease-out forwards; }
        
        @keyframes slideInRight { from { transform: translateX(100%); } to { transform: translateX(0); } }
        
        @keyframes gradient-x { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } }
        .animate-gradient-x { animation: gradient-x 3s ease infinite; }
        @keyframes pulse-slow { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: .7; transform: scale(1.05); } }
        .animate-pulse-slow { animation: pulse-slow 6s cubic-bezier(0.4, 0, 0.6, 1) infinite; }
        
        /* Cursors Animation */
        @keyframes cursor1 { 0% { top: 10%; left: -10%; } 50% { top: 40%; left: 30%; } 100% { top: -10%; left: 60%; } }
        .animate-cursor-1 { animation: cursor1 15s ease-in-out infinite alternate; }
        @keyframes cursor2 { 0% { top: 80%; right: -10%; } 50% { top: 60%; right: 40%; } 100% { top: 100%; right: 80%; } }
        .animate-cursor-2 { animation: cursor2 20s ease-in-out infinite alternate-reverse; }
        @keyframes cursor3 { 0% { top: 40%; left: 110%; } 50% { top: 80%; left: 50%; } 100% { top: 20%; left: -20%; } }
        .animate-cursor-3 { animation: cursor3 18s ease-in-out infinite; }

        @keyframes confetti { 0% { transform: translateY(100px) rotate(0deg); opacity: 1; } 100% { transform: translateY(-100px) rotate(360deg) scale(0); opacity: 0; } }
        .animate-confetti { animation: confetti 1.5s ease-out forwards; }
        @keyframes popIn { 0% { transform: scale(0); } 70% { transform: scale(1.1); } 100% { transform: scale(1); } }
      `}} />
      
      {checkoutCourse && <CheckoutDrawer course={checkoutCourse} onClose={() => setCheckoutCourse(null)} onComplete={completeCheckout} />}
      {showSuccess && <SuccessModal />}
      {showCursors && <LiveCursors />}
      
      <Navbar view={currentView} navigate={navigate} theme={theme} toggleTheme={toggleTheme} />
      
      <main className={`min-h-screen ${currentView === 'flow' ? '' : 'pt-24'}`}>
        {renderView()}
      </main>

      {!['login', 'signup', 'flow'].includes(currentView) && <AIAssistant />}
      {!['login', 'signup'].includes(currentView) && <Footer navigate={navigate} />}
    </div>
  );
}