
import React, { useState, useCallback } from 'react';
import { generateDarkLesson, generateCartoonImage } from './services/geminiService';
import { FullLesson } from './types';
import LessonCard from './components/LessonCard';

const App: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [loading, setLoading] = useState(false);
  const [lesson, setLesson] = useState<FullLesson | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleLearn = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;

    setLoading(true);
    setError(null);
    setLesson(null);

    try {
      const result = await generateDarkLesson(topic);
      setLesson(result);

      // Trigger image generation for each part sequentially to avoid overload
      const updatedParts = [...result.parts];
      for (let i = 0; i < updatedParts.length; i++) {
        const url = await generateCartoonImage(updatedParts[i].imagePrompt);
        updatedParts[i].imageUrl = url;
        setLesson(prev => prev ? { ...prev, parts: [...updatedParts] } : null);
      }
    } catch (err: any) {
      console.error(err);
      setError("The universe refused to explain this. Probably because it's meaningless. (Or an API error)");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-gray-100 pb-20">
      {/* Header */}
      <header className="py-12 px-4 text-center border-b-4 border-red-900 bg-zinc-900 shadow-2xl mb-12">
        <h1 className="text-6xl md:text-8xl comic-font text-red-600 mb-4 tracking-tighter uppercase drop-shadow-[0_5px_0px_rgba(255,255,255,0.2)]">
          Cynical Academy
        </h1>
        <p className="text-xl marker-font text-gray-400">
          Learn anything. Regret everything.
        </p>
      </header>

      <main className="max-w-5xl mx-auto px-6">
        {/* Search Section */}
        <section className="mb-16">
          <form onSubmit={handleLearn} className="flex flex-col md:flex-row gap-4">
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="Enter a topic (e.g., Quantum Physics, Taxes, Love...)"
              className="flex-1 bg-zinc-800 border-2 border-zinc-700 rounded-lg px-6 py-4 text-xl focus:outline-none focus:border-red-600 transition-colors marker-font"
            />
            <button
              type="submit"
              disabled={loading}
              className="bg-red-700 hover:bg-red-600 disabled:bg-gray-700 text-white comic-font text-3xl px-10 py-4 rounded-lg transition-all transform hover:scale-105 active:scale-95 shadow-lg border-b-4 border-red-900"
            >
              {loading ? 'DIGESTING...' : 'ENLIGHTEN ME'}
            </button>
          </form>
          {error && <p className="mt-4 text-red-500 font-bold text-center italic">{error}</p>}
        </section>

        {/* Lesson Display */}
        {lesson && (
          <div className="animate-in fade-in duration-700">
            <div className="bg-white text-black p-6 rounded-lg mb-12 -rotate-1 shadow-xl border-4 border-black inline-block">
              <h2 className="text-4xl comic-font mb-2">Topic: {lesson.topic}</h2>
              <p className="text-lg italic font-bold">"{lesson.hook}"</p>
            </div>

            <div className="space-y-4">
              {lesson.parts.map((part, idx) => (
                <LessonCard key={idx} part={part} index={idx} />
              ))}
            </div>

            <div className="mt-16 p-10 bg-red-950 border-4 border-red-900 rounded-3xl text-center relative overflow-hidden">
               <div className="absolute top-0 right-0 p-4 opacity-10 text-9xl comic-font select-none rotate-12">
                 END
               </div>
               <h3 className="text-3xl comic-font text-red-500 mb-6">FINAL DISAPPOINTMENT</h3>
               <p className="text-xl marker-font text-gray-300 leading-relaxed max-w-2xl mx-auto">
                 {lesson.summary}
               </p>
               <button 
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="mt-8 text-red-400 hover:text-white underline decoration-dotted underline-offset-8"
               >
                 Back to the void
               </button>
            </div>
          </div>
        )}

        {/* Empty State */}
        {!lesson && !loading && (
          <div className="text-center py-20 opacity-30 grayscale hover:grayscale-0 transition-all">
            <img src="https://picsum.photos/seed/curiosity/400/300" alt="skeleton" className="mx-auto rounded-full mb-8 border-4 border-zinc-800 w-48 h-48 object-cover" />
            <p className="text-2xl marker-font italic">Type something. Or don't. I'm a machine, I don't care.</p>
          </div>
        )}

        {/* Loading State Skeleton */}
        {loading && !lesson && (
          <div className="space-y-12">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-96 bg-zinc-900 animate-pulse rounded-xl border-2 border-zinc-800"></div>
            ))}
          </div>
        )}
      </main>

      <footer className="mt-20 py-8 border-t border-zinc-800 text-center text-zinc-600 text-sm italic">
        Made with spite and Gemini AI. &copy; {new Date().getFullYear()} No Rights Reserved. We're all dust anyway.
      </footer>
    </div>
  );
};

export default App;
