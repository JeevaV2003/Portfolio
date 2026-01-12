import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const projects = [
  {
    id: 1,
    title: 'Thyroid Disorder Prognosis',
    category: ['ML', 'Python'],
    tech: 'Python, RandomForest, pandas, matplotlib, numpy',
    github: 'https://github.com/JeevaV2003/thyroid-disorder-Prognosis',
    summary: 'ML model predicting thyroid disorders using clinical data; identified key indicators (TT4, T3, T4, FTI).',
    color: 'from-blue-400 to-indigo-500'
  },
  {
    id: 2,
    title: 'Violence Detection System',
    category: ['CV', 'Python', 'Deep Learning'],
    tech: 'Python, TensorFlow/Keras, VGG16, OpenCV',
    github: 'https://github.com/JeevaV2003/Violence-Detection-System',
    summary: 'Real-time violence detection using VGG16 model trained on 350+ clips; alerts via notifications, email & Telegram bot.',
    color: 'from-red-400 to-pink-500'
  },
  {
    id: 3,
    title: 'Expense Tracker Application',
    category: ['React', 'Web Dev'],
    tech: 'ReactJS, Vite, JavaScript, Tailwind CSS, Chart.js, LocalStorage, EmailJS',
    github: 'https://github.com/JeevaV2003/Expense-Tracker.git',
    summary: 'Responsive expense tracking app with CRUD operations, charts, and data persistence via LocalStorage.',
    color: 'from-green-400 to-teal-500'
  },
  {
    id: 4,
    title: 'JobFolio',
    category: ['React', 'Web Dev'],
    tech: 'ReactJS, JavaScript, Tailwind CSS, PDF Export, Framer Motion',
    github: 'https://github.com/JeevaV2003/JobFolio.git',
    summary: 'Resume builder with live preview, PDF export, and premium "Deep Navy & Gold" UI.',
    color: 'from-slate-700 to-yellow-600'
  },
  {
    id: 5,
    title: 'Role-Based User Management',
    category: ['Full-stack', 'Django', 'React'],
    tech: 'Django REST Framework, MySQL, ReactJS, Bootstrap, Axios, Vite',
    github: 'https://github.com/JeevaV2003/User-Management-sys.git',
    summary: 'Role-based system for Admin/Student users with secure operations and MySQL integration.',
    color: 'from-purple-500 to-indigo-600'
  },
  {
    id: 6,
    title: 'Modern Calculator',
    category: ['Web Dev', 'Utilities'],
    tech: 'HTML, CSS, JavaScript, Tailwind CSS',
    github: 'https://github.com/JeevaV2003/Modern-Calculator.git',
    summary: 'Sleek dark-themed calculator with real-time operations, history, and keyboard support.',
    color: 'from-gray-700 to-gray-900'
  },
  {
    id: 7,
    title: 'BMI Calculator',
    category: ['Web Dev', 'Health'],
    tech: 'HTML, CSS, JavaScript, Tailwind CSS',
    github: 'https://github.com/JeevaV2003/BMI-Calculator.git',
    summary: 'Real-time BMI assessment with risk analysis and modern card-based UI.',
    color: 'from-cyan-400 to-blue-500'
  },
  {
    id: 8,
    title: 'Temperature Converter',
    category: ['Web Dev', 'Utilities'],
    tech: 'HTML, CSS, JavaScript, Tailwind CSS',
    github: 'https://github.com/JeevaV2003/Temperature-Converter.git',
    summary: 'Responsive converter for Celsius, Fahrenheit, and Kelvin scales with glassmorphism UI.',
    color: 'from-orange-400 to-red-500'
  },
  {
    id: 9,
    title: 'Favs App',
    category: ['Full-stack', 'TypeScript'],
    tech: 'TypeScript, Express.js, Prisma, MySQL, JWT, Zod, ReactJS',
    github: 'https://github.com/JeevaV2003/JeevaV2003--Favorite-Movies--TV-Shows-.git',
    summary: 'Full-stack movie/TV show manager with authentication, CRUD, and infinite scroll.',
    color: 'from-violet-500 to-fuchsia-600'
  },
  {
    id: 10,
    title: 'Library Management System',
    category: ['Full-stack', 'PHP'],
    tech: 'PHP, MySQL, HTML, CSS, JavaScript, phpMyAdmin',
    github: 'https://github.com/JeevaV2003/Online-Library-Management-System.git',
    summary: 'Library system with separate user/admin panels for managing books and records.',
    color: 'from-emerald-500 to-green-600'
  },
  {
    id: 11,
    title: 'Mini CRM System',
    category: ['Full-stack', 'Node.js'],
    tech: 'Node.js, Express.js, MongoDB, HTML, CSS, JavaScript',
    github: 'https://github.com/JeevaV2003/mini_crm_system.git',
    summary: 'CRM dashboard for tracking company profiles with a scalable architecture.',
    color: 'from-amber-400 to-orange-500'
  },
  {
    id: 12,
    title: 'Project Management System',
    category: ['Full-stack', 'Django', 'React'],
    tech: 'Django REST Framework, React.js, MySQL, Tailwind CSS',
    github: 'https://github.com/JeevaV2003/Project-Management-System.git',
    summary: 'Comprehensive full-stack project management system with role-based access control, digital wallet, and visual analytics.',
    color: 'from-sky-500 to-blue-600'
  }
];

const Projects = () => {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Full-stack', 'React', 'Python', 'Web Dev'];

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.category.includes(filter));

  return (
    <section id="projects" className="py-20 bg-light dark:bg-dark transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">Featured Projects</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full mb-8"></div>
          
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  filter === cat 
                    ? 'bg-primary text-white shadow-lg shadow-primary/30' 
                    : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={project.id}
                className="bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-xl border border-gray-100 dark:border-gray-800 hover:shadow-2xl transition-shadow duration-300 flex flex-col"
              >
                <div className={`h-48 bg-gradient-to-br ${project.color} flex items-center justify-center p-6`}>
                  <h3 className="text-2xl font-bold text-white text-center">{project.title}</h3>
                </div>
                
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.category.map(cat => (
                      <span key={cat} className="text-xs font-semibold px-2 py-1 bg-gray-100 dark:bg-gray-800 text-primary rounded-md">
                        {cat}
                      </span>
                    ))}
                  </div>
                  
                  <p className="text-gray-600 dark:text-gray-300 mb-4 flex-1">
                    {project.summary}
                  </p>
                  
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-1">Tech Stack:</h4>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{project.tech}</p>
                  </div>
                  
                  <div className="flex gap-4 mt-auto">
                    <a 
                      href={project.github} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-primary transition-colors"
                    >
                      <FaGithub size={20} />
                      <span>Code</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
