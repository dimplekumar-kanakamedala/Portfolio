import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function HoverPortfolio() {
  const pagesOrder = ['home', 'projects', 'about', 'contact'];
  const [activePage, setActivePage] = useState('home');
  const [openProject, setOpenProject] = useState(null);
  const announcerRef = useRef(null);

  const projects = [
    { id: 'kride', title: 'K Ride Sharing System', tags: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'], blurb: 'A web-based ride-sharing application developed for my academic project. It allows users to offer and book rides, with integrated PHP and MySQL backend for managing rides, user authentication, and data storage.' },
    { id: 'library', title: 'Library Management System', tags: ['PHP', 'MySQL'], blurb: 'An academic project designed to manage books, student data, and borrowing records efficiently. Built using PHP and MySQL for backend operations.' },
    { id: 'mlfq', title: 'CPU Scheduling (MLFQ)', tags: ['JavaScript', 'Visualization'], blurb: 'A visual simulation of the Multi-Level Feedback Queue CPU scheduling algorithm implemented for my Operating Systems course project.' },
    { id: 'portfolio', title: 'Personal Portfolio Website', tags: ['React', 'Tailwind CSS', 'Framer Motion'], blurb: 'This is my personal portfolio website that showcases my academic projects, skills, and journey as a Computer Science student at SRM University. It includes smooth page transitions, hover-based navigation, and a responsive design.' }
  ];

  function showPage(id) {
    setActivePage(id);
    if (announcerRef.current) announcerRef.current.textContent = `${id} page opened`;
  }

  const pageVariants = {
    initial: { opacity: 0, y: 12 },
    enter: { opacity: 1, y: 0, transition: { duration: 0.5 } },
    exit: { opacity: 0, y: -8, transition: { duration: 0.3 } }
  };

  const overlayVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
    exit: { opacity: 0, y: 10, transition: { duration: 0.2 } }
  };

  return (
    <div className=\"min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 text-slate-100 flex flex-col\">
      <div ref={announcerRef} aria-live=\"polite\" className=\"sr-only\" />

      <header className=\"flex items-center justify-between px-6 py-4 z-30\">
        <div className=\"text-lg font-semibold tracking-tight\">Kanakamedala Dimple Kumar — Student Portfolio</div>
        <nav className=\"flex gap-3\">
          {pagesOrder.map((p) => (
            <button key={p} onClick={() => showPage(p)}
              className={\`px-3 py-2 rounded-lg transition-transform \${activePage === p ? 'bg-white/10 -translate-y-1' : 'hover:-translate-y-1 hover:bg-white/5'}\`}> {p.charAt(0).toUpperCase() + p.slice(1)} </button>
          ))}
        </nav>
      </header>

      <main className=\"flex-1 relative overflow-hidden p-6 md:p-10\">
        <AnimatePresence mode=\"wait\" initial={false}>
          {activePage === 'home' && (
            <motion.section key=\"home\" variants={pageVariants} initial=\"initial\" animate=\"enter\" exit=\"exit\" className=\"absolute inset-0 grid place-items-center\">
              <div className=\"text-center max-w-2xl\">
                <h1 className=\"text-5xl font-bold\">Hi, I'm Kanakamedala Dimple Kumar</h1>
                <p className=\"mt-4 text-slate-300 text-lg\">I'm a student currently pursuing my 3rd year of Computer Science and Engineering at SRM University, Andhra Pradesh. I enjoy building academic and creative projects that challenge me to think critically and innovate.</p>
                <div className=\"mt-6 flex justify-center gap-4\">
                  <button onClick={() => showPage('projects')} className=\"px-5 py-2 rounded-md bg-gradient-to-r from-purple-600 to-indigo-600 shadow-md\">View My Projects</button>
                  <a href=\"https://github.com/dimplekumar-kanakamedala\" target=\"_blank\" rel=\"noopener noreferrer\" className=\"px-5 py-2 rounded-md border border-white/10\">GitHub</a>
                </div>
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
