import React, { useState } from 'react';
import { Mail, Brain, Rocket, Activity, Globe, BookOpen, Star, Database, Code, Terminal, Cpu, Layout, ShoppingBag, Truck, Link, ExternalLink, Briefcase, FileText } from 'lucide-react';
import { FiGithub, FiLinkedin } from 'react-icons/fi';

import { 
  SiPython, SiPytorch, SiFastapi, SiReact, 
  SiTailwindcss, SiPostgresql, SiLangchain, SiJavascript,
  SiPandas, SiScikitlearn, SiDocker, SiOpenai, SiGit, SiLibreofficecalc, SiR, SiArduino, SiShopify
} from 'react-icons/si';
import spcLogo from './assets/spc-logo.jpg';
import skazyLogo from './assets/skazy-logo.jpg';
import provincesudLogo from './assets/province-sud-logo.png';
import profilePic from './assets/Astride.png';

const App = () => {
  const [lang, setLang] = useState('FR');

  const content = {
    FR: {
      nav: ["Parcours", "Projets", "Stack", "Contact"],
      heroTitle: "Étudiante en IA",
      heroSub: "Candidate Ingénieure IA",
      heroQuote: "'Coder l'esprit pour libérer l'avenir.'",
      heroDesc: "Actuellement en Licence IA à l'Université Côte d'Azur, je me prépare à devenir ingénieure en Australie. Je combine expertise en Machine Learning et vision stratégique pour créer des solutions à fort impact.",
      visionTitle: "Vision & Philosophie",
      visionText: "Je ne vois pas l'IA comme une simple suite d'algorithmes, mais comme un levier pour résoudre les défis complexes de notre siècle. Mon double parcours d'étudiante en IA et d'entrepreneure me permet de naviguer entre la rigueur technique et la vision stratégique. Mon objectif : utiliser la technologie pour bâtir un futur plus intelligent et plus humain.",
      stackTitle: "Expertise Technique",
      formationTitle: "Parcours Académique",
      formation: [
        {
          degree: "Licence Informatique - Parcours IA",
          date: "2025 - 2026 • Université Côte d'Azur (Nice)",
          desc: "Machine Learning, NLP, IA & Médecine, Systèmes Multi-Agents, Algorithmes Bio-inspirés et Statistiques pour l'IA."
        },
        {
          degree: "Licence Informatique (L1 & L2)",
          date: "2023 - 2025 • Université de la Nouvelle-Calédonie",
          desc: "Bases solides : Algorithmique, Java, Python, SQL et réseaux."
        }
      ],
      softSkillsTitle: "Compétences Humaines",
      skills: [
        { title: "Résolution de problèmes", desc: "Analyse complexe" },
        { title: "Adaptabilité", desc: "Profil international" },
        { title: "Travail d'équipe", desc: "Collaboration agile" },
        { title: "Curiosité", desc: "Veille constante" },
        { title: "Entrepreneuriat", desc: "Vision stratégique" },
        { title: "Créativité", desc: "Design de solutions" }
      ],
      expTitle: "Expériences Professionnelles",
      experiences: [
        {
          role: "Stage IA • Juillet 2025",
          company: "Communauté du Pacifique (SPC)",
          logo: spcLogo,
          desc: "Développement d'un POC RAG (LangChain, ChromaDB) pour la recherche sémantique.",
          tools: [<SiLangchain />, <SiFastapi />, <SiPython />]
        },
        {
          role: "Assistant Data IA • Janvier 2025",
          company: "SKAZY NC",
          logo: skazyLogo,
          desc: "Automatisation de tâches et labellisation de données techniques via Python.",
          tools: [<SiPython />, <SiPandas />]
        },
        {
          role: "Assistant SI • Déc 2023",
          company: "Province Sud (NC)",
          logo: provincesudLogo,
          desc: "Diagnostic matériel, maintenance réseau et support technique du parc informatique.",
          tools: [<Terminal />]
        }
      ],
      entrepreneurTitle: "Vision Entrepreneuse",
      entrepreneurProjects: [
        {
          title: "Elysian Unity",
          date: "Fondatrice",
          desc: "Streetwear éco-responsable. Gestion e-commerce et R&D IoT pour textiles connectés.",
          link: "elysianunity.fr",
          tag: "E-commerce / IoT",
          tech: [<SiReact/>, <SiPython />, <SiArduino />]
        },
        {
          title: "Les Pizzaiolas",
          date: "Projet PÉPITE",
          desc: "Concept de pizzeria ambulante éco-responsable avec innovation culinaire sucrée.",
          icon: <Truck className="text-orange-400" />,
          tag: "Impact Éco",
          tech: [<Rocket />]
        },
        {
          title: "ePacific",
          date: "En développement",
          desc: "Plateforme régionale optimisée par l'IA pour la logistique dans le Pacifique.",
          icon: <Globe className="text-blue-400" />,
          tag: "IA Logistique",
          tech: [<SiPython />, <SiOpenai />]
        }
      ],
      projectsTitle: "Projets & Recherche",
      projects: [
        { title: "OCR avec PyTorch", date: "2026", desc: "Reconnaissance de caractères manuscrits via Deep Learning. Modèle CNN atteignant 95% d'accuracy sur MNIST.", tag: "Deep Learning", icon: <SiPytorch className="text-orange-500" />, link: "https://github.com/astridesaman/ocr-pytorch" },
        { title: "IA & Santé Mentale", date: "2025", desc: "Modèle prédictif des risques de dépression (ML). Classification binaire avec AUC de 0.87 sur données médicales.", tag: "IA Médicale", icon: <Activity className="text-blue-400" />, link: "https://github.com/astridesaman/ai-mental-health" },
        { title: "Systèmes Multi-Agents", date: "2026", desc: "Coordination autonome décentralisée et planification. Simulation multi-agent avec taux de succès de 92%.", tag: "IA Symbolique", icon: <Cpu className="text-purple-400" />, link: "https://github.com/astridesaman/multi-agent-systems" }
      ],
      footerDesc: "Future Ingénieure IA | Engagée pour une technologie responsable.",
    },
    EN: {
      nav: ["Path", "Projects", "Stack", "Contact"],
      heroTitle: "AI Student",  
      heroSub: "AI Engineering Candidate",  
      heroQuote: "'Coding the mind to unlock the future.'",  
      heroDesc: "Currently studying AI at Université Côte d'Azur, preparing for an engineering career in Australia. Blending Machine Learning expertise with strategic vision.",
      visionTitle: "Vision & Philosophy",
      visionText: "I don't see AI as just a set of algorithms, but as a lever to solve our century's complex challenges. My dual background in AI and entrepreneurship allows me to bridge technical rigor and strategic vision. My goal: using technology to build a smarter, more human future.",
      stackTitle: "Technical Stack",
      formationTitle: "Education",
      formation: [
        {
          degree: "Bachelor in CS - AI Track",
          date: "2025 - 2026 • UniCA (Nice, France)",
          desc: "Machine Learning, NLP, AI & Medicine, Multi-Agent Systems, and Bio-inspired Algorithms."
        },
        {
          degree: "Bachelor in CS (Year 1 & 2)",
          date: "2023 - 2025 • University of New Caledonia",
          desc: "Core: Algorithms, Java, Python, SQL, and Networking."
        }
      ],
      softSkillsTitle: "Soft Skills",
      skills: [
        { title: "Problem Solving", desc: "Analytical approach" },
        { title: "Adaptability", desc: "International profile" },
        { title: "Teamwork", desc: "Agile collaboration" },
        { title: "Curiosity", desc: "Constant learning" },
        { title: "Entrepreneurship", desc: "Strategic vision" },
        { title: "Creativity", desc: "Solution design" }
      ],
      expTitle: "Professional Experience",
      experiences: [
        {
          role: "AI Intern • July 2025",
          company: "Pacific Community (SPC)",
          logo: spcLogo,
          desc: "Developed a RAG POC (LangChain, ChromaDB) for semantic search.",
          tools: [<SiLangchain />, <SiFastapi />, <SiPython />]
        },
        {
          role: "AI Data Assistant • January 2025",
          company: "SKAZY NC",
          logo: skazyLogo,
          desc: "Task automation and data labeling using Python.",
          tools: [<SiPython />, <SiPandas />]
        },
        {
          role: "IT Assistant • December 2023",
          company: "Province Sud (NC)",
          logo: provincesudLogo,
          desc: "Hardware diagnostics and IT fleet technical support.",
          tools: [<Terminal />]
        }
      ],
      entrepreneurTitle: "Entrepreneurial Vision",
      entrepreneurProjects: [
        {
          title: "Elysian Unity",
          date: "Founder",
          desc: "Eco-responsible streetwear. E-commerce management and IoT R&D for smart textiles.",
          link: "elysianunity.fr",
          tag: "E-commerce / IoT",
          tech: [<SiReact />, <SiPython />, <SiArduino />]
        },
        {
          title: "Les Pizzaiolas",
          date: "PÉPITE Project",
          desc: "Eco-friendly mobile pizzeria concept with sweet culinary.",
          icon: <Truck className="text-orange-400" />,
          tag: "Eco Impact",
          tech: [<Rocket />]
        },
        {
          title: "ePacific",
          date: "In Development",
          desc: "AI-optimized regional platform for logistics in the Pacific.",
          icon: <Globe className="text-blue-400" />,
          tag: "AI Logistics",
          tech: [<SiPython />, <SiOpenai />]
        }
      ],
      projectsTitle: "Projects & Research",
      projects: [
        { title: "OCR with PyTorch", date: "2026", desc: "Handwritten character recognition via Deep Learning.", tag: "Deep Learning", icon: <SiPytorch className="text-orange-500" /> },
        { title: "AI & Mental Health", date: "2025", desc: "Predictive model for depression risks.", tag: "Medical AI", icon: <Activity className="text-blue-400" /> },
        { title: "Multi-Agent Systems", date: "2026", desc: "Decentralized autonomous coordination and planning.", tag: "Symbolic AI", icon: <Cpu className="text-purple-400" /> },
        { title: "Data Analysis", date: "Kaggle", desc: "Flow analysis and waiting time prediction.", tag: "Data Science", icon: <Database className="text-cyan-400" /> }
      ],
      footerDesc: "Future AI Engineer | Committed to responsible technology.",
    }
  };

  const t = content[lang];

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 font-sans selection:bg-indigo-500/30">
      
      {/* NAVIGATION */}
      <nav className="fixed w-full z-50 bg-[#020617]/80 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
          <span className="text-xl font-black text-white tracking-tighter uppercase">Astride Saman</span>
          <div className="flex items-center gap-6">
            <div className="hidden md:flex gap-8 text-[10px] font-bold uppercase tracking-widest text-slate-400">
              <a href="#about" className="hover:text-indigo-400 transition-colors">{t.nav[0]}</a>
              <a href="#projects" className="hover:text-indigo-400 transition-colors">{t.nav[1]}</a>
              <a href="#stack" className="hover:text-indigo-400 transition-colors">{t.nav[2]}</a>
            </div>
            <button onClick={() => setLang(lang === 'FR' ? 'EN' : 'FR')} className="flex items-center gap-2 px-3 py-1.5 border border-slate-700 rounded-lg text-[10px] font-bold hover:bg-slate-800 transition-all text-indigo-400">
              <Globe size={14} /> {lang === 'FR' ? 'ENGLISH' : 'FRANÇAIS'}
            </button>
          </div>
        </div>
      </nav>

      {/* HERO SECTION AVEC PHOTO */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* TEXTE (GAUCHE) */}
          <div className="z-10 text-left">
        
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white leading-tight">
              {t.heroTitle} <br /> <span className="text-indigo-400">{t.heroSub}</span>
            </h1>
            <p className="text-lg text-slate-400 mb-6 leading-relaxed max-w-xl">
              {t.heroDesc}
            </p>
            <p className="text-md italic text-indigo-300/80 mb-8 font-light border-l-2 border-indigo-500/30 pl-4">
              {t.heroQuote}
            </p>
            
            <div className="flex flex-wrap gap-4">
              <a href="https://linkedin.com/in/astridesaman" className="flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-full font-bold transition-all transform hover:scale-105">
                <FiLinkedin /> LinkedIn
              </a>
              <a href="#" className="flex items-center gap-2 px-6 py-3 border border-slate-700 hover:bg-slate-800 rounded-full font-bold transition-all">
                <FileText size={18} /> CV (PDF)
              </a>
            </div>
          </div>

          {/* PHOTO (DROITE) */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative w-72 h-72 md:w-96 md:h-96">
              {/* Halos décoratifs */}
              <div className="absolute inset-0 bg-indigo-600/20 rounded-full blur-[80px] -z-10 animate-pulse"></div>
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-cyan-500/20 rounded-full blur-[40px] -z-10"></div>
              
              {/* Image avec bordure stylisée */}
              <div className="w-full h-full rounded-3xl border-2 border-slate-800 p-3 bg-slate-900/50 backdrop-blur-sm overflow-hidden transform rotate-3 hover:rotate-0 transition-transform duration-500">
                <img 
                  src={profilePic} 
                  alt="Astride Saman" 
                  className="w-full h-full object-cover rounded-2xl grayscale hover:grayscale-0 transition-all duration-700"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION VISION */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-indigo-400 text-xs font-black uppercase tracking-[0.3em] mb-6">{t.visionTitle}</h2>
          <p className="text-2xl md:text-3xl font-light leading-relaxed text-slate-200">
            {t.visionText.split(' ').map((word, i) => (
              <span key={i} className={word === "IA" || word === "AI" || word === "humain" || word === "future" ? "text-white font-semibold" : ""}>
                {word}{' '}
              </span>
            ))}
          </p>
          <div className="mt-8 w-20 h-1 bg-gradient-to-r from-indigo-500 to-cyan-400 mx-auto rounded-full"></div>
        </div>
      </section>
      {/* STACK TECHNIQUE */}
      <section id="stack" className="py-24 bg-slate-900/20 px-6 text-left">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-16 text-center">{t.stackTitle}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="p-6 rounded-2xl border border-slate-800 bg-[#0f172a]/50">
              <Brain className="text-indigo-400 mb-6" size={28} />
              <h3 className="text-lg font-bold text-white mb-4">IA & Data</h3>
              <div className="flex flex-wrap gap-4 text-slate-400 text-xs">
                <span className="flex items-center gap-2"><SiPython /> Python</span>
                <span className="flex items-center gap-2 text-orange-500"><SiPytorch /> PyTorch</span>
                <span className="flex items-center gap-2 text-white"><SiR /> R Language</span>
                <span className="flex items-center gap-2 text-blue-400"><SiScikitlearn /> Scikit-learn</span>
              </div>
            </div>
            <div className="p-6 rounded-2xl border border-slate-800 bg-[#0f172a]/50">
              <Database className="text-cyan-400 mb-6" size={28} />
              <h3 className="text-lg font-bold text-white mb-4">Backend & RAG</h3>
              <div className="flex flex-wrap gap-4 text-slate-400 text-xs">
                <span className="flex items-center gap-2 text-teal-400"><SiFastapi /> FastAPI</span>
                <span className="flex items-center gap-2"><SiLangchain /> LangChain</span>
                <span className="flex items-center gap-2"><SiPostgresql /> SQL</span>
                <span className="flex items-center gap-2 text-white"><SiOpenai /> OpenAI API</span>
              </div>
            </div>
            <div className="p-6 rounded-2xl border border-slate-800 bg-[#0f172a]/50">
              <Layout className="text-emerald-400 mb-6" size={28} />
              <h3 className="text-lg font-bold text-white mb-4">Web & Dev</h3>
              <div className="flex flex-wrap gap-4 text-slate-400 text-xs">
                <span className="flex items-center gap-2 text-cyan-400"><SiReact /> React</span>
                <span className="flex items-center gap-2 text-yellow-400"><SiJavascript /> JS</span>
                <span className="flex items-center gap-2 text-blue-400"><SiShopify /> Shopify</span>
                <span className="flex items-center gap-2"><SiGit /> Git</span>
              </div>
            </div>
            <div className="p-6 rounded-2xl border border-slate-800 bg-[#0f172a]/50">
              <Cpu className="text-yellow-400 mb-6" size={28} />
              <h3 className="text-lg font-bold text-white mb-4">IoT & Tools</h3>
              <div className="flex flex-wrap gap-4 text-slate-400 text-xs">
                <span className="flex items-center gap-2 text-teal-500"><SiArduino /> Arduino</span>
                <span className="flex items-center gap-2"><Terminal /> Linux</span>
                <span className="flex items-center gap-2 text-blue-400"><SiDocker /> Docker</span>
                <span className="flex items-center gap-2 text-green-600"><SiLibreofficecalc /> Excel</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EXPÉRIENCES PROFESSIONNELLES */}
      <section className="py-24 px-6 bg-slate-900/10">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-16">
            <Briefcase className="text-indigo-400" size={28} />
            <h2 className="text-3xl font-bold text-white">{t.expTitle}</h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {t.experiences.map((exp, i) => (
              <div key={i} className="bg-slate-900/40 border border-slate-800 p-8 rounded-3xl hover:border-indigo-500/30 transition-all group">
                <div className="flex justify-between items-start mb-8">
                  <div className="h-24 w-24 rounded-full p-3 flex items-center justify-center overflow-hidden transition-all">
                    <img src={exp.logo} alt={exp.company} className="max-h-full max-w-full object-contain rounded-full" />
                  </div>
                  <span className="text-[10px] font-black text-indigo-400/60 uppercase tracking-widest">{exp.role.split('•')[1]}</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-1">{exp.role.split('•')[0]}</h3>
                <p className="text-indigo-400 text-sm font-bold mb-4 uppercase tracking-tighter">{exp.company}</p>
                <p className="text-slate-400 text-sm leading-relaxed mb-8">{exp.desc}</p>
                <div className="flex gap-4 text-slate-500 border-t border-slate-800 pt-6">
                  {exp.tools.map((Tool, idx) => <span key={idx} className="hover:text-white transition-colors">{Tool}</span>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ENTREPRENEURIAT */}
      <section className="py-24 px-6 text-left border-y border-slate-800/50">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-12">
            <Rocket className="text-indigo-400" size={28} />
            <h2 className="text-3xl font-bold text-white">{t.entrepreneurTitle}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {t.entrepreneurProjects.map((ep, i) => (
              <div key={i} className="p-8 rounded-2xl border border-slate-800 bg-slate-900/20 hover:border-indigo-500/30 transition-all flex flex-col">
                <div className="mb-6">{ep.icon}</div>
                <h3 className="text-xl font-bold text-white mb-1">{ep.title}</h3>
                <p className="text-indigo-400 text-xs font-bold mb-4 uppercase tracking-widest">{ep.date}</p>
                <p className="text-slate-400 text-sm leading-relaxed mb-6 flex-grow">{ep.desc}</p>
                <div className="mt-auto pt-6 border-t border-slate-800 flex justify-between items-center">
                  <div className="flex gap-3 text-slate-500">
                    {ep.tech?.map((Icon, idx) => <span key={idx}>{Icon}</span>)}
                  </div>
                  {ep.link ? (
                    <a href={`https://${ep.link}`} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-xs text-white font-bold hover:text-indigo-400">
                      Site <ExternalLink size={14} />
                    </a>
                  ) : (
                    <span className="text-[10px] px-2 py-1 bg-slate-800 rounded text-slate-500 font-bold uppercase tracking-widest">{ep.tag}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJETS ACADÉMIQUES */}
      <section id="projects" className="py-24 bg-slate-900/30 px-6 text-left">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-12">{t.projectsTitle}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {t.projects.map((p, i) => (
              <div key={i} className="flex gap-6 p-6 rounded-2xl border border-slate-800 bg-slate-900/50 hover:border-indigo-500/50 transition-all group">
                <div className="h-14 w-14 rounded-xl bg-slate-800 flex items-center justify-center shrink-0 border border-slate-700 group-hover:scale-110 transition-transform">
                  {React.cloneElement(p.icon, { size: 28 })}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-1">{p.title} <span className="text-slate-500 font-normal text-sm ml-2">({p.date})</span></h3>
                  <p className="text-slate-400 text-sm mb-4 leading-relaxed">{p.desc}</p>
                  <span className="text-[10px] px-2 py-1 bg-slate-800 rounded text-indigo-300 font-bold uppercase tracking-tighter">{p.tag}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FORMATION & SKILLS */}
      <section id="about" className="py-20 px-6 text-left">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
          <div>
            <div className="flex items-center gap-3 mb-8">
              <BookOpen className="text-indigo-400" size={24} />
              <h2 className="text-2xl font-bold text-white">{t.formationTitle}</h2>
            </div>
            <div className="space-y-8 border-l-2 border-slate-800 pl-6">
              {t.formation.map((f, i) => (
                <div key={i} className="relative">
                  <div className={`absolute -left-[31px] top-1 w-4 h-4 rounded-full ${i === 0 ? 'bg-indigo-500' : 'bg-slate-700'}`}></div>
                  <h4 className="font-bold text-white text-lg">{f.degree}</h4>
                  <p className="text-indigo-400 text-sm font-medium">{f.date}</p>
                  <p className="text-slate-400 mt-2 text-sm leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <div className="flex items-center gap-3 mb-8">
              <Star className="text-indigo-400" size={24} />
              <h2 className="text-2xl font-bold text-white">{t.softSkillsTitle}</h2>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {t.skills.map((skill, i) => (
                <div key={i} className="p-4 rounded-xl border border-slate-800 bg-slate-900/50">
                  <h5 className="text-white font-bold text-sm">{skill.title}</h5>
                  <p className="text-slate-500 text-[10px] mt-1 uppercase tracking-wider">{skill.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer id="contact" className="py-24 text-center border-t border-slate-800/50">
        <div className="max-w-7xl mx-auto px-6">
          <h3 className="text-2xl font-black text-white mb-4 uppercase tracking-tighter">Astride Saman</h3>
          <p className="text-slate-500 text-sm mb-10">{t.footerDesc}</p>
          <div className="flex justify-center gap-8 text-sm font-bold text-slate-400 uppercase tracking-widest">
            <a href="mailto:astridesmn@gmail.com" className="hover:text-white underline decoration-indigo-500 underline-offset-8 transition-colors">Email</a>
            <a href="https://linkedin.com/in/astridesaman" target="_blank" rel="noreferrer" className="hover:text-white underline decoration-indigo-500 underline-offset-8 transition-colors">LinkedIn</a>
          </div>
          <p className="mt-20 text-[9px] text-slate-700 uppercase tracking-[0.3em]">Astride Saman • 2026</p>
        </div>
      </footer>
    </div>
  );
};

export default App;