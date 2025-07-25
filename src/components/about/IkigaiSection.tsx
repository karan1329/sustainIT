import React from 'react';
import { motion } from 'framer-motion';
import IkigaiDiagram from '../../assets/IkigaiDiagram.svg'

// const IkigaiDiagram = () => (
//   <svg className="w-full max-w-3xl mx-auto" viewBox="0 0 800 800" fill="none" xmlns="http://www.w3.org/2000/svg">
//     {/* Curved text paths */}
//     <defs>
//       <path id="topArc" d="M 200 300 A 200 200 0 0 1 600 300" />
//       <path id="rightArc" d="M 500 300 A 200 200 0 0 1 500 700" />
//       <path id="leftArc" d="M 300 300 A 200 200 0 0 0 300 700" />
//       <path id="bottomArc" d="M 200 500 A 200 200 0 0 0 600 500" />
//     </defs>

//     {/* Outer circles with gradient strokes */}
//     <circle 
//       cx="400" 
//       cy="300" 
//       r="200" 
//       stroke="url(#greenGradient)" 
//       strokeWidth="1.5" 
//       className="opacity-30" 
//     />
//     <circle 
//       cx="300" 
//       cy="500" 
//       r="200" 
//       stroke="url(#greenGradient)" 
//       strokeWidth="1.5" 
//       className="opacity-30" 
//     />
//     <circle 
//       cx="500" 
//       cy="500" 
//       r="200" 
//       stroke="url(#greenGradient)" 
//       strokeWidth="1.5" 
//       className="opacity-30" 
//     />
//     <circle 
//       cx="400" 
//       cy="400" 
//       r="200" 
//       stroke="url(#greenGradient)" 
//       strokeWidth="1.5" 
//       className="opacity-30" 
//     />

//     {/* Gradient definition */}
//     <defs>
//       <linearGradient id="greenGradient" x1="0%" y1="0%" x2="100%" y2="100%">
//         <stop offset="0%" stopColor="#28A462" stopOpacity="0.4" />
//         <stop offset="100%" stopColor="#28A462" stopOpacity="0.1" />
//       </linearGradient>
//     </defs>

//     {/* Curved text */}
//     <text className="fill-white text-sm" fontSize="14">
//       <textPath href="#topArc" startOffset="25%" textAnchor="middle">
//         What we love
//       </textPath>
//     </text>
//     <text className="fill-white text-sm" fontSize="14">
//       <textPath href="#rightArc" startOffset="25%" textAnchor="middle">
//         What the world needs
//       </textPath>
//     </text>
//     <text className="fill-white text-sm" fontSize="14">
//       <textPath href="#leftArc" startOffset="25%" textAnchor="middle">
//         What we're great at
//       </textPath>
//     </text>
//     <text className="fill-white text-sm" fontSize="14">
//       <textPath href="#bottomArc" startOffset="25%" textAnchor="middle">
//         What we can be paid for
//       </textPath>
//     </text>

//     {/* Center text */}
//     <text x="400" y="400" fill="#28A462" fontSize="16" textAnchor="middle">
//       Ikigai Lens
//     </text>

//     {/* Section labels */}
//     <text x="400" y="280" fill="white" fontSize="14" textAnchor="middle">
//       Protecting orgs & planet,
//     </text>
//     <text x="400" y="300" fill="white" fontSize="14" textAnchor="middle">
//       Actionable insight from data.
//     </text>

//     <text x="500" y="380" fill="white" fontSize="14" textAnchor="middle">
//       Trustworthy, climate-
//     </text>
//     <text x="500" y="400" fill="white" fontSize="14" textAnchor="middle">
//       positive digital
//     </text>
//     <text x="500" y="420" fill="white" fontSize="14" textAnchor="middle">
//       progress
//     </text>

//     <text x="300" y="380" fill="white" fontSize="14" textAnchor="middle">
//       Deep GRC, GreenOps, AI
//     </text>
//     <text x="300" y="400" fill="white" fontSize="14" textAnchor="middle">
//       Security
//     </text>

//     <text x="400" y="580" fill="white" fontSize="14" textAnchor="middle">
//       Slash cyber-risk & IT emissions,
//     </text>
//     <text x="400" y="600" fill="white" fontSize="14" textAnchor="middle">
//       Secure-by-Design,
//     </text>
//     <text x="400" y="620" fill="white" fontSize="14" textAnchor="middle">
//       SustainIT analytics, Advisory.
//     </text>

//     {/* Intersection labels */}
//     <text x="400" y="350" fill="white" fontSize="16" textAnchor="middle">Passion</text>
//     <text x="450" y="450" fill="white" fontSize="16" textAnchor="middle">Mission</text>
//     <text x="350" y="450" fill="white" fontSize="16" textAnchor="middle">Vocation</text>
//     <text x="400" y="550" fill="white" fontSize="16" textAnchor="middle">Profession</text>
//   </svg>
// );

const IkigaiSection: React.FC = () => {
  return (
    <div className="relative bg-[#1C1C1C] py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold mb-4">Birchlogic's Ikigai</h2>
          <p className="text-xl text-gray-400">
            The Reason We Exist at the Crossroads of<br />
            Cybersecurity × Sustainability
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="mb-20 flex justify-center"
        >
          <img src={IkigaiDiagram} alt='Ikigai Diagram' className='h-100'></img>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center text-2xl text-[#28A462] max-w-5xl mx-auto"
          style={{
            fontFamily: 'Clash Grotesk'
          }}
        >
          To safeguard the digital future while regenerating the planet—delivering secure, low-carbon technology that lets organisations grow responsibly.
        </motion.p>
      </div>
    </div>
  );
};

export default IkigaiSection; 