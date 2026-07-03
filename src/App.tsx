import React, { useState, useEffect } from 'react'
import {
  Search,
  Bot,
  Sparkles,
  ShieldAlert,
  DollarSign,
  Activity,
  TrendingUp,
  UploadCloud,
  ArrowRight,
  Lock,
  User,
  Download,
  BookOpen,
  Percent,
  Star,
  Terminal,
  ArrowUpRight,
  Layers,
  Check,
  HelpCircle,
  ChevronRight,
  RefreshCw,
  FileCode,
  ShieldCheck,
  MessageSquare,
  Briefcase,
  Send,
  PlusCircle,
  LogIn
} from 'lucide-react'
import './App.css'

// Mock Data
interface Project {
  id: string
  title: string
  description: string
  developer: string
  developerId: string
  price: number
  aiSuggestedPrice: number
  rating: number
  reviewsCount: number
  downloads: number
  techStack: string[]
  category: string
  qualityScore: {
    overall: number
    cleanCode: number
    security: number
    completeness: number
    duplicatePercent: number
  }
  features: string[]
}

interface CustomJobRequest {
  id: string
  clientName: string
  title: string
  description: string
  budget: number
  techTags: string[]
  proposalsCount: number
  status: 'open' | 'assigned' | 'completed'
}

const INITIAL_PROJECTS: Project[] = [
  {
    id: 'proj-1',
    title: 'SaaS Boilerplate with Next.js, Stripe, & Prisma',
    description: 'A complete production-ready SaaS starter kit. Includes secure authentication, Stripe billing cycles, transactional emails, and an interactive admin dashboard layout.',
    developer: 'Loshan Mihisara',
    developerId: 'CIT-24-01-0249',
    price: 49,
    aiSuggestedPrice: 42,
    rating: 4.9,
    reviewsCount: 38,
    downloads: 142,
    techStack: ['Next.js', 'React', 'Prisma', 'PostgreSQL', 'Stripe', 'Tailwind'],
    category: 'Full Stack',
    qualityScore: { overall: 96, cleanCode: 98, security: 94, completeness: 96, duplicatePercent: 1.2 },
    features: ['Stripe Webhooks', 'NextAuth.js Integration', 'Shadcn UI Dashboard', 'Responsive Layout']
  },
  {
    id: 'proj-2',
    title: 'React Native Cross-Platform Chat System',
    description: 'Fully featured mobile messaging template with instant push notifications, real-time sync via WebSocket, chat rooms, offline message caching, and image sharing.',
    developer: 'Manura Anuhas',
    developerId: 'CIT-24-01-0075',
    price: 69,
    aiSuggestedPrice: 65,
    rating: 4.8,
    reviewsCount: 24,
    downloads: 87,
    techStack: ['React Native', 'TypeScript', 'Node.js', 'Socket.io', 'MongoDB'],
    category: 'Mobile App',
    qualityScore: { overall: 93, cleanCode: 92, security: 91, completeness: 96, duplicatePercent: 2.8 },
    features: ['Real-Time Sync', 'Media Attachments', 'JWT Authentication', 'Biometric Lock Support']
  },
  {
    id: 'proj-3',
    title: 'Automated AI Content Generator API',
    description: 'FastAPI server integrating Gemini & OpenAI to scrape sites, generate SEO articles, write summaries, and publish directly to WordPress or Webflow CMS.',
    developer: 'Ravishka Rathnayake',
    developerId: 'CIT-24-01-0251',
    price: 39,
    aiSuggestedPrice: 45,
    rating: 4.7,
    reviewsCount: 15,
    downloads: 64,
    techStack: ['Python', 'FastAPI', 'Gemini API', 'OpenAI API', 'Celery'],
    category: 'Artificial Intelligence',
    qualityScore: { overall: 95, cleanCode: 96, security: 95, completeness: 94, duplicatePercent: 1.5 },
    features: ['Asynchronous Tasks', 'Rate Limiting', 'Multiple LLM Support', 'SEO Metadata Extraction']
  },
  {
    id: 'proj-4',
    title: 'E-commerce API with Go & gRPC microservices',
    description: 'High-performance checkout API designed with microservice architecture. Includes product inventory tracking, discount system, and telemetry reporting.',
    developer: 'Lasinu Dilshan',
    developerId: 'CIT-24-01-0488',
    price: 79,
    aiSuggestedPrice: 85,
    rating: 4.9,
    reviewsCount: 19,
    downloads: 51,
    techStack: ['Go', 'gRPC', 'Docker', 'Redis', 'PostgreSQL'],
    category: 'Backend microservice',
    qualityScore: { overall: 98, cleanCode: 99, security: 98, completeness: 97, duplicatePercent: 0.8 },
    features: ['gRPC-Web Support', 'Distributed Caching', 'Prometheus Metrics', 'Dockerized Setup']
  }
];

const INITIAL_JOBS: CustomJobRequest[] = [
  {
    id: 'job-1',
    clientName: 'Manura Anuhas',
    title: 'Real-time GPS Tracking App for Logistics',
    description: 'Need a mobile solution that tracks fleet location on maps in real-time, stores path routes history, and alerts if drivers speed. Offline caching needed.',
    budget: 850,
    techTags: ['React Native', 'Node.js', 'Google Maps API', 'Redis'],
    proposalsCount: 3,
    status: 'open'
  },
  {
    id: 'job-2',
    clientName: 'Lasinu Dilshan',
    title: 'Automated Billing Portal for Subscription Business',
    description: 'Looking for a portal where users sign up, select packages, enter cards, and get billed monthly. Must integrate Stripe completely and handle fails.',
    budget: 450,
    techTags: ['Next.js', 'Stripe API', 'PostgreSQL', 'Tailwind'],
    proposalsCount: 1,
    status: 'open'
  }
];

function App() {
  // Role & auth status: 'guest' | 'buyer' | 'developer'
  const [userRole, setUserRole] = useState<'guest' | 'buyer' | 'developer'>('guest');
  const [activeTab, setActiveTab] = useState<string>('discover');
  const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS);
  const [jobRequests, setJobRequests] = useState<CustomJobRequest[]>(INITIAL_JOBS);
  
  // Auth modals
  const [showLoginModal, setShowLoginModal] = useState<boolean>(false);
  const [loginRoleInput, setLoginRoleInput] = useState<'buyer' | 'developer'>('buyer');

  // Search states
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isNlpParsing, setIsNlpParsing] = useState<boolean>(false);
  const [parsedTags, setParsedTags] = useState<{key: string, val: string}[]>([]);
  const [filteredProjects, setFilteredProjects] = useState<Project[]>(INITIAL_PROJECTS);
  
  // Purchased Library
  const [myLibrary, setMyLibrary] = useState<Project[]>([INITIAL_PROJECTS[0]]);

  // Direct contact / Chat Drawer states
  const [activeChatRecipient, setActiveChatRecipient] = useState<string | null>(null);
  const [activeChatDeveloperId, setActiveChatDeveloperId] = useState<string>('');
  const [chatThread, setChatThread] = useState<{ sender: 'user' | 'dev'; text: string; time: string }[]>([
    { sender: 'dev', text: 'Hi! Thanks for checking my project. I am available for customizations or custom builds. What kind of app are you planning?', time: '2:15 PM' }
  ]);
  const [directChatInput, setDirectChatInput] = useState<string>('');

  // Custom request inputs (for Buyers)
  const [customJobTitle, setCustomJobTitle] = useState<string>('');
  const [customJobDesc, setCustomJobDesc] = useState<string>('');
  const [customJobBudget, setCustomJobBudget] = useState<number>(300);
  const [customJobTech, setCustomJobTech] = useState<string>('');

  // Proposals submitted by developer (Developer Mode)
  const [submittedProposals, setSubmittedProposals] = useState<{[key: string]: boolean}>({});

  // Checkout states
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [showCheckout, setShowCheckout] = useState<boolean>(false);
  const [checkoutStep, setCheckoutStep] = useState<'info' | 'paying' | 'success'>('info');

  // Quality Lab states
  const [selectedQualityPreset, setSelectedQualityPreset] = useState<string>('saas');
  const [auditProgress, setAuditProgress] = useState<number>(0);
  const [auditLogs, setAuditLogs] = useState<string[]>([]);
  const [isAuditing, setIsAuditing] = useState<boolean>(false);
  const [auditResult, setAuditResult] = useState<any>(null);

  // Skill gap states
  const [studentRole, setStudentRole] = useState<string>('Full-stack Developer');
  const [currentSkillsInput, setCurrentSkillsInput] = useState<string>('HTML, CSS, JavaScript, React');
  const [skillGapResult, setSkillGapResult] = useState<any>(null);
  const [isAnalyzingGap, setIsAnalyzingGap] = useState<boolean>(false);

  // Publish form states
  const [pubTitle, setPubTitle] = useState<string>('');
  const [pubDesc, setPubDesc] = useState<string>('');
  const [pubCategory, setPubCategory] = useState<string>('Full Stack');
  const [pubTech, setPubTech] = useState<string>('');
  const [pubPrice, setPubPrice] = useState<number>(29);
  const [isPricingCalculating, setIsPricingCalculating] = useState<boolean>(false);
  const [pricingSuggestion, setPricingSuggestion] = useState<string>('');

  // AI Chat Assistant states
  const [chatOpen, setChatOpen] = useState<boolean>(false);
  const [chatMessages, setChatMessages] = useState<{ sender: 'user' | 'ai'; text: string }[]>([
    { sender: 'ai', text: 'Hey there! I am the DEVEARN AI Assistant. Ask me anything about these software projects, quality scores, or how to set them up.' }
  ]);
  const [chatInput, setChatInput] = useState<string>('');

  // Pre-load preset prompts
  const samplePrompts = [
    "Next.js app with Stripe billing",
    "React Native mobile app with Socket.io",
    "Python FastAPI backend with Gemini API Integration"
  ];

  // NLP Search Simulation
  useEffect(() => {
    if (!searchQuery.trim()) {
      setFilteredProjects(projects);
      setParsedTags([]);
      return;
    }

    setIsNlpParsing(true);
    const timer = setTimeout(() => {
      const query = searchQuery.toLowerCase();
      const tags: {key: string, val: string}[] = [];
      
      if (query.includes('next.js') || query.includes('nextjs')) tags.push({ key: 'Framework', val: 'Next.js' });
      if (query.includes('react native')) tags.push({ key: 'Mobile', val: 'React Native' });
      else if (query.includes('react')) tags.push({ key: 'Library', val: 'React' });
      if (query.includes('fastapi')) tags.push({ key: 'Framework', val: 'FastAPI' });
      if (query.includes('go') || query.includes('grpc')) tags.push({ key: 'Language', val: 'Go' });
      if (query.includes('stripe')) tags.push({ key: 'Integration', val: 'Stripe' });
      if (query.includes('gemini') || query.includes('openai') || query.includes('ai')) tags.push({ key: 'Model', val: 'Gemini / OpenAI API' });
      if (query.includes('postgresql') || query.includes('postgres')) tags.push({ key: 'Database', val: 'PostgreSQL' });
      if (query.includes('mongodb') || query.includes('mongo')) tags.push({ key: 'Database', val: 'MongoDB' });

      setParsedTags(tags);
      setIsNlpParsing(false);

      const filtered = projects.filter(p => {
        const textStr = (p.title + ' ' + p.description + ' ' + p.techStack.join(' ') + ' ' + p.category).toLowerCase();
        if (tags.length > 0) {
          return tags.every(tag => {
            return textStr.includes(tag.val.toLowerCase()) || 
                   p.techStack.some(t => t.toLowerCase().includes(tag.val.toLowerCase())) ||
                   p.category.toLowerCase().includes(tag.val.toLowerCase());
          });
        }
        return textStr.includes(query);
      });
      setFilteredProjects(filtered);
    }, 600);

    return () => clearTimeout(timer);
  }, [searchQuery, projects]);

  // Auth logins
  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setUserRole(loginRoleInput);
    setShowLoginModal(false);
    setActiveTab('discover');
  };

  const handleLogout = () => {
    setUserRole('guest');
    setActiveTab('discover');
  };

  // Nav security interceptor
  const handleTabClick = (tabId: string) => {
    if (userRole === 'guest' && tabId !== 'discover') {
      setLoginRoleInput(tabId === 'analytics' || tabId === 'publish' ? 'developer' : 'buyer');
      setShowLoginModal(true);
      return;
    }

    // Role-specific validations
    if (userRole === 'buyer' && (tabId === 'analytics' || tabId === 'publish')) {
      alert('This tab is reserved for Developers. Switch roles in the header to view.');
      return;
    }
    if (userRole === 'developer' && (tabId === 'my-library' || tabId === 'request-app')) {
      alert('This tab is reserved for Buyers/Clients. Switch roles in the header to view.');
      return;
    }

    setActiveTab(tabId);
  };

  // Run AI Quality Audit Simulation
  const triggerAudit = () => {
    setIsAuditing(true);
    setAuditProgress(0);
    setAuditLogs([]);
    setAuditResult(null);

    const logs = [
      'Initializing Sandbox Container for source analysis...',
      'Unpacking ZIP structure and identifying workspace root...',
      'Scanning for vulnerability vectors (SQL Injection, XSS, CSRF checks)...',
      'Checking for hardcoded environment credentials and API Secrets...',
      'Comparing codebase with global code repositories (Duplicate check)...',
      'Finalizing analysis and compiling Quality Intelligence scores...'
    ];

    let currentStep = 0;
    const interval = setInterval(() => {
      if (currentStep < logs.length) {
        setAuditLogs(prev => [...prev, `[INFO] ${logs[currentStep]}`]);
        setAuditProgress(Math.floor(((currentStep + 1) / logs.length) * 100));
        currentStep++;
      } else {
        clearInterval(interval);
        
        let scoreObj = { overall: 95, clean: 97, security: 92, completeness: 95, duplicates: 1.1 };
        let warnings: string[] = [];
        let details = '';

        if (selectedQualityPreset === 'saas') {
          scoreObj = { overall: 96, clean: 98, security: 94, completeness: 96, duplicates: 1.2 };
          warnings = ['Minor: 2 unused imports in React layout wrapper components.'];
          details = 'Highly modular clean folder architecture detected. Secure session tokens implemented correctly with httpOnly cookies.';
        } else if (selectedQualityPreset === 'mobile') {
          scoreObj = { overall: 89, clean: 91, security: 84, completeness: 92, duplicates: 3.5 };
          warnings = ['Alert: Hardcoded development JWT secret detected in env_fallback config (Line 23).'];
          details = 'Good separation of UI views and state management logic.';
        } else {
          scoreObj = { overall: 78, clean: 80, security: 72, completeness: 82, duplicates: 12.4 };
          warnings = [
            'Security Warning: Sensitive SQL queries built using simple string concatenation in db.js (SQL Injection exposure!).',
            'Code Quality: High duplicate match found. 12.4% code overlaps with an open-source public boilerplate repository.'
          ];
          details = 'Refactoring recommended. Crucial security patches needed before listing.';
        }

        setAuditResult({
          score: scoreObj,
          warnings,
          details,
          timestamp: new Date().toLocaleTimeString()
        });
        setIsAuditing(false);
      }
    }, 600);
  };

  // Skill Gap Analysis Simulation
  const handleAnalyzeSkills = () => {
    setIsAnalyzingGap(true);
    setTimeout(() => {
      const skillsArray = currentSkillsInput.split(',').map(s => s.trim().toLowerCase());
      let missing: string[] = [];
      let roadmaps: string[] = [];
      let recommendedProjects: Project[] = [];

      if (studentRole.includes('Full-stack')) {
        const standard = ['node', 'express', 'postgresql', 'mongodb', 'docker', 'typescript', 'stripe'];
        missing = standard.filter(s => !skillsArray.some(userS => userS.includes(s)));
        roadmaps = [
          'Master Containerization: Complete 3 mini projects deploying standard backends inside Docker.',
          'Secure Payments Integration: Implement Stripe webhooks safely ensuring idempotency.'
        ];
        recommendedProjects = projects.filter(p => p.category === 'Full Stack');
      } else {
        const standard = ['react native', 'typescript', 'socket.io', 'firebase'];
        missing = standard.filter(s => !skillsArray.some(userS => userS.includes(s)));
        roadmaps = [
          'Real-time Data Communication: Integrate persistent WebSocket connections.',
          'Offline Synchronization: Set up offline database schemas using SQLite.'
        ];
        recommendedProjects = projects.filter(p => p.category.includes('Mobile'));
      }

      setSkillGapResult({
        missing: missing.map(m => m.toUpperCase()),
        roadmaps,
        recommendedProjects
      });
      setIsAnalyzingGap(false);
    }, 1000);
  };

  // AI Price Suggestion Tool
  useEffect(() => {
    if (!pubTitle.trim() || !pubTech.trim()) {
      setPricingSuggestion('');
      return;
    }
    
    setIsPricingCalculating(true);
    const timer = setTimeout(() => {
      const technologies = pubTech.split(',').map(t => t.trim().toLowerCase());
      let estPrice = 25;
      if (technologies.some(t => t.includes('next') || t.includes('react native'))) estPrice += 20;
      if (technologies.some(t => t.includes('gemini') || t.includes('openai'))) estPrice += 15;
      if (technologies.some(t => t.includes('stripe'))) estPrice += 10;

      setPricingSuggestion(`AI Price Analysis: Based on ${technologies.length} tags, suggested listing price: $${estPrice}.`);
      setIsPricingCalculating(false);
    }, 800);

    return () => clearTimeout(timer);
  }, [pubTitle, pubTech]);

  // Publish New Project Listing
  const handlePublishProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pubTitle || !pubTech) return;

    const newProj: Project = {
      id: `proj-${Date.now()}`,
      title: pubTitle,
      description: pubDesc || 'No description provided.',
      developer: 'You (Developer Workspace)',
      developerId: 'CIT-24-01-0075',
      price: pubPrice,
      aiSuggestedPrice: pubPrice,
      rating: 5.0,
      reviewsCount: 0,
      downloads: 0,
      techStack: pubTech.split(',').map(t => t.trim()),
      category: pubCategory,
      qualityScore: { overall: 94, cleanCode: 95, security: 92, completeness: 95, duplicatePercent: 1.0 },
      features: ['Source Code Delivery', 'AI Certified']
    };

    setProjects(prev => [newProj, ...prev]);
    alert('Project published successfully!');
    setPubTitle('');
    setPubDesc('');
    setPubTech('');
    setActiveTab('discover');
  };

  // Submit Job Request (Buyer Mode)
  const handlePostJobRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customJobTitle || !customJobDesc) return;

    const newJob: CustomJobRequest = {
      id: `job-${Date.now()}`,
      clientName: 'You (Client Workspace)',
      title: customJobTitle,
      description: customJobDesc,
      budget: customJobBudget,
      techTags: customJobTech.split(',').map(t => t.trim()),
      proposalsCount: 0,
      status: 'open'
    };

    setJobRequests(prev => [newJob, ...prev]);
    alert('Custom software development request posted successfully! Developers will see this in their feed.');
    setCustomJobTitle('');
    setCustomJobDesc('');
    setCustomJobBudget(300);
    setCustomJobTech('');
    setActiveTab('discover');
  };

  // Apply bid proposal (Developer Mode)
  const handleApplyProposal = (jobId: string) => {
    setSubmittedProposals(prev => ({ ...prev, [jobId]: true }));
    setJobRequests(prev => prev.map(job => {
      if (job.id === jobId) {
        return { ...job, proposalsCount: job.proposalsCount + 1 };
      }
      return job;
    }));
    alert('Your bid proposal & Developer Profile links have been sent to the Client.');
  };

  // Direct developer chat
  const startDirectChat = (devName: string, devId: string) => {
    if (userRole === 'guest') {
      setLoginRoleInput('buyer');
      setShowLoginModal(true);
      return;
    }
    setActiveChatRecipient(devName);
    setActiveChatDeveloperId(devId);
    setChatThread([
      { sender: 'dev', text: `Hi! Thanks for checking my work. I am ${devName} (${devId}). I am ready to custom build features or modify this app architecture for you. What is your goal?`, time: '1:05 PM' }
    ]);
  };

  const handleSendDirectMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!directChatInput.trim()) return;

    const userMsg = directChatInput;
    setChatThread(prev => [...prev, { sender: 'user', text: userMsg, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }]);
    setDirectChatInput('');

    setTimeout(() => {
      setChatThread(prev => [...prev, {
        sender: 'dev',
        text: `Got it! I can implement that. Let's arrange a proposal bid for $${userRole === 'buyer' ? '180' : '220'} on the Custom App board, or purchase my ready-made template and I'll deploy it for free.`,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    }, 1000);
  };

  // AI Assistant message sender
  const handleSendChatMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userText = chatInput;
    setChatMessages(prev => [...prev, { sender: 'user', text: userText }]);
    setChatInput('');

    setTimeout(() => {
      let aiResponse = "I can definitely help with that. Could you clarify which tech stack you are targeting?";
      const lower = userText.toLowerCase();

      if (lower.includes('next.js') || lower.includes('nextjs') || lower.includes('stripe')) {
        aiResponse = "The 'SaaS Boilerplate with Next.js, Stripe, & Prisma' has a quality index of 96%. It features NextAuth setup and multi-tier Stripe billing.";
      } else if (lower.includes('mobile') || lower.includes('chat')) {
        aiResponse = "The 'React Native Cross-Platform Chat System' is developed by Manura Anuhas. It supports WebSocket syncing.";
      } else if (lower.includes('contact') || lower.includes('hiring') || lower.includes('proposal')) {
        aiResponse = "You can contact developers directly by clicking 'Direct Contact' on their project cards. In Client mode, you can also post custom project requests on the Custom Board.";
      } else if (lower.includes('role') || lower.includes('login')) {
        aiResponse = "You can switch roles between Client (Buyer) and Developer (Seller) using the dynamic role pill toggles in the top-right header.";
      }

      setChatMessages(prev => [...prev, { sender: 'ai', text: aiResponse }]);
    }, 650);
  };

  // Simulated purchase sequence
  const startPurchase = (proj: Project) => {
    if (userRole === 'guest') {
      setLoginRoleInput('buyer');
      setShowLoginModal(true);
      return;
    }
    setSelectedProject(proj);
    setCheckoutStep('info');
    setShowCheckout(true);
  };

  const handlePay = () => {
    setCheckoutStep('paying');
    setTimeout(() => {
      setCheckoutStep('success');
      if (selectedProject) {
        setMyLibrary(prev => [selectedProject, ...prev]);
        setProjects(prev => prev.map(p => {
          if (p.id === selectedProject.id) {
            return { ...p, downloads: p.downloads + 1 };
          }
          return p;
        }));
      }
    }, 2000);
  };

  return (
    <div className="app-container">
      {/* Top Glassmorphic Navigation Bar */}
      <header className="main-header glass-panel">
        <div className="logo-container">
          <div className="logo-icon-wrapper">
            <Sparkles className="logo-sparkle-icon" />
            <Layers className="logo-layer-icon" />
          </div>
          <div className="logo-text">
            <h2>DEVEARN</h2>
            <span>INTELLIGENT HUB</span>
          </div>
        </div>

        {/* Dynamic Nav Tabs based on Login Role */}
        <nav className="nav-tabs">
          <button 
            className={`tab-btn ${activeTab === 'discover' ? 'active' : ''}`}
            onClick={() => handleTabClick('discover')}
          >
            <Search className="btn-icon" /> Discover
          </button>

          {/* Developer Tabs */}
          {(userRole === 'developer' || userRole === 'guest') && (
            <>
              <button 
                className={`tab-btn ${activeTab === 'quality-lab' ? 'active' : ''}`}
                onClick={() => handleTabClick('quality-lab')}
              >
                <Terminal className="btn-icon" /> Quality Lab
              </button>
              <button 
                className={`tab-btn ${activeTab === 'analytics' ? 'active' : ''}`}
                onClick={() => handleTabClick('analytics')}
              >
                <Activity className="btn-icon" /> Earning Hub
              </button>
              <button 
                className={`tab-btn ${activeTab === 'job-board' ? 'active' : ''}`}
                onClick={() => handleTabClick('job-board')}
              >
                <Briefcase className="btn-icon" /> Custom Requests Feed
              </button>
              <button 
                className={`tab-btn publish-tab-btn ${activeTab === 'publish' ? 'active' : ''}`}
                onClick={() => handleTabClick('publish')}
              >
                <UploadCloud className="btn-icon" /> Publish Code
              </button>
            </>
          )}

          {/* Client (Buyer) Tabs */}
          {userRole === 'buyer' && (
            <>
              <button 
                className={`tab-btn ${activeTab === 'my-library' ? 'active' : ''}`}
                onClick={() => handleTabClick('my-library')}
              >
                <FileCode className="btn-icon" /> My Purchased Code
              </button>
              <button 
                className={`tab-btn ${activeTab === 'request-app' ? 'active' : ''}`}
                onClick={() => handleTabClick('request-app')}
              >
                <PlusCircle className="btn-icon" /> Request Custom App
              </button>
            </>
          )}

          <button 
            className={`tab-btn ${activeTab === 'skill-gap' ? 'active' : ''}`}
            onClick={() => handleTabClick('skill-gap')}
          >
            <BookOpen className="btn-icon" /> Skill-Gap Hub
          </button>
        </nav>

        {/* Header Right: Auth Actions */}
        <div className="header-actions">
          {userRole !== 'guest' ? (
            <div className="user-session-badge">
              <div className="user-avatar-ring">
                <User size={16} />
              </div>
              <div className="user-session-info">
                <span className="user-session-name">
                  {userRole === 'buyer' ? 'Manura Anuhas' : 'Loshan Mihisara'}
                </span>
                <span className={`user-role-tag ${userRole}`}>
                  {userRole === 'buyer' ? 'Client' : 'Developer'}
                </span>
              </div>
              <button className="logout-icon-btn" onClick={handleLogout} title="Sign Out">
                <LogIn size={14} style={{ transform: 'scaleX(-1)' }} />
              </button>
            </div>
          ) : (
            <button className="signin-btn" onClick={() => setShowLoginModal(true)}>
              <LogIn size={16} />
              <span>Sign In</span>
            </button>
          )}
        </div>
      </header>

      {/* Main Page Area */}
      <main className="content-area">
        {activeTab === 'discover' && (
          <section className="discover-tab fade-in">
            {/* Hero Area */}
            <div className="hero-section">
              <div className="badge-pill">AI-POWERED CODE & TALENT MARKETPLACE</div>
              <h1 className="hero-title">
                Acquire Verified Code or <span className="gradient-text">Hire Developers Direct</span>
              </h1>
              <p className="hero-subtitle">
                Search ready-made codebase packages with automatic quality logs, or contact creators directly to customize software architecture to your specifications.
              </p>

              {/* Natural Language Processing Search Box */}
              <div className="nlp-search-container glass-panel">
                <div className="search-input-wrapper">
                  <Search className="search-icon" />
                  <input
                    type="text"
                    className="nlp-search-input"
                    placeholder="Describe the application stack or module you need (e.g. Next.js app with Stripe)..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  {searchQuery && (
                    <button className="clear-btn" onClick={() => setSearchQuery('')}>×</button>
                  )}
                </div>

                {isNlpParsing && (
                  <div className="nlp-parsing-loader">
                    <RefreshCw className="spinner" />
                    <span>Analyzing tech stacks and features...</span>
                  </div>
                )}

                {parsedTags.length > 0 && (
                  <div className="nlp-parsed-output">
                    <span className="parsed-label">Extracted specifications:</span>
                    <div className="parsed-tags">
                      {parsedTags.map((tag, idx) => (
                        <span key={idx} className="parsed-tag">
                          <strong>{tag.key}:</strong> {tag.val}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="preset-prompts-wrapper">
                  <span>Try:</span>
                  <div className="preset-prompts">
                    {samplePrompts.map((prompt, idx) => (
                      <button
                        key={idx}
                        className="preset-prompt-tag"
                        onClick={() => setSearchQuery(prompt)}
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Project Listing Grid */}
            <div className="listings-section">
              <div className="section-header">
                <h3>Available Premium Project Templates ({filteredProjects.length})</h3>
              </div>

              {filteredProjects.length === 0 ? (
                <div className="empty-results glass-panel">
                  <ShieldAlert className="empty-icon text-warning" />
                  <h4>No matching codebases found</h4>
                  <button className="reset-search-btn" onClick={() => setSearchQuery('')}>Reset</button>
                </div>
              ) : (
                <div className="projects-grid">
                  {filteredProjects.map((project) => (
                    <div key={project.id} className="project-card glass-panel">
                      <div className="card-top">
                        <span className="category-badge">{project.category}</span>
                        <div className="rating-wrapper">
                          <Star className="star-icon" />
                          <span>{project.rating} ({project.reviewsCount} reviews)</span>
                        </div>
                      </div>

                      <h4 className="project-title">{project.title}</h4>
                      <p className="project-desc">{project.description}</p>

                      <div className="tech-badge-container">
                        {project.techStack.map((tech, i) => (
                          <span key={i} className="tech-badge">{tech}</span>
                        ))}
                      </div>

                      {/* AI Quality Audit Score Box */}
                      <div className="quality-trust-box">
                        <div className="trust-header">
                          <span className="trust-label">
                            <Bot className="trust-bot" /> Quality Score
                          </span>
                          <span className="trust-score">{project.qualityScore.overall}%</span>
                        </div>
                        <div className="score-bars-compact">
                          <div className="score-item-compact">
                            <span>Clean Architecture: {project.qualityScore.cleanCode}%</span>
                            <div className="mini-progress"><div className="mini-bar" style={{ width: `${project.qualityScore.cleanCode}%` }}></div></div>
                          </div>
                          <div className="score-item-compact">
                            <span>Security: {project.qualityScore.security}%</span>
                            <div className="mini-progress"><div className="mini-bar security" style={{ width: `${project.qualityScore.security}%` }}></div></div>
                          </div>
                        </div>
                      </div>

                      {/* Developer Reference & Hire Button */}
                      <div className="card-developer-hiring">
                        <div className="card-developer">
                          <User className="dev-avatar" />
                          <div>
                            <span className="dev-name">{project.developer}</span>
                            <span className="dev-id">{project.developerId}</span>
                          </div>
                        </div>
                        
                        <button 
                          className="contact-dev-btn"
                          onClick={() => startDirectChat(project.developer, project.developerId)}
                        >
                          <MessageSquare size={14} /> Hire / Contact
                        </button>
                      </div>

                      <div className="card-action-bar">
                        <div className="price-info">
                          <span className="current-price">${project.price}</span>
                        </div>

                        <button className="buy-btn" onClick={() => startPurchase(project)}>
                          Buy Code <ArrowUpRight className="buy-arrow" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

        {/* Client: Purchased Library */}
        {activeTab === 'my-library' && (
          <section className="library-tab fade-in">
            <div className="section-header mb-3">
              <div>
                <h2>Your Purchased Code Templates</h2>
                <p className="text-secondary text-sm">Download source bundles, review security audits, or contact the creator for setup support.</p>
              </div>
            </div>

            <div className="projects-grid">
              {myLibrary.map((project) => (
                <div key={project.id} className="project-card glass-panel">
                  <span className="category-badge">{project.category}</span>
                  <h4 className="project-title mt-3">{project.title}</h4>
                  
                  <div className="receipt-box mt-3">
                    <div>
                      <span>License Status:</span>
                      <span className="text-success">Active Commercial</span>
                    </div>
                    <div>
                      <span>Registry Key:</span>
                      <code>DEV-LIC-GLOBAL-2026</code>
                    </div>
                  </div>

                  <div className="flex-row gap-2 mt-3">
                    <a
                      href={`data:text/plain;charset=utf-8,${encodeURIComponent('// DEVEARN Download Bundle Mock\nconsole.log("Welcome to your code workspace!");')}`}
                      download={`${project.title.toLowerCase().replace(/ /g, '-')}-source.zip`}
                      className="download-code-btn"
                      style={{ flex: 1 }}
                    >
                      <Download size={14} /> Download Source ZIP
                    </a>

                    <button 
                      className="wallet-btn" 
                      onClick={() => startDirectChat(project.developer, project.developerId)}
                    >
                      <MessageSquare size={14} /> Contact Developer
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Client: Request Custom App Form */}
        {activeTab === 'request-app' && (
          <section className="request-app-tab fade-in">
            <div className="publish-hero">
              <h2>Request Custom Software Development</h2>
              <p className="text-secondary">Can't find a template that fits? Post your project specification and budget. Registered developers will contact you or apply with proposals.</p>
            </div>

            <div className="grid-2-col mt-4">
              <form onSubmit={handlePostJobRequest} className="publish-form glass-panel">
                <div className="form-group">
                  <label>Project Title *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Build a Taxi Booking Mobile App"
                    value={customJobTitle}
                    onChange={(e) => setCustomJobTitle(e.target.value)}
                  />
                </div>

                <div className="form-group mt-3">
                  <label>Detailed Specifications & Features *</label>
                  <textarea
                    rows={5}
                    required
                    placeholder="Explain the workflow, core APIs, user roles, and target performance requirements..."
                    value={customJobDesc}
                    onChange={(e) => setCustomJobDesc(e.target.value)}
                  />
                </div>

                <div className="grid-2-col mt-3">
                  <div className="form-group">
                    <label>Budget Limit ($)</label>
                    <input
                      type="number"
                      required
                      min={50}
                      value={customJobBudget}
                      onChange={(e) => setCustomJobBudget(parseInt(e.target.value) || 0)}
                    />
                  </div>

                  <div className="form-group">
                    <label>Tech Stacks Required</label>
                    <input
                      type="text"
                      placeholder="e.g. React Native, Node.js, Maps API"
                      value={customJobTech}
                      onChange={(e) => setCustomJobTech(e.target.value)}
                    />
                  </div>
                </div>

                <button type="submit" className="submit-listing-btn mt-4">
                  <PlusCircle className="btn-icon" /> Post Custom Request
                </button>
              </form>

              {/* Preview panel */}
              <div className="publish-preview-card glass-panel">
                <h4>Dynamic Posting Preview</h4>
                <p className="text-secondary text-sm">This is how developers will see your custom requirement in their requests feed.</p>

                <div className="preview-listing-box mt-3">
                  <div className="preview-card-body">
                    <div className="flex-row justify-between">
                      <span className="category-badge text-success">Budget: ${customJobBudget}</span>
                      <span className="text-muted text-xs">Status: Open Bids</span>
                    </div>
                    <h5 className="preview-title mt-2">{customJobTitle || 'Custom App Project Title'}</h5>
                    <p className="preview-desc">{customJobDesc || 'Please provide details on the left to review the preview.'}</p>
                    
                    <div className="preview-tech-badges mt-2">
                      {customJobTech ? (
                        customJobTech.split(',').map((t, i) => (
                          <span key={i} className="tech-badge">{t.trim()}</span>
                        ))
                      ) : (
                        <span className="text-muted text-xs">No specifications tags defined</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Developer: Custom Requests Bidding Feed */}
        {activeTab === 'job-board' && (
          <section className="job-board-tab fade-in">
            <div className="section-header mb-3">
              <div>
                <h2>Custom App Requests Feed</h2>
                <p className="text-secondary text-sm">Review projects posted by clients. Submit proposals, bid budgets, or open direct contact messages to negotiate contracts.</p>
              </div>
            </div>

            <div className="geo-list">
              {jobRequests.map((job) => (
                <div key={job.id} className="project-card glass-panel" style={{ padding: '24px' }}>
                  <div className="flex-row justify-between mb-2">
                    <div className="flex-row gap-2">
                      <span className="badge-pill" style={{ background: 'rgba(16, 185, 129, 0.1)', borderColor: 'rgba(16, 185, 129, 0.3)', color: 'var(--success)' }}>
                        Budget: ${job.budget}
                      </span>
                      <span className="text-muted text-xs">Client: {job.clientName}</span>
                    </div>
                    <span className="text-muted text-xs">{job.proposalsCount} proposals submitted</span>
                  </div>

                  <h4 className="project-title">{job.title}</h4>
                  <p className="project-desc" style={{ height: 'auto', WebkitLineClamp: 'initial' }}>{job.description}</p>

                  <div className="tech-badge-container mt-3">
                    {job.techTags.map((tag, idx) => (
                      <span key={idx} className="tech-badge" style={{ background: 'rgba(147, 51, 234, 0.08)', color: 'var(--primary)', borderColor: 'rgba(147, 51, 234, 0.2)' }}>
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex-row gap-2 mt-4" style={{ justifyContent: 'flex-end' }}>
                    <button 
                      className="wallet-btn"
                      onClick={() => startDirectChat(job.clientName, 'Client')}
                    >
                      <MessageSquare size={14} /> Open Chat
                    </button>

                    <button 
                      className={`buy-btn ${submittedProposals[job.id] ? 'connected' : ''}`}
                      disabled={submittedProposals[job.id]}
                      onClick={() => handleApplyProposal(job.id)}
                    >
                      {submittedProposals[job.id] ? (
                        <>
                          <Check size={14} /> Proposal Submitted
                        </>
                      ) : (
                        <>
                          <Send size={14} /> Submit Custom Proposal
                        </>
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Quality Lab (AI Project Auditor) */}
        {activeTab === 'quality-lab' && (
          <section className="quality-lab-tab fade-in">
            <div className="grid-2-col">
              <div className="quality-controller-card glass-panel">
                <div className="card-header-icon">
                  <Terminal className="neon-purple-icon" />
                  <h3>DEVEARN AI Verification Sandbox</h3>
                </div>
                <p className="card-instruction">
                  Validate code packages before listing. Our Sandbox parses ast structure, license agreements, and security vulnerabilities.
                </p>

                <div className="preset-selector-group">
                  <label>Select Workspace Project Preset to Audit:</label>
                  <div className="preset-options">
                    <button 
                      className={`preset-option-btn ${selectedQualityPreset === 'saas' ? 'active' : ''}`}
                      onClick={() => setSelectedQualityPreset('saas')}
                    >
                      <FileCode className="preset-icon" />
                      <div>
                        <strong>Next.js Stripe Boilerplate</strong>
                        <span>5.4 MB • Complete package</span>
                      </div>
                    </button>

                    <button 
                      className={`preset-option-btn ${selectedQualityPreset === 'mobile' ? 'active' : ''}`}
                      onClick={() => setSelectedQualityPreset('mobile')}
                    >
                      <FileCode className="preset-icon" />
                      <div>
                        <strong>React Native Chat Kit</strong>
                        <span>12.1 MB • Mobile code</span>
                      </div>
                    </button>

                    <button 
                      className={`preset-option-btn ${selectedQualityPreset === 'flawed' ? 'active' : ''}`}
                      onClick={() => setSelectedQualityPreset('flawed')}
                    >
                      <FileCode className="preset-icon" />
                      <div>
                        <strong>Legacy E-Commerce Backend</strong>
                        <span>2.8 MB • Uncertified repo</span>
                      </div>
                    </button>
                  </div>
                </div>

                <button 
                  className="start-audit-btn" 
                  disabled={isAuditing}
                  onClick={triggerAudit}
                >
                  {isAuditing ? (
                    <>
                      <RefreshCw className="spinner" /> Running Deep Scan ({auditProgress}%)
                    </>
                  ) : (
                    <>
                      <Sparkles className="btn-icon" /> Run AI Quality Audit
                    </>
                  )}
                </button>
              </div>

              {/* Logs Output */}
              <div className="quality-terminal-card glass-panel">
                <div className="terminal-header">
                  <div className="terminal-dots">
                    <span className="dot red"></span>
                    <span className="dot yellow"></span>
                    <span className="dot green"></span>
                  </div>
                  <span className="terminal-title">DEVEARN Sandbox Shell</span>
                </div>

                <div className="terminal-body">
                  {auditLogs.length === 0 && !isAuditing && (
                    <div className="terminal-placeholder">
                      <Bot className="placeholder-bot" />
                      <p>Sandbox idle. Select a code workspace and trigger "Run AI Quality Audit".</p>
                    </div>
                  )}

                  {auditLogs.map((log, idx) => (
                    <div key={idx} className="terminal-log-line">
                      <span className="log-timestamp">{new Date().toLocaleTimeString()}</span>
                      <span className="log-msg">{log}</span>
                    </div>
                  ))}
                </div>

                {auditResult && (
                  <div className="audit-result-overlay fade-in">
                    <div className="result-header">
                      <div className="flex-row gap-2">
                        <ShieldCheck className="text-success" />
                        <h4>Audit Report Summary</h4>
                      </div>
                    </div>

                    <div className="scores-row">
                      <div className="big-score-circle">
                        <span className="score-val">{auditResult.score.overall}</span>
                        <span className="score-lbl">OVERALL</span>
                      </div>
                      <div className="score-breakdown-details">
                        <div className="breakdown-item">
                          <span>Clean Architecture:</span>
                          <strong>{auditResult.score.clean}%</strong>
                        </div>
                        <div className="breakdown-item">
                          <span>Security Verification:</span>
                          <strong>{auditResult.score.security}%</strong>
                        </div>
                      </div>
                    </div>

                    <div className="audit-details-text">
                      <p>{auditResult.details}</p>
                    </div>

                    {auditResult.warnings.length > 0 && (
                      <div className="audit-warnings-box">
                        <h5>Flagged Vulnerabilities / Alerts:</h5>
                        <ul>
                          {auditResult.warnings.map((warn: string, idx: number) => (
                            <li key={idx} className="text-error">
                              <ShieldAlert size={14} className="inline-icon" /> {warn}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </section>
        )}

        {/* Earning Hub (Seller Analytics Dashboard) */}
        {activeTab === 'analytics' && (
          <section className="analytics-tab fade-in">
            <div className="analytics-hero">
              <div>
                <h2>Developer Earning Workspace</h2>
                <p className="text-secondary">Track codebase licenses purchased, conversion analytics, and payouts.</p>
              </div>
            </div>

            {/* Stat Row */}
            <div className="stats-grid">
              <div className="stat-card glass-panel">
                <div className="stat-icon-wrapper purple">
                  <DollarSign />
                </div>
                <div className="stat-data">
                  <span className="stat-label">Total Net Earnings</span>
                  <h3 className="stat-value">$4,520.00</h3>
                  <span className="stat-subtext text-success"><TrendingUp size={12} /> +18.4% this month</span>
                </div>
              </div>

              <div className="stat-card glass-panel">
                <div className="stat-icon-wrapper cyan">
                  <Download />
                </div>
                <div className="stat-data">
                  <span className="stat-label">License Downloads</span>
                  <h3 className="stat-value">124</h3>
                  <span className="stat-subtext text-success"><TrendingUp size={12} /> +12 sales this week</span>
                </div>
              </div>

              <div className="stat-card glass-panel">
                <div className="stat-icon-wrapper pink">
                  <Percent />
                </div>
                <div className="stat-data">
                  <span className="stat-label">Listing Conv. Rate</span>
                  <h3 className="stat-value">3.4%</h3>
                  <span className="stat-subtext text-warning">Average benchmark 2.8%</span>
                </div>
              </div>

              <div className="stat-card glass-panel">
                <div className="stat-icon-wrapper orange">
                  <Layers />
                </div>
                <div className="stat-data">
                  <span className="stat-label">Active Listings</span>
                  <h3 className="stat-value">8</h3>
                  <span className="stat-subtext text-muted">2 pending AI verification</span>
                </div>
              </div>
            </div>

            <div className="grid-2-col mt-4">
              <div className="analytics-graph-card glass-panel">
                <div className="card-header-between">
                  <h4>Monthly Revenue Output ($)</h4>
                </div>
                
                <div className="revenue-chart-visual">
                  <div className="chart-bar-col">
                    <div className="chart-bar" style={{ height: '35%' }}><span className="bar-val">$820</span></div>
                    <span className="chart-lbl">Feb</span>
                  </div>
                  <div className="chart-bar-col">
                    <div className="chart-bar" style={{ height: '48%' }}><span className="bar-val">$1100</span></div>
                    <span className="chart-lbl">Mar</span>
                  </div>
                  <div className="chart-bar-col">
                    <div className="chart-bar" style={{ height: '62%' }}><span className="bar-val">$1450</span></div>
                    <span className="chart-lbl">Apr</span>
                  </div>
                  <div className="chart-bar-col">
                    <div className="chart-bar active" style={{ height: '85%' }}><span className="bar-val">$2100</span></div>
                    <span className="chart-lbl">May</span>
                  </div>
                </div>
              </div>

              <div className="analytics-geo-card glass-panel">
                <h4>Global Buyer Distribution</h4>
                <div className="geo-list mt-3">
                  <div className="geo-item">
                    <div className="geo-header">
                      <span>United States</span>
                      <strong>45% (56 Sales)</strong>
                    </div>
                    <div className="geo-bar"><div className="geo-fill" style={{ width: '45%' }}></div></div>
                  </div>
                  <div className="geo-item">
                    <div className="geo-header">
                      <span>Sri Lanka</span>
                      <strong>30% (37 Sales)</strong>
                    </div>
                    <div className="geo-bar"><div className="geo-fill cyan" style={{ width: '30%' }}></div></div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Skill-Gap Hub */}
        {activeTab === 'skill-gap' && (
          <section className="skill-gap-tab fade-in">
            <div className="skill-gap-hero">
              <div className="badge-pill">FOR STUDENTS & LEARNERS</div>
              <h2>AI Skill-Gap Trajectory Planner</h2>
              <p className="text-secondary">Analyze your current skillset against actual buyer search queries on DEVEARN, and get a roadmap.</p>
            </div>

            <div className="grid-2-col mt-4">
              <div className="analyzer-inputs-card glass-panel">
                <h4>Input Target Developer Profile</h4>
                
                <div className="form-group mt-3">
                  <label>Select Target Role:</label>
                  <select 
                    className="skill-select"
                    value={studentRole}
                    onChange={(e) => setStudentRole(e.target.value)}
                  >
                    <option value="Full-stack Developer">Full-stack Developer (Web)</option>
                    <option value="Mobile App Engineer">Mobile App Engineer (iOS/Android)</option>
                  </select>
                </div>

                <div className="form-group mt-3">
                  <label>Your Current Technologies:</label>
                  <textarea
                    rows={3}
                    className="skill-textarea"
                    value={currentSkillsInput}
                    onChange={(e) => setCurrentSkillsInput(e.target.value)}
                  />
                </div>

                <button 
                  className="analyze-gap-btn mt-3"
                  onClick={handleAnalyzeSkills}
                  disabled={isAnalyzingGap}
                >
                  {isAnalyzingGap ? (
                    <>
                      <RefreshCw className="spinner" /> Mapping Trajectory...
                    </>
                  ) : (
                    <>
                      <Bot size={18} className="btn-icon" /> Map Skill Gap Roadmap
                    </>
                  )}
                </button>
              </div>

              <div className="analyzer-results-card glass-panel">
                {!skillGapResult && !isAnalyzingGap ? (
                  <div className="results-placeholder">
                    <BookOpen size={48} className="text-muted" />
                    <h4>Roadmap Ready to Generate</h4>
                  </div>
                ) : isAnalyzingGap ? (
                  <div className="results-placeholder">
                    <RefreshCw className="spinner large" />
                    <h4>AI Engine Analyzing Search Data...</h4>
                  </div>
                ) : (
                  <div className="gap-analysis-report fade-in">
                    <div className="report-header">
                      <h4>Skill Gap Report</h4>
                    </div>

                    <div className="report-missing-skills">
                      <h5>High Demand Missing Technologies:</h5>
                      <div className="missing-tags mt-1">
                        {skillGapResult.missing.map((tech: string, i: number) => (
                          <span key={i} className="missing-tag">{tech}</span>
                        ))}
                      </div>
                    </div>

                    <div className="report-roadmap mt-3">
                      <h5>Actionable Learning Roadmap:</h5>
                      <ul className="roadmap-list mt-1">
                        {skillGapResult.roadmaps.map((step: string, i: number) => (
                          <li key={i}>
                            <ChevronRight size={14} className="step-arrow" />
                            <span>{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>
        )}

        {/* Publish Workspace Form */}
        {activeTab === 'publish' && (
          <section className="publish-tab fade-in">
            <div className="publish-hero">
              <h2>Publish Your Code Workspace</h2>
              <p className="text-secondary">List your production-tested code templates for sale.</p>
            </div>

            <div className="grid-2-col mt-4">
              <form onSubmit={handlePublishProject} className="publish-form glass-panel">
                <div className="form-group">
                  <label>Project Title *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Next.js backend"
                    value={pubTitle}
                    onChange={(e) => setPubTitle(e.target.value)}
                  />
                </div>

                <div className="form-group mt-3">
                  <label>Description & Features</label>
                  <textarea
                    rows={3}
                    placeholder="Describe what features are built-in..."
                    value={pubDesc}
                    onChange={(e) => setPubDesc(e.target.value)}
                  />
                </div>

                <div className="grid-2-col mt-3">
                  <div className="form-group">
                    <label>Category</label>
                    <select value={pubCategory} onChange={(e) => setPubCategory(e.target.value)}>
                      <option value="Full Stack">Full Stack</option>
                      <option value="Mobile App">Mobile App</option>
                      <option value="Artificial Intelligence">Artificial Intelligence</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Price ($) *</label>
                    <input
                      type="number"
                      required
                      value={pubPrice}
                      onChange={(e) => setPubPrice(parseInt(e.target.value) || 0)}
                    />
                  </div>
                </div>

                <div className="form-group mt-3">
                  <label>Technologies Used *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Next.js, Stripe"
                    value={pubTech}
                    onChange={(e) => setPubTech(e.target.value)}
                  />
                </div>

                <button type="submit" className="submit-listing-btn mt-4">
                  <UploadCloud className="btn-icon" /> Publish to Marketplace
                </button>
              </form>

              <div className="publish-preview-card glass-panel">
                <h4>AI Workspace Optimizer</h4>
                
                {isPricingCalculating ? (
                  <div className="pricing-suggestion-box processing mt-3">
                    <RefreshCw className="spinner" />
                    <span>Calculating suggestions...</span>
                  </div>
                ) : pricingSuggestion ? (
                  <div className="pricing-suggestion-box mt-3 fade-in">
                    <Bot className="tip-bot" />
                    <div>
                      <h6>AI Price Guidance</h6>
                      <p className="text-xs text-secondary mt-1">{pricingSuggestion}</p>
                    </div>
                  </div>
                ) : (
                  <div className="pricing-suggestion-box idle mt-3">
                    <HelpCircle size={16} />
                    <span className="text-xs">Add a title and tech tags to analyze pricing.</span>
                  </div>
                )}
              </div>
            </div>
          </section>
        )}
      </main>

      {/* Direct Messaging Chat Drawer Dialogue (Direct Developer Contact) */}
      {activeChatRecipient && (
        <div className="direct-chat-overlay fade-in" onClick={() => setActiveChatRecipient(null)}>
          <div className="direct-chat-drawer glass-panel" onClick={(e) => e.stopPropagation()}>
            <div className="direct-chat-header">
              <div className="flex-row gap-2">
                <div className="active-user-dot"></div>
                <div>
                  <h5>Chat with {activeChatRecipient}</h5>
                  <span className="text-muted text-xs">{activeChatDeveloperId}</span>
                </div>
              </div>
              <button className="close-chat-btn" onClick={() => setActiveChatRecipient(null)}>×</button>
            </div>

            <div className="direct-chat-messages">
              {chatThread.map((msg, idx) => (
                <div key={idx} className={`direct-message-bubble ${msg.sender}`}>
                  <div className="msg-content-wrapper">
                    <p>{msg.text}</p>
                    <span className="msg-time">{msg.time}</span>
                  </div>
                </div>
              ))}
            </div>

            <form onSubmit={handleSendDirectMessage} className="direct-chat-footer">
              <input
                type="text"
                placeholder={`Type a message to ${activeChatRecipient}...`}
                value={directChatInput}
                onChange={(e) => setDirectChatInput(e.target.value)}
              />
              <button type="submit" className="chat-send-btn">
                <Send size={14} />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Floating AI Chat Assistant Sidebar */}
      <div className={`floating-chat-container ${chatOpen ? 'open' : ''}`}>
        <button className="chat-trigger-btn" onClick={() => setChatOpen(!chatOpen)}>
          <Bot className="chat-trigger-icon" />
          <span>DEVEARN Assistant</span>
        </button>

        {chatOpen && (
          <div className="chat-sidebar glass-panel fade-in">
            <div className="chat-header">
              <div className="flex-row gap-2">
                <Bot className="text-purple" />
                <div>
                  <h5>DEVEARN Copilot</h5>
                  <span>Active Assistant</span>
                </div>
              </div>
              <button className="close-chat-btn" onClick={() => setChatOpen(false)}>×</button>
            </div>

            <div className="chat-messages-body">
              {chatMessages.map((msg, idx) => (
                <div key={idx} className={`chat-message ${msg.sender}`}>
                  <div className="message-content">
                    <p>{msg.text}</p>
                  </div>
                </div>
              ))}
            </div>

            <form onSubmit={handleSendChatMessage} className="chat-footer">
              <input
                type="text"
                placeholder="Ask about Next.js Stripe template or auditing..."
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
              />
              <button type="submit" className="chat-send-btn">
                <ArrowRight size={16} />
              </button>
            </form>
          </div>
        )}
      </div>

      {/* Login Modal Overlay — Centered premium dialog */}
      {showLoginModal && (
        <div className="login-modal-backdrop fade-in" onClick={() => setShowLoginModal(false)}>
          <form onSubmit={handleLoginSubmit} className="login-modal-card glass-panel" onClick={(e) => e.stopPropagation()}>

            {/* Modal Header */}
            <div className="login-modal-header">
              <div className="login-logo-mark">
                <Sparkles size={22} />
              </div>
              <div>
                <h3 className="login-modal-title">Welcome to DEVEARN</h3>
                <p className="login-modal-sub">AI-Powered Software Marketplace</p>
              </div>
              <button type="button" className="login-close-btn" onClick={() => setShowLoginModal(false)}>×</button>
            </div>

            {/* Role Selector Cards */}
            <div className="login-role-section">
              <p className="login-section-label">Choose how you want to use DEVEARN:</p>
              <div className="login-role-cards">
                <button
                  type="button"
                  className={`login-role-card ${loginRoleInput === 'buyer' ? 'active' : ''}`}
                  onClick={() => setLoginRoleInput('buyer')}
                >
                  <div className="login-role-icon buyer-icon"><User size={24} /></div>
                  <strong>Client / Buyer</strong>
                  <span>Purchase templates, hire developers, manage custom builds</span>
                  {loginRoleInput === 'buyer' && <div className="role-check-badge"><Check size={12} /></div>}
                </button>

                <button
                  type="button"
                  className={`login-role-card ${loginRoleInput === 'developer' ? 'active' : ''}`}
                  onClick={() => setLoginRoleInput('developer')}
                >
                  <div className="login-role-icon dev-icon"><Terminal size={24} /></div>
                  <strong>Software Developer</strong>
                  <span>List code templates, bid on jobs, track earnings</span>
                  {loginRoleInput === 'developer' && <div className="role-check-badge"><Check size={12} /></div>}
                </button>
              </div>
            </div>

            {/* Credential Field */}
            <div className="login-credentials-section">
              <label className="login-field-label">Student ID / Developer Wallet Address</label>
              <div className="login-field-wrapper">
                <User size={16} className="login-field-icon" />
                <input
                  type="text"
                  required
                  className="login-field-input"
                  defaultValue="CIT-24-01-0075"
                  placeholder="e.g. CIT-24-01-0075"
                />
              </div>
            </div>

            {/* Submit */}
            <button type="submit" className="login-submit-btn">
              <span>Continue as {loginRoleInput === 'buyer' ? 'Client' : 'Developer'}</span>
              <ArrowRight size={18} />
            </button>

            <p className="login-footer-note">By signing in, you agree to the DEVEARN Developer Terms & Marketplace Guidelines.</p>
          </form>
        </div>
      )}

      {/* Secure Checkout Drawer Modal */}
      {showCheckout && selectedProject && (
        <div className="checkout-modal-overlay fade-in" onClick={() => setShowCheckout(false)}>
          <div className="checkout-drawer glass-panel" onClick={(e) => e.stopPropagation()}>
            <button className="close-checkout" onClick={() => setShowCheckout(false)}>×</button>

            {checkoutStep === 'info' && (
              <div className="checkout-step-body fade-in">
                <h3 className="checkout-title">Complete Code Acquisition</h3>
                
                <div className="checkout-item-details mt-3">
                  <h5>{selectedProject.title}</h5>
                  <span className="price">${selectedProject.price}</span>
                </div>

                <div className="checkout-trust-badge mt-3">
                  <ShieldCheck className="text-success" />
                  <div>
                    <h6>AI Verified & Protected</h6>
                    <p className="text-xs text-muted">This codebase has passed vulnerability assessment with {selectedProject.qualityScore.overall}%.</p>
                  </div>
                </div>

                <button className="pay-now-btn mt-4" onClick={handlePay}>
                  <Lock size={16} /> Pay ${selectedProject.price} Securely
                </button>
              </div>
            )}

            {checkoutStep === 'paying' && (
              <div className="checkout-step-body paying-loader fade-in">
                <RefreshCw className="spinner large" />
                <h4>Authorizing Payment Securely...</h4>
              </div>
            )}

            {checkoutStep === 'success' && (
              <div className="checkout-step-body success-view fade-in">
                <Check className="success-icon-check" />
                <h4>License Activated!</h4>
                <p className="text-secondary text-sm">You can download the verified code bundle archive now.</p>
                <button className="pay-now-btn mt-3" onClick={() => { setShowCheckout(false); setActiveTab('my-library'); }}>
                  Go to My Library
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="main-footer glass-panel">
        <div>
          <span>© 2026 DEVEARN. Technology Challenge Competition.</span>
        </div>
      </footer>
    </div>
  )
}

export default App
