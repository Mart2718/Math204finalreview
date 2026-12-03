import React, { useState, useEffect } from 'react';
import { BookOpen, Shuffle, ChevronLeft, ArrowRight, ArrowLeft, RotateCw, GraduationCap, ExternalLink, Monitor, MonitorOff } from 'lucide-react';
import { PROBLEMS } from './constants';
import { Chapter, Problem } from './types';
import ProblemCard from './components/ProblemCard';

type ViewMode = 'home' | 'sequential' | 'random';

const App: React.FC = () => {
  const [view, setView] = useState<ViewMode>('home');
  const [selectedChapter, setSelectedChapter] = useState<Chapter | 'all'>('all');
  const [isPresenterMode, setIsPresenterMode] = useState<boolean>(false);
  
  // Random Mode State
  const [currentRandomIndex, setCurrentRandomIndex] = useState<number>(0);
  const [shuffledIndices, setShuffledIndices] = useState<number[]>([]);

  // Initialize random shuffle when entering random mode
  useEffect(() => {
    if (view === 'random') {
      const indices = Array.from({ length: PROBLEMS.length }, (_, i) => i);
      // Fisher-Yates shuffle
      for (let i = indices.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [indices[i], indices[j]] = [indices[j], indices[i]];
      }
      setShuffledIndices(indices);
      setCurrentRandomIndex(0);
    }
  }, [view]);

  const handlePrevRandom = () => {
    if (currentRandomIndex > 0) {
      setCurrentRandomIndex(prev => prev - 1);
    }
  };

  const handleNextRandom = () => {
    if (currentRandomIndex < shuffledIndices.length - 1) {
      setCurrentRandomIndex(prev => prev + 1);
    } else {
      const confirmReset = window.confirm("You've gone through all problems! Restart?");
      if (confirmReset) {
        setView('home'); 
      }
    }
  };

  const filteredProblems = selectedChapter === 'all' 
    ? PROBLEMS 
    : PROBLEMS.filter(p => p.chapter === selectedChapter);

  return (
    <div className={`min-h-screen flex flex-col font-sans text-slate-900 bg-gray-100 ${isPresenterMode ? 'text-lg' : ''}`}>
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-t-4 border-red-700 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setView('home')}>
            <div className={`bg-black text-white rounded flex items-center justify-center ${isPresenterMode ? 'p-3' : 'p-2'}`}>
              <GraduationCap size={isPresenterMode ? 32 : 24} />
            </div>
            <div className="flex flex-col">
              <span className={`text-xs uppercase font-bold tracking-widest text-slate-500 leading-tight ${isPresenterMode ? 'text-sm' : 'text-xs'}`}>Santa Ana College</span>
              <h1 className={`${isPresenterMode ? 'text-3xl' : 'text-2xl'} font-extrabold tracking-tight text-slate-900 leading-none`}>
                Math <span className="text-red-700">204</span>
              </h1>
            </div>
          </div>
          
          <div className="flex items-center space-x-6">
            {/* Presenter Mode Toggle */}
            <button 
              onClick={() => setIsPresenterMode(!isPresenterMode)}
              className={`flex items-center font-bold uppercase tracking-wide transition-colors ${
                isPresenterMode ? 'text-red-700 bg-red-50 px-3 py-1 rounded-md' : 'text-slate-500 hover:text-red-700'
              }`}
              title={isPresenterMode ? "Exit Presenter Mode" : "Enter Presenter Mode"}
            >
              {isPresenterMode ? <MonitorOff size={20} className="mr-2" /> : <Monitor size={20} className="mr-2" />}
              <span className="hidden sm:inline">{isPresenterMode ? 'Presenter On' : 'Presenter Mode'}</span>
            </button>

            <a 
              href="https://drive.google.com/file/d/1ECeV8WFL2HQTIAnSPdzkun3tj2oWtA0R/view?usp=sharing" 
              target="_blank" 
              rel="noopener noreferrer"
              className={`font-bold text-slate-600 hover:text-red-700 flex items-center transition-colors uppercase tracking-wide group ${isPresenterMode ? 'text-base' : 'text-sm'}`}
              title="Open Midterm Solutions PDF in new tab"
            >
              <span className="border-b-2 border-transparent group-hover:border-red-700 transition-all whitespace-nowrap">Midterm PDF Solutions</span>
              <ExternalLink size={isPresenterMode ? 18 : 14} className="ml-1.5" />
            </a>

            <a 
              href="https://drive.google.com/file/d/1h1uBV06lT_MGt0ehZ8pTDNymk1wyp_Ly/view?usp=sharing" 
              target="_blank" 
              rel="noopener noreferrer"
              className={`font-bold text-slate-600 hover:text-red-700 flex items-center transition-colors uppercase tracking-wide group ${isPresenterMode ? 'text-base' : 'text-sm'}`}
              title="Open Final Solutions PDF in new tab"
            >
              <span className="border-b-2 border-transparent group-hover:border-red-700 transition-all whitespace-nowrap">Final PDF Solutions</span>
              <ExternalLink size={isPresenterMode ? 18 : 14} className="ml-1.5" />
            </a>

            {view !== 'home' && (
               <button 
                onClick={() => setView('home')}
                className={`font-bold text-slate-500 hover:text-red-700 flex items-center transition-colors uppercase tracking-wide ${isPresenterMode ? 'text-base' : 'text-sm'}`}
               >
                 <ChevronLeft size={isPresenterMode ? 20 : 16} className="mr-1" />
                 Home
               </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        
        {/* VIEW: HOME */}
        {view === 'home' && (
          <div className="max-w-5xl mx-auto px-4 py-12 sm:px-6 lg:py-20">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <div className="inline-block mb-4 px-4 py-1 bg-red-100 text-red-800 text-sm font-semibold rounded-full tracking-wide uppercase">
                EXAM Preparation
              </div>
              <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">
                Math 204 Study Companion
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                Welcome to the Santa Ana College Math 204 practice portal. 
                Review problems from Chapters 1-8 sequentially or test your knowledge with randomized practice.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {/* Sequential Card - Red Theme */}
              <button 
                onClick={() => setView('sequential')}
                className="group relative bg-white overflow-hidden p-8 rounded-xl shadow-sm hover:shadow-xl border-t-4 border-red-700 transition-all duration-300 text-left"
              >
                <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
                  <BookOpen size={80} className="text-red-900" />
                </div>
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-lg bg-red-50 text-red-700 mb-6 group-hover:bg-red-700 group-hover:text-white transition-colors duration-300">
                  <BookOpen size={28} />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">Sequential Review</h3>
                <p className="text-slate-600 mb-8">Study strictly chapter by chapter. Ensure you cover every topic from Ch 1 to Ch 8 in order.</p>
                <span className="inline-flex items-center font-bold text-red-700 group-hover:translate-x-2 transition-transform uppercase text-sm tracking-wider">
                  Start Review <ArrowRight size={16} className="ml-2" />
                </span>
              </button>

              {/* Random Card - Black/Grey Theme */}
              <button 
                onClick={() => setView('random')}
                className="group relative bg-white overflow-hidden p-8 rounded-xl shadow-sm hover:shadow-xl border-t-4 border-slate-800 transition-all duration-300 text-left"
              >
                <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
                  <Shuffle size={80} className="text-black" />
                </div>
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-lg bg-slate-100 text-slate-800 mb-6 group-hover:bg-black group-hover:text-white transition-colors duration-300">
                  <Shuffle size={28} />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">Random Practice</h3>
                <p className="text-slate-600 mb-8">Simulate exam conditions with randomized problems from the entire syllabus.</p>
                <span className="inline-flex items-center font-bold text-slate-800 group-hover:translate-x-2 transition-transform uppercase text-sm tracking-wider">
                  Start Practice <ArrowRight size={16} className="ml-2" />
                </span>
              </button>
            </div>
          </div>
        )}

        {/* VIEW: SEQUENTIAL */}
        {view === 'sequential' && (
          <div className={`${isPresenterMode ? 'max-w-6xl' : 'max-w-5xl'} mx-auto px-4 py-8 sm:px-6`}>
            
            {/* Filters */}
            <div className="bg-white p-4 rounded-lg shadow-sm mb-8 border-l-4 border-red-700">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-sm font-bold text-slate-400 mr-2 uppercase tracking-wide">Select Chapter:</span>
                <button 
                  onClick={() => setSelectedChapter('all')}
                  className={`px-5 py-2 rounded-md text-sm font-bold transition-all ${
                    selectedChapter === 'all' 
                      ? 'bg-slate-900 text-white shadow-lg' 
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  ALL
                </button>
                {[Chapter.ONE, Chapter.TWO, Chapter.THREE, Chapter.FOUR, Chapter.FIVE, Chapter.SIX, Chapter.SEVEN, Chapter.EIGHT].map((chap) => (
                  <button 
                    key={chap}
                    onClick={() => setSelectedChapter(chap)}
                    className={`px-5 py-2 rounded-md text-sm font-bold transition-all ${
                      selectedChapter === chap 
                        ? 'bg-red-700 text-white shadow-lg' 
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    CH {chap}
                  </button>
                ))}
              </div>
            </div>

            {/* List */}
            <div className="grid gap-6">
              {filteredProblems.map((problem) => (
                <ProblemCard 
                  key={problem.id} 
                  problem={problem} 
                  showChapterTag={selectedChapter === 'all'} 
                  isPresenterMode={isPresenterMode}
                />
              ))}
              
              {filteredProblems.length === 0 && (
                <div className="text-center py-20 text-slate-500">
                  No problems found for this selection.
                </div>
              )}
            </div>
          </div>
        )}

        {/* VIEW: RANDOM */}
        {view === 'random' && shuffledIndices.length > 0 && (
          <div className={`${isPresenterMode ? 'max-w-5xl' : 'max-w-3xl'} mx-auto px-4 py-12 sm:px-6 flex flex-col min-h-[calc(100vh-80px)] justify-center`}>
            
            <div className="mb-6 flex justify-between items-center text-sm">
              <span className={`font-mono bg-slate-900 text-white rounded shadow-sm ${isPresenterMode ? 'px-4 py-2 text-lg' : 'px-3 py-1'}`}>
                Problem {currentRandomIndex + 1} / {shuffledIndices.length}
              </span>
              <span className={`flex items-center text-red-700 font-bold uppercase tracking-wider ${isPresenterMode ? 'text-base' : 'text-xs'}`}>
                <RotateCw size={isPresenterMode ? 20 : 14} className="mr-1 animate-spin-slow" /> Randomized Mode
              </span>
            </div>

            <div className="mb-8 transform transition-all">
              <ProblemCard 
                problem={PROBLEMS[shuffledIndices[currentRandomIndex]]} 
                showChapterTag={true} 
                isPresenterMode={isPresenterMode}
              />
            </div>

            <div className="flex justify-center pb-12 gap-4">
              <button 
                onClick={handlePrevRandom}
                disabled={currentRandomIndex === 0}
                className={`flex items-center bg-slate-200 text-slate-700 rounded-lg font-bold shadow-sm transition-all 
                  ${currentRandomIndex === 0 ? 'opacity-50 cursor-not-allowed' : 'hover:bg-slate-300 hover:translate-y-[-2px] active:translate-y-[0px]'}
                  ${isPresenterMode ? 'px-8 py-6 text-2xl' : 'px-6 py-4 text-base'}`}
              >
                <ArrowLeft size={isPresenterMode ? 32 : 20} className="mr-2" /> PREVIOUS
              </button>

              <button 
                onClick={handleNextRandom}
                className={`flex items-center bg-red-700 hover:bg-red-800 text-white rounded-lg font-bold shadow-lg shadow-red-900/20 transition-all hover:translate-y-[-2px] active:translate-y-[0px] ${isPresenterMode ? 'px-12 py-6 text-2xl' : 'px-8 py-4 text-base'}`}
              >
                {currentRandomIndex < shuffledIndices.length - 1 ? 'NEXT PROBLEM' : 'FINISH'} <ArrowRight size={isPresenterMode ? 32 : 20} className="ml-2" />
              </button>
            </div>
            
            {!isPresenterMode && (
              <div className="text-center pb-8">
                  <p className="text-xs text-slate-400 font-medium">Solve on paper first, then proceed.</p>
              </div>
            )}
          </div>
        )}

      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-8 mt-auto">
        <div className="max-w-5xl mx-auto px-4 flex flex-col items-center">
          <div className="text-slate-900 font-bold mb-2">Santa Ana College</div>
          <div className="text-slate-400 text-sm">Math 204 • EXAM Preparation</div>
        </div>
      </footer>
    </div>
  );
};

export default App;