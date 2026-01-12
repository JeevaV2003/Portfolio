import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring, useTransform } from 'framer-motion';
import { FiFileText, FiX, FiChevronDown } from 'react-icons/fi';
import markscard10 from '../assets/documents/10markscard.pdf';
import diplomaMarkscard from '../assets/documents/Diploma_markscard.pdf';
import beMarkscard from '../assets/documents/BE_markscard.pdf';

const education = [
  {
    id: 1,
    degree: 'BE | AI & ML',
    institution: 'East West Institute of Technology',
    score: 'CGPA: 8.05',
    year: '2025',
    file: beMarkscard,
    type: 'pdf'
  },
  {
    id: 2,
    degree: 'Diploma in Mechatronics',
    institution: 'East West Polytechnic',
    score: '86.25%',
    year: '2022',
    file: diplomaMarkscard,
    type: 'pdf'
  },
  {
    id: 3,
    degree: '10th Grade',
    institution: 'St. Philomena’s High School',
    score: '70.88%',
    year: '2019',
    file: markscard10,
    type: 'pdf'
  }
];

const Education = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const containerRef = useRef(null);
  const [containerHeight, setContainerHeight] = useState(0);

  useEffect(() => {
    if (containerRef.current) {
      setContainerHeight(containerRef.current.offsetHeight);
    }
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end end"]
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Generate sine wave path
  const amplitude = 30;
  const frequency = 0.02;
  const points = [];
  for (let y = 0; y <= containerHeight; y += 5) {
    const x = amplitude * Math.sin(frequency * y);
    points.push(`${x + 50},${y}`); // Offset x by 50 to center in 100px wide SVG
  }
  const pathData = `M ${points.join(' L ')}`;

  // Transform for arrow position
  const y = useTransform(scaleY, [0, 1], [0, containerHeight]);
  const x = useTransform(y, (latestY) => amplitude * Math.sin(frequency * latestY));

  const handleViewCertificate = (edu) => {
    if (edu.type === 'pdf') {
      window.open(edu.file, '_blank');
    } else {
      setSelectedImage(edu.file);
    }
  };

  return (
    <section id="education" className="py-20 bg-light dark:bg-dark transition-colors duration-300 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">Education</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
        </motion.div>

        <div ref={containerRef} className="relative min-h-[800px]">
          {/* Sine Wave Container */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[100px] transform -translate-x-1/2 pointer-events-none z-0">
            <svg className="w-full h-full overflow-visible">
              {/* Background Line (Faint) */}
              <path d={pathData} fill="none" stroke="currentColor" strokeOpacity="0.1" strokeWidth="2" />
              
              {/* Animated Red Line */}
              <motion.path 
                d={pathData} 
                fill="none" 
                stroke="#ef4444" // Red color
                strokeWidth="3"
                style={{ pathLength: scaleY }}
              />
            </svg>
            
            {/* Travelling Yellow Arrow */}
            <motion.div 
              style={{ y, x }}
              className="absolute top-0 left-1/2 -ml-3 -mt-3 z-10"
            >
              <div className="text-yellow-400 drop-shadow-lg">
                 <FiChevronDown size={32} strokeWidth={3} />
              </div>
            </motion.div>
          </div>

          <div className="space-y-24 relative z-10">
            {education.map((edu, index) => (
              <motion.div 
                key={edu.id}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, type: "spring", bounce: 0.4 }}
                className={`relative flex flex-col md:flex-row ${index % 2 === 0 ? 'md:flex-row-reverse' : ''} items-center`}
              >
                {/* Content Spacer for Desktop */}
                <div className="hidden md:block md:w-1/2"></div>
                
                {/* Card */}
                <div className="w-full md:w-1/2 pl-16 md:pl-0 md:px-12">
                  <div className={`bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700 hover:shadow-xl transition-all duration-300 group hover:-translate-y-1 ${index % 2 === 0 ? 'md:text-left' : 'md:text-right'}`}>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-primary transition-colors">{edu.degree}</h3>
                    <h4 className="text-lg text-primary font-medium mb-1">{edu.institution}</h4>
                    <div className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-2 md:gap-4 text-sm text-gray-500 dark:text-gray-400 mb-4`}>
                      <span>{edu.year}</span>
                      <span className="hidden md:inline">•</span>
                      <span className="font-semibold text-gray-700 dark:text-gray-300">{edu.score}</span>
                    </div>
                    
                    <div className={`flex ${index % 2 === 0 ? 'md:justify-start' : 'md:justify-end'}`}>
                      <button
                        onClick={() => handleViewCertificate(edu)}
                        className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-primary bg-primary/10 rounded-lg hover:bg-primary/20 transition-colors"
                      >
                        <FiFileText />
                        View Certificate
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              className="relative max-w-4xl max-h-[90vh] w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute -top-12 right-0 text-white hover:text-primary transition-colors"
              >
                <FiX size={32} />
              </button>
              <img 
                src={selectedImage} 
                alt="Certificate" 
                className="w-full h-full object-contain rounded-lg shadow-2xl"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Education;
