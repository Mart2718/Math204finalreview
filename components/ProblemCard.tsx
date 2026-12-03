import React, { useState } from 'react';
import { Problem } from '../types';
import { Eye, BookOpen, Sparkles, Check, Copy, ExternalLink, Bot, X } from 'lucide-react';
import { getProblemVisual } from './Visuals';
import { GoogleGenAI } from "@google/genai";

// Add KaTeX type definition
declare global {
  interface Window {
    katex: any;
  }
}

interface ProblemCardProps {
  problem: Problem;
  showChapterTag?: boolean;
  isPresenterMode?: boolean;
}

const ProblemCard: React.FC<ProblemCardProps> = ({ 
  problem, 
  showChapterTag = false, 
  isPresenterMode = false 
}) => {
  const [copied, setCopied] = useState(false);
  const [showAi, setShowAi] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  
  const customVisual = getProblemVisual(problem.visualId);

  // Typography scaling
  const questionClass = isPresenterMode 
    ? "text-3xl font-bold mb-8 leading-snug" 
    : "text-lg font-medium mb-4 leading-relaxed";
    
  const choiceClass = isPresenterMode 
    ? "text-xl py-3 pl-4" 
    : "text-base py-1";

  const subQuestionLabelClass = isPresenterMode
    ? "text-xl font-bold mr-3"
    : "font-semibold mr-2 text-sm";
    
  const subQuestionTextClass = isPresenterMode
    ? "text-2xl"
    : "text-base";

  const constructPrompt = () => {
    let prompt = `I am studying for my Math 204 final exam. Please act as a helpful math tutor.\n\n`;
    prompt += `**Problem ${problem.number} (Chapter ${problem.chapter})**\n\n`;
    prompt += `**Question:**\n${problem.question}\n\n`;

    if (problem.visualId || problem.hasImage) {
      prompt += `**Visual Description:**\n${problem.imageDescription || 'The problem refers to a diagram.'}\n\n`;
    }

    if (problem.choices) {
      prompt += `**Options:**\n${problem.choices.join('\n')}\n\n`;
    }

    if (problem.subQuestions) {
      prompt += `**Parts:**\n${problem.subQuestions.map(s => `- ${s.label} ${s.text}`).join('\n')}\n\n`;
    }

    prompt += `Please provide a clear, step-by-step explanation of how to solve this. Use LaTeX formatting (enclosed in single $ signs) for all mathematical symbols and numbers.`;
    return prompt;
  };

  const handleAskAI = async () => {
    if (aiResponse) {
        setShowAi(true);
        return;
    }

    setShowAi(true);
    setAiLoading(true);

    try {
      let apiKey: string | undefined = undefined;

      // 1. Try Vite standard (import.meta.env) - most likely for this setup
      try {
        // @ts-ignore
        if (typeof import.meta !== 'undefined' && import.meta.env) {
           // @ts-ignore
           apiKey = import.meta.env.VITE_API_KEY || import.meta.env.API_KEY;
        }
      } catch (e) {
        // Ignore errors if import.meta is not supported
      }

      // 2. Try Process Env (CRA / Node / Standard replacements)
      if (!apiKey && typeof process !== 'undefined' && process.env) {
        apiKey = process.env.REACT_APP_API_KEY || process.env.VITE_API_KEY || process.env.API_KEY;
      }

      if (!apiKey) {
        throw new Error(
          "API Key is missing. If you are on Netlify, please add a variable named 'VITE_API_KEY' with your Google API Key value."
        );
      }

      const ai = new GoogleGenAI({ apiKey });
      const prompt = constructPrompt();
      
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });

      setAiResponse(response.text || "Sorry, I couldn't generate an explanation at this time.");
    } catch (error: any) {
      console.error("Error calling Gemini API:", error);
      // Provide detailed error message to help debug deployment
      setAiResponse(`Error: ${error.message || "An unknown error occurred while contacting the AI tutor."}`);
    } finally {
      setAiLoading(false);
    }
  };

  const handleCopyPrompt = () => {
    navigator.clipboard.writeText(constructPrompt()).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  // Helper function to render text with Math (KaTeX) and Bold (**text**) support
  const renderFormattedText = (text: string) => {
    // Split by math delimiters ($...$)
    const parts = text.split(/(\$[^$]+\$)/g);

    return parts.map((part, index) => {
      if (part.startsWith('$') && part.endsWith('$')) {
        // It's math
        const mathContent = part.slice(1, -1);
        try {
          if (window.katex) {
            const html = window.katex.renderToString(mathContent, {
              throwOnError: false,
              displayMode: false
            });
            return <span key={index} dangerouslySetInnerHTML={{ __html: html }} />;
          } else {
            return <span key={index} className="italic font-serif bg-yellow-50 px-1 rounded">{mathContent}</span>;
          }
        } catch (e) {
          return <span key={index}>{part}</span>;
        }
      } else {
        // It's text, check for bold (**text**)
        const subParts = part.split(/(\*\*[^*]+\*\*)/g);
        return subParts.map((subPart, subIndex) => {
          if (subPart.startsWith('**') && subPart.endsWith('**')) {
            return <strong key={`${index}-${subIndex}`}>{subPart.slice(2, -2)}</strong>;
          }
          return <span key={`${index}-${subIndex}`}>{subPart}</span>;
        });
      }
    });
  };

  const renderAiResponseContent = () => {
    if (!aiResponse) return null;

    return aiResponse.split('\n').map((line, i) => {
        const trimmedLine = line.trim();
        if (!trimmedLine) return <br key={i} className="mb-2 block"/>;
        
        // Headers
        if (trimmedLine.startsWith('### ')) {
             return <h4 key={i} className="text-lg font-bold text-violet-800 mt-4 mb-2">{renderFormattedText(trimmedLine.replace('### ', ''))}</h4>;
        }
        if (trimmedLine.startsWith('## ')) {
             return <h3 key={i} className="text-xl font-bold text-violet-900 mt-5 mb-3">{renderFormattedText(trimmedLine.replace('## ', ''))}</h3>;
        }

        // List items
        if (trimmedLine.startsWith('* ') || trimmedLine.startsWith('- ')) {
            return (
                <div key={i} className="flex items-start ml-4 mb-2">
                    <span className="mr-2 mt-1.5 w-1.5 h-1.5 bg-violet-500 rounded-full flex-shrink-0"></span>
                    <span>{renderFormattedText(trimmedLine.substring(2))}</span>
                </div>
            );
        }

        return (
            <p key={i} className="mb-2 text-slate-700 leading-relaxed">
                {renderFormattedText(line)}
            </p>
        );
    });
  };

  return (
    <div className={`bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-shadow duration-300 flex flex-col ${isPresenterMode ? 'border-2' : ''}`}>
      <div className={`${isPresenterMode ? "p-10" : "p-6"} flex-grow`}>
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center space-x-2">
            <span className={`bg-red-100 text-red-800 font-bold rounded-full border border-red-200 ${isPresenterMode ? 'text-xl px-4 py-2' : 'text-sm px-3 py-1'}`}>
              Q{problem.number}
            </span>
            {showChapterTag && (
              <span className={`flex items-center text-slate-500 font-medium uppercase tracking-wider ${isPresenterMode ? 'text-sm' : 'text-xs'}`}>
                <BookOpen size={isPresenterMode ? 20 : 14} className="mr-1" />
                Chapter {problem.chapter}
              </span>
            )}
          </div>
        </div>

        <h3 className={`text-slate-800 math-font ${questionClass}`}>
          {problem.question}
        </h3>

        {customVisual ? (
           <div className={`mb-6 bg-slate-50 border-2 border-dashed border-slate-200 rounded-lg flex flex-col items-center justify-center overflow-hidden ${isPresenterMode ? 'p-10' : 'p-6'}`}>
             <div style={{ 
               width: '100%',
               maxWidth: isPresenterMode ? '800px' : '500px',
               transition: 'all 0.3s ease'
             }}>
                {customVisual}
             </div>
             {!isPresenterMode && (
               <p className="text-xs text-slate-400 mt-2 italic text-center max-w-md">
                 {problem.imageDescription}
               </p>
             )}
           </div>
        ) : problem.hasImage && (
          <div className="mb-6 bg-slate-50 border-2 border-dashed border-slate-200 rounded-lg p-6 flex flex-col items-center justify-center text-center">
             <div className="w-full max-w-sm h-48 bg-slate-200 rounded-md mb-3 flex items-center justify-center relative overflow-hidden">
                <img 
                    src={`https://picsum.photos/seed/${problem.id}/600/400`} 
                    alt="Problem visualization" 
                    className="absolute inset-0 w-full h-full object-cover opacity-50 mix-blend-multiply"
                />
                <Eye className="relative z-10 text-slate-600 opacity-80" size={32} />
             </div>
             <p className="text-sm text-slate-500 italic max-w-md">
                <span className="font-semibold block mb-1 not-italic">Visual Reference Needed</span>
                "{problem.imageDescription || 'Refer to the printed diagram for this problem.'}"
             </p>
          </div>
        )}

        {problem.choices && (
          <div className={`space-y-2 mb-4 ${isPresenterMode ? 'space-y-4 mt-6' : ''}`}>
            {problem.choices.map((choice, index) => (
              <div key={index} className={`flex items-start rounded hover:bg-slate-50 transition-colors ${choiceClass}`}>
                <span className={`mr-3 mt-1.5 bg-black rounded-full flex-shrink-0 ${isPresenterMode ? 'w-2.5 h-2.5' : 'w-1.5 h-1.5'}`}></span>
                <span className="text-slate-700 math-font">{choice}</span>
              </div>
            ))}
          </div>
        )}

        {problem.subQuestions && (
          <div className={`mt-4 pl-2 border-l-2 border-red-600 ${isPresenterMode ? 'space-y-6 pl-6 border-l-4 mt-8' : 'space-y-3'}`}>
            {problem.subQuestions.map((sub, idx) => (
              <div key={idx} className="text-slate-700 flex items-baseline">
                <span className={`text-red-700 shrink-0 ${subQuestionLabelClass}`}>{sub.label}</span>
                <span className={`math-font ${subQuestionTextClass}`}>{sub.text}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* AI Tutor Section */}
      {showAi && (
        <div className={`bg-violet-50 border-t border-violet-100 ${isPresenterMode ? 'p-8' : 'p-6'}`}>
            <div className="flex justify-between items-center mb-4">
                <h4 className={`font-bold text-violet-800 flex items-center ${isPresenterMode ? 'text-xl' : 'text-base'}`}>
                    <Bot className="mr-2" size={isPresenterMode ? 24 : 18} />
                    Gemini Tutor Explanation
                </h4>
                <button onClick={() => setShowAi(false)} className="text-violet-400 hover:text-violet-700">
                    <X size={isPresenterMode ? 24 : 18} />
                </button>
            </div>
            
            <div className={`bg-white rounded-lg border border-violet-200 shadow-sm ${isPresenterMode ? 'p-6 min-h-[150px]' : 'p-4 min-h-[100px]'}`}>
                {aiLoading ? (
                    <div className="flex flex-col items-center justify-center h-full py-4 space-y-3">
                        <Sparkles className="text-violet-500 animate-pulse" size={32} />
                        <span className="text-violet-500 font-medium animate-pulse">Analyzing problem and visuals...</span>
                    </div>
                ) : (
                    <div className={`prose prose-violet max-w-none text-slate-700 ${isPresenterMode ? 'prose-lg' : 'prose-sm'}`}>
                         {renderAiResponseContent()}
                    </div>
                )}
            </div>
        </div>
      )}

      {/* Footer */}
      {!showAi && (
        <div className={`bg-slate-50 border-t border-slate-100 flex items-center justify-between ${isPresenterMode ? 'px-10 py-6' : 'px-6 py-3'}`}>
            <div className="flex items-center space-x-1 text-slate-500">
                <Sparkles size={isPresenterMode ? 24 : 16} className="text-violet-600" />
                <span className={`font-semibold text-violet-700 ${isPresenterMode ? 'text-lg' : 'text-xs uppercase tracking-wide'}`}>AI Assistance</span>
            </div>
            <div className="flex items-center space-x-3">
            <button 
                onClick={handleCopyPrompt}
                className={`flex items-center text-slate-500 hover:text-slate-800 transition-colors ${isPresenterMode ? 'text-lg px-4 py-2' : 'text-sm px-2 py-1'}`}
                title="Copy prompt to clipboard"
            >
                {copied ? <Check size={isPresenterMode ? 20 : 16} className="mr-1.5 text-green-600" /> : <Copy size={isPresenterMode ? 20 : 16} className="mr-1.5" />}
                {copied ? "Copied" : "Copy Text"}
            </button>
            <div className="h-4 w-px bg-slate-300 mx-1"></div>
            <button 
                onClick={handleAskAI}
                className={`flex items-center bg-violet-600 hover:bg-violet-700 text-white rounded-md font-medium transition-all shadow-sm hover:shadow hover:translate-y-[-1px] ${isPresenterMode ? 'text-lg px-6 py-2' : 'text-sm px-4 py-1.5'}`}
            >
                Ask AI Tutor <Bot size={isPresenterMode ? 18 : 14} className="ml-2" />
            </button>
            </div>
        </div>
      )}
    </div>
  );
};

export default ProblemCard;