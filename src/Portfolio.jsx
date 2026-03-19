import React, { useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Mail, Github, Linkedin, CheckCircle, Bug, Layout, Database, Server, Code, FileCode, CheckSquare, Phone, Award, GraduationCap, ExternalLink, Terminal } from 'lucide-react';

const Portfolio = () => {
  const [mode, setMode] = useState('dev'); // 'dev' or 'qa'
  const { scrollY } = useScroll();
  
  // Parallax elements
  const y1 = useTransform(scrollY, [0, 1000], [0, 200]);
  const y2 = useTransform(scrollY, [0, 1000], [0, -100]);

  // Theme Config for dynamic colors
  const theme = {
    dev: {
      text: 'text-[#3b82f6]',
      bgExact: 'bg-[#3b82f6]',
      bgAlpha: 'bg-[#3b82f6]/10',
      border: 'border-[#3b82f6]/30',
      borderHover: 'hover:border-[#3b82f6]/50',
      shadow: 'shadow-[0_0_15px_rgba(59,130,246,0.3)]',
      shadowBtn: 'group-hover:shadow-[0_0_30px_rgba(59,130,246,0.5)]',
      selection: 'selection:bg-[#3b82f6] selection:text-white',
      footerIconHover: 'hover:text-[#3b82f6]',
    },
    qa: {
      text: 'text-[#10b981]',
      bgExact: 'bg-[#10b981]',
      bgAlpha: 'bg-[#10b981]/10',
      border: 'border-[#10b981]/30',
      borderHover: 'hover:border-[#10b981]/50',
      shadow: 'shadow-[0_0_15px_rgba(16,185,129,0.3)]',
      shadowBtn: 'group-hover:shadow-[0_0_30px_rgba(16,185,129,0.5)]',
      selection: 'selection:bg-[#10b981] selection:text-white',
      footerIconHover: 'hover:text-[#10b981]',
    }
  };
  const t = theme[mode];

  const devSkills = [
    { name: 'React & JS', icon: <Code size={20} /> },
    { name: 'PHP & MySQL', icon: <Database size={20} /> },
    { name: 'Python', icon: <FileCode size={20} /> },
    { name: 'Docker & AWS', icon: <Server size={20} /> },
    { name: 'Network Architecture', icon: <Server size={20} /> },
    { name: 'System Engineering', icon: <Layout size={20} /> },
    { name: 'Agile & SDLC', icon: <CheckSquare size={20} /> },
    { name: 'Operating Systems', icon: <Database size={20} /> }
  ];

  const qaSkills = [
    { name: 'Manual Testing', icon: <CheckCircle size={20} /> },
    { name: 'STLC', icon: <CheckSquare size={20} /> },
    { name: 'Regression', icon: <Bug size={20} /> },
    { name: 'Software testing', icon: <Bug size={20} /> },
    { name: 'QA Testing', icon: <CheckCircle size={20} /> },
    { name: 'UI Audit', icon: <Layout size={20} /> },
  ];

  const currentSkills = mode === 'dev' ? devSkills : qaSkills;

  // Training & Credentials
  const devCredentials = [
    {
      title: 'The Bits and Bytes of Computer Networking',
      issuer: 'Google • Nov 2022',
      desc: 'Mastery in network architecture, protocols, and cloud-based communication systems.',
      link: 'https://www.coursera.org/account/accomplishments/verify/HBCXU2DWPZEQ'
    },
    {
      title: 'Introduction to Software Engineering',
      issuer: 'IBM • Nov 2023',
      desc: 'Robust software design, agile methodologies, and scalable systems engineering.',
      link: 'https://www.coursera.org/account/accomplishments/verify/Z8C88GW78TSK'
    },
    {
      title: 'Intro to Operating Systems 2',
      issuer: 'Codio • Jul 2023',
      desc: 'Advanced operating system concepts, memory management, and process scheduling.',
      link: 'https://www.coursera.org/account/accomplishments/verify/6DK6A3LBWYM2'
    }
  ];

  const qaCredentials = [
    {
      title: 'Summer Training: HMS',
      issuer: 'Lovely Professional University',
      desc: 'Hands-on training focusing on Software Testing Life Cycle (STLC), drafting test cases, and rigorous manual testing for the Hospital Management System.',
      link: '#'
    }
  ];

  const education = [
    { 
      degree: 'B.Tech Computer Science and Engineering', 
      institution: 'Lovely Professional University', 
      location: 'Jalandhar, Punjab',
      year: '2021 – 2025',
      score: 'CGPA: 6.95' 
    },
    { 
      degree: '12th with Maths', 
      institution: 'Shemushi Vidyapeeth, Reoti', 
      location: 'Ballia, Uttar Pradesh',
      year: '2020 – 2021',
      score: 'Percentage: 68.80%' 
    }
  ];
  
  const heroBadge = mode === 'dev' ? 'Digital Builder' : 'Quality Guardian';
  const heroSubtext = mode === 'dev' 
    ? 'Full-Stack Developer building resilient, high-performance digital experiences.'
    : 'Quality Assurance Specialist ensuring flawless operation and bug-free code.';
  
  const footerCTA = mode === 'dev'
    ? 'Available for exciting full-stack opportunities.'
    : 'Available for rigorous software testing roles.';

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 50 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <div className={`relative min-h-screen bg-[#020617] text-white overflow-hidden font-sans ${t.selection} transition-colors duration-500`}>
      {/* Background Parallax Elements */}
      <motion.div style={{ y: y1 }} className={`absolute top-20 left-10 w-64 h-64 ${t.bgExact} rounded-full mix-blend-screen filter blur-[100px] opacity-20 pointer-events-none transition-colors duration-700`} />
      <motion.div style={{ y: y2 }} className={`absolute top-1/3 right-10 w-96 h-96 ${mode === 'dev' ? 'bg-[#10b981]' : 'bg-[#3b82f6]'} rounded-full mix-blend-screen filter blur-[120px] opacity-10 pointer-events-none transition-colors duration-700`} />
      
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      {/* Main Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 py-20">
        
        {/* Header Section */}
        <motion.header 
          variants={container}
          initial="hidden"
          animate="show"
          className="text-center pt-20 pb-16 min-h-[300px]"
        >
          <motion.div variants={item} className={`inline-block mb-4 px-4 py-1.5 rounded-full border ${t.border} ${t.bgAlpha} ${t.text} text-sm font-medium tracking-wide ${t.shadow} transition-colors duration-500`}>
            {heroBadge}
          </motion.div>
          <motion.h1 variants={item} className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-200 to-gray-500">
            Naveen Singh
          </motion.h1>
          <AnimatePresence mode="wait">
            <motion.p 
              key={mode}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto font-light leading-relaxed"
            >
              {heroSubtext}
            </motion.p>
          </AnimatePresence>
        </motion.header>

        {/* Filter System - Glassmorphism */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex justify-center mb-16"
        >
          <div className="flex p-1 backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl shadow-xl">
            <button
              onClick={() => setMode('dev')}
              className={`px-8 py-3 rounded-xl text-sm font-semibold transition-all duration-300 ${
                mode === 'dev' 
                  ? `bg-[#3b82f6] text-white shadow-[0_0_20px_rgba(59,130,246,0.5)]` 
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              Dev Mode
            </button>
            <button
              onClick={() => setMode('qa')}
              className={`px-8 py-3 rounded-xl text-sm font-semibold transition-all duration-300 ${
                mode === 'qa' 
                  ? `bg-[#10b981] text-white shadow-[0_0_20px_rgba(16,185,129,0.5)]` 
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              QA Mode
            </button>
          </div>
        </motion.div>

        {/* Interactive Terminal Center */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-32 w-full max-w-4xl mx-auto"
        >
          <div className="rounded-xl overflow-hidden bg-[#0d1117] border border-white/10 shadow-2xl">
            {/* Terminal Header */}
            <div className="flex items-center px-4 py-3 bg-[#161b22] border-b border-white/5">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
              </div>
              <div className="mx-auto text-xs text-gray-500 font-mono flex items-center gap-2">
                <Terminal size={14} /> 
                nav_singh@{mode === 'dev' ? 'dev_env' : 'qa_pipeline'} ~ %
              </div>
            </div>
            
            {/* Terminal Body */}
            <div className="p-6 font-mono text-sm leading-relaxed overflow-x-auto min-h-[220px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={mode}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  transition={{ duration: 0.3 }}
                >
                  {mode === 'dev' ? (
                    <>
                      <div className="text-gray-400 mb-2">$ whoami</div>
                      <div className="text-[#3b82f6] mb-4">▸ Naveen Singh • B.Tech CSE (2021-2025)</div>
                      
                      <div className="text-gray-400 mb-2">$ cat bio.txt</div>
                      <div className="text-gray-300 mb-4 whitespace-pre-wrap">
                        I am a highly motivated Full-Stack Developer leveraging cloud-native architectures to map complex data into seamless user experiences. Passionate about efficient algorithms, backend pipelines, and pixel-perfect UIs.
                      </div>

                      <div className="text-gray-400 mb-2">$ git status</div>
                      <div className="text-green-400">On branch main</div>
                      <div className="text-green-400">Your branch is up to date with 'origin/main'.</div>
                      <div className="text-gray-500 mt-1">nothing to commit, working tree clean</div>
                    </>
                  ) : (
                    <>
                      <div className="text-gray-400 mb-2">$ npm run test:all</div>
                      <div className="text-gray-300 mb-4 ml-2">
                        <span className="text-[#10b981] mr-3 font-semibold">PASS</span> src/tests/automation.test.js
                        <br />
                        <span className="text-[#10b981] mr-3 font-semibold">PASS</span> src/tests/regression.test.js
                        <br />
                        <span className="text-[#10b981] mr-3 font-semibold">PASS</span> src/tests/ui_audit.test.js
                      </div>
                      
                      <div className="text-gray-400 mb-2">$ npx jest --coverage</div>
                      <div className="text-gray-300 mb-5 whitespace-pre-wrap ml-2">
----------------------|---------|----------|---------|---------|
File                  | % Stmts | % Branch | % Funcs | % Lines |
----------------------|---------|----------|---------|---------|
All files             |   98.45 |    96.12 |     100 |    99.1 |
----------------------|---------|----------|---------|---------|
                      </div>

                      <div className="text-[#10b981] flex items-center gap-2">
                        <CheckCircle size={14} /> All 324 automated tests passed successfully!
                      </div>
                    </>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>

        {/* Projects Display */}
        <div className="min-h-[400px]">
          <AnimatePresence mode="wait">
            {mode === 'dev' ? (
              <motion.div 
                key="dev"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                whileHover={{ y: -10 }} 
                className={`group relative overflow-hidden rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm p-8 md:p-12 hover:border-[#3b82f6]/50 transition-colors cursor-pointer`}
              >
                <div className={`absolute top-0 right-0 w-64 h-64 bg-[#3b82f6] rounded-full mix-blend-overlay filter blur-[100px] opacity-0 group-hover:opacity-40 transition-opacity duration-700 pointer-events-none`} />
                
                <div className="relative z-10 flex flex-col md:flex-row gap-12 items-center">
                  <div className="flex-1">
                    <h3 className="text-3xl font-bold mb-4 text-white">Lexicon Real Estate</h3>
                    <p className="text-gray-400 text-lg mb-6 leading-relaxed">
                      A sophisticated Full-Stack PHP & WordPress solution. Emphasizing the creation of custom templates and the technical complexity of building a bespoke plugin for dynamic property management and advanced filtering.
                    </p>
                    <div className="flex flex-wrap gap-3">
                      {['PHP', 'WordPress', 'MySQL', 'JavaScript'].map((tech) => (
                        <span key={tech} className={`px-4 py-2 rounded-lg bg-[#3b82f6]/10 text-[#3b82f6] border border-[#3b82f6]/30 text-sm font-medium shadow-[0_0_10px_rgba(59,130,246,0.1)] transition-colors duration-500`}>
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="w-full md:w-1/3 flex justify-center">
                    <div className={`w-48 h-48 rounded-2xl bg-gradient-to-br from-[#3b82f6]/20 to-transparent border border-[#3b82f6]/30 flex items-center justify-center p-6 shadow-[0_0_30px_rgba(59,130,246,0.15)] relative overflow-hidden transition-colors duration-500`}>
                      <Layout size={80} className="text-[#3b82f6] opacity-80" />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#020617] to-transparent opacity-50" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div 
                key="qa"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                whileHover={{ y: -10 }} 
                className={`group relative overflow-hidden rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm p-8 md:p-12 hover:border-[#10b981]/50 transition-colors cursor-pointer`}
              >
                <div className={`absolute top-0 left-0 w-64 h-64 bg-[#10b981] rounded-full mix-blend-overlay filter blur-[100px] opacity-0 group-hover:opacity-40 transition-opacity duration-700 pointer-events-none`} />
                
                <div className="relative z-10 flex flex-col md:flex-row-reverse gap-12 items-center">
                  <div className="flex-1">
                    <h3 className="text-3xl font-bold mb-4 text-white">Sanjeevani HMS</h3>
                    <p className="text-gray-400 text-lg mb-6 leading-relaxed">
                      A comprehensive "Quality Assurance Deep-Dive". Ensuring flawless operation through rigorous testing protocols. Demonstrating a deep commitment to bug-free, resilient code in critical healthcare infrastructure.
                    </p>
                    <div className="flex flex-wrap gap-4 mb-4">
                      <div className="flex items-center gap-2 text-gray-300 bg-white/5 px-4 py-2 rounded-lg border border-white/10 shadow-[0_0_10px_rgba(16,185,129,0.05)]">
                        <CheckCircle className="text-[#10b981]" size={18} />
                        <span className="text-sm font-medium">Functional Testing</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-300 bg-white/5 px-4 py-2 rounded-lg border border-white/10 shadow-[0_0_10px_rgba(16,185,129,0.05)]">
                        <Bug className="text-[#10b981]" size={18} />
                        <span className="text-sm font-medium">Regression Testing</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-300 bg-white/5 px-4 py-2 rounded-lg border border-white/10 shadow-[0_0_10px_rgba(16,185,129,0.05)]">
                        <Layout className="text-[#10b981]" size={18} />
                        <span className="text-sm font-medium">UI Verification</span>
                      </div>
                    </div>
                  </div>
                  <div className="w-full md:w-1/3 flex justify-center">
                    <div className={`w-48 h-48 rounded-2xl bg-gradient-to-br from-[#10b981]/20 to-transparent border border-[#10b981]/30 flex items-center justify-center p-6 shadow-[0_0_30px_rgba(16,185,129,0.15)] relative overflow-hidden transition-colors duration-500`}>
                      <CheckCircle size={80} className="text-[#10b981] opacity-80" />
                      <div className="absolute inset-0 bg-gradient-to-b from-[#020617] to-transparent opacity-50" />
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Training & Credentials & Education */}
        <div className="mt-32 grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Credentials */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <h4 className="text-2xl font-bold mb-8 text-white/90 flex items-center gap-3">
              <Award className={t.text} />
              <AnimatePresence mode="wait">
                <motion.span
                  key={mode}
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 5 }}
                >
                  {mode === 'dev' ? 'Certifications' : 'Training & QA Focus'}
                </motion.span>
              </AnimatePresence>
            </h4>
            
            <AnimatePresence mode="wait">
              <motion.div
                key={mode}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                {(mode === 'dev' ? devCredentials : qaCredentials).map((cred, i) => (
                  <motion.div 
                    key={cred.title}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    whileHover={{ scale: 1.02, x: 10 }}
                    className={`p-6 rounded-2xl bg-white/5 border border-white/10 ${t.borderHover} transition-all duration-300 group`}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h5 className="text-xl font-bold text-white">{cred.title}</h5>
                      {cred.link && cred.link !== '#' && (
                        <a href={cred.link} target="_blank" rel="noopener noreferrer" className={`text-gray-400 ${t.footerIconHover} transition-colors`}>
                          <ExternalLink size={20} />
                        </a>
                      )}
                    </div>
                    <span className={`text-sm font-semibold ${t.text} mb-3 block`}>{cred.issuer}</span>
                    <p className="text-gray-400 leading-relaxed text-sm">
                      {cred.desc}
                    </p>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* Education Snapshot */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <h4 className="text-2xl font-bold mb-8 text-white/90 flex items-center gap-3">
              <GraduationCap className={t.text} />
              Education Snapshot
            </h4>
            <div className="space-y-6">
              {education.map((edu, i) => (
                <motion.div 
                  key={edu.degree}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ scale: 1.02, x: -10 }}
                  className={`p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-white/30 transition-all duration-300`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <h5 className="text-xl font-bold text-white">{edu.degree}</h5>
                    <span className="text-sm font-medium text-gray-500 whitespace-nowrap ml-4">{edu.year}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 text-gray-400 text-sm">
                    <div className="flex flex-col">
                      <span className="font-medium">{edu.institution}</span>
                      <span className="text-gray-500 text-xs mt-1">{edu.location}</span>
                    </div>
                    <span className={`px-4 py-1.5 rounded-full ${t.bgAlpha} ${t.text} font-bold border ${t.border} self-start sm:self-auto`}>
                      {edu.score}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

        </div>

        {/* Technical Stack */}
        <motion.div 
          className="mt-32 min-h-[300px]"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <AnimatePresence mode="wait">
            <motion.h4 
              key={mode}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.3 }}
              className="text-center text-2xl font-bold mb-12 text-white/90"
            >
              {mode === 'dev' ? 'Development Toolbox' : 'Testing Methodologies'}
            </motion.h4>
          </AnimatePresence>
          <AnimatePresence mode="wait">
            <motion.div 
              key={mode}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3, staggerChildren: 0.05 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-6"
            >
              {currentSkills.map((skill, index) => (
                <motion.div 
                  key={skill.name}
                  initial={{ opacity: 0, scale: 0.8, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ 
                    type: "spring", 
                    stiffness: 100, 
                    damping: 10, 
                    delay: index * 0.05 
                  }}
                  whileHover={{ scale: 1.05, y: -8 }}
                  whileTap={{ scale: 0.95 }}
                  className={`flex items-center justify-center gap-3 p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-colors duration-300 group cursor-pointer`}
                >
                  <div className={`text-gray-400 ${t.footerIconHover} transition-colors`}>
                    {skill.icon}
                  </div>
                  <span className={`text-gray-300 font-medium group-hover:text-white transition-colors`}>
                    {skill.name}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </motion.div>

      </div>

      {/* Footer / Contact */}
      <motion.footer 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative z-10 border-t border-white/10 mt-32 bg-black/50 backdrop-blur-lg"
      >
        <div className="max-w-6xl mx-auto px-6 py-16 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-center md:text-left">
            <h2 className="text-3xl font-bold text-white mb-2">Let's Build Something.</h2>
            <AnimatePresence mode="wait">
              <motion.p 
                key={mode}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.3 }}
                className="text-gray-400 min-h-[24px]"
              >
                {footerCTA}
              </motion.p>
            </AnimatePresence>
          </div>
          
          <div className="flex flex-col items-center md:items-end gap-6">
            <a 
              href="mailto:ns7767575@gmail.com"
              className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white text-[#020617] font-bold text-lg hover:bg-gray-200 transition-colors"
            >
              <Mail size={24} />
              ns7767575@gmail.com
              <span className={`absolute inset-0 rounded-full shadow-[0_0_20px_rgba(255,255,255,0.3)] ${t.shadowBtn} transition-shadow pointer-events-none`} />
            </a>
            
            <div className="flex gap-6 items-center flex-wrap justify-center md:justify-end mt-4 md:mt-0">
              <a href="tel:+918881491575" className={`text-gray-400 ${t.footerIconHover} transition-colors flex items-center gap-2 mr-2`}>
                <Phone size={20} />
                <span className="font-medium tracking-wide">+91-8881491575</span>
              </a>
              <a href="https://github.com/ns77888" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                <Github size={24} />
                <span className="sr-only">GitHub</span>
              </a>
              <a href="https://www.linkedin.com/in/ns7767575/" target="_blank" rel="noopener noreferrer" className={`text-gray-400 ${t.footerIconHover} transition-colors`}>
                <Linkedin size={24} />
                <span className="sr-only">LinkedIn</span>
              </a>
            </div>
          </div>
        </div>
      </motion.footer>
    </div>
  );
};

export default Portfolio;
