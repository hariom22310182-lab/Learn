
import React from 'react';
import { LessonPart } from '../types';

interface LessonCardProps {
  part: LessonPart;
  index: number;
}

const LessonCard: React.FC<LessonCardProps> = ({ part, index }) => {
  return (
    <div className="dark-card rounded-xl overflow-hidden mb-12 flex flex-col md:flex-row shadow-2xl">
      <div className="md:w-1/2 h-80 md:h-auto relative overflow-hidden bg-neutral-900 flex items-center justify-center">
        {part.imageUrl ? (
          <img 
            src={part.imageUrl} 
            alt={part.imagePrompt} 
            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
          />
        ) : (
          <div className="animate-pulse flex flex-col items-center">
             <div className="w-16 h-16 bg-red-900 rounded-full mb-4"></div>
             <p className="text-red-500 marker-font">Drafting cartoon gore...</p>
          </div>
        )}
        <div className="absolute top-4 left-4 bg-red-600 text-white comic-font px-4 py-1 text-2xl -rotate-6 border-2 border-black">
          PHASE {index + 1}
        </div>
      </div>
      
      <div className="md:w-1/2 p-8 flex flex-col justify-center bg-zinc-900">
        <h3 className="text-2xl font-bold mb-4 text-red-400 marker-font">
          The Cold Hard Truth
        </h3>
        <p className="text-lg text-gray-300 mb-6 leading-relaxed italic">
          "{part.explanation}"
        </p>
        
        <div className="speech-bubble mb-4">
          <p className="font-bold text-black italic">
            "{part.humor}"
          </p>
        </div>
      </div>
    </div>
  );
};

export default LessonCard;
