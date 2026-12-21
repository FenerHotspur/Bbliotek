import React, { useMemo, useState } from 'react';
import { CURATED_QUIZ_QUESTIONS } from '../data/literaryIntelligenceData';
import { QuizDifficulty, Language } from '../types';
import { Trophy, CheckCircle, XCircle, Sparkles, Brain, RefreshCw, ArrowRight } from 'lucide-react';

interface QuizCompletionData {
  xp: number;
  bookTitle: string;
  difficulty: QuizDifficulty;
  score: number;
  totalQuestions: number;
}

interface Props {
  onComplete: (data: QuizCompletionData) => void;
  onAddToWishlist?: (bookTitle: string) => void;
  onTitleSelect?: (title: string) => void;
  language: Language;
  initialBookTitle?: string;
}

const RANKS = [
  { min: 0, title: 'Curious Reader' },
  { min: 2, title: 'Literary Explorer' },
  { min: 4, title: 'Historical Researcher' },
  { min: 6, title: 'Critical Thinker' },
  { min: 8, title: 'Master Reader' },
];

export const Quiz: React.FC<Props> = ({ onComplete, initialBookTitle }) => {
  const [difficulty, setDifficulty] = useState<'All' | QuizDifficulty>('All');
  const [started, setStarted] = useState(false);
  const [index, setIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const pool = useMemo(() => {
    const base = difficulty === 'All'
      ? CURATED_QUIZ_QUESTIONS
      : CURATED_QUIZ_QUESTIONS.filter(q => q.difficulty === difficulty);
    return base.length > 0 ? base : CURATED_QUIZ_QUESTIONS;
  }, [difficulty]);

  const current = pool[index];
  const rank = [...RANKS].reverse().find(r => score >= r.min) || RANKS[0];

  const handleStart = () => {
    setStarted(true);
    setIndex(0);
    setSelectedOption(null);
    setScore(0);
    setFinished(false);
  };

  const handleChoose = (optIdx: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(optIdx);
    if (optIdx === current.correctAnswerIndex) {
      setScore(s => s + 1);
    }
  };

  const handleNext = () => {
    if (index + 1 >= pool.length) {
      setFinished(true);
      onComplete({
        xp: score * 50 + 25,
        bookTitle: initialBookTitle || 'World Literature Challenge',
        difficulty: difficulty === 'All' ? 'Medium' : difficulty,
        score,
        totalQuestions: pool.length,
      });
    } else {
      setIndex(i => i + 1);
      setSelectedOption(null);
    }
  };

  return (
    <div className="h-full overflow-y-auto animate-fadeIn pb-8">
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="glass-panel rounded-3xl p-6 md:p-8 space-y-3">
          <div className="flex items-center gap-2 text-[#C9A45C] text-xs font-semibold uppercase tracking-[0.2em]">
            <Brain className="w-4 h-4" /> Literary Knowledge & Reasoning Score
          </div>
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-[#F6F1E7]">
            Book Knowledge Challenges
          </h2>
          <p className="text-sm text-[#F6F1E7]/70 leading-relaxed">
            Test comprehension, literary geography, philosophy, symbolism, and historical context—with clear explanations for every answer. (This is a transparent literary knowledge score, not a clinical IQ test.)
          </p>
        </div>

        {!started && (
          <div className="glass-panel rounded-3xl p-6 md:p-8 space-y-6">
            <div className="space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-[#C9A45C]">Choose Difficulty</div>
              <div className="flex flex-wrap gap-2">
                {(['All', 'Easy', 'Medium', 'Hard'] as const).map(d => (
                  <button
                    key={d}
                    onClick={() => setDifficulty(d)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all ${
                      difficulty === d
                        ? 'bg-[#C9A45C] text-[#0A111F] border-[#C9A45C]'
                        : 'bg-[#080E1A] text-[#F6F1E7]/75 border-[#F6F1E7]/15 hover:border-[#C9A45C]/50'
                    }`}
                  >
                    {d === 'All' ? 'All Levels (Mixed)' : d}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#080E1A] border border-[#C9A45C]/20 flex items-center justify-between gap-4">
              <div>
                <div className="text-xs text-[#E5CA8E] font-bold">Ready Challenge</div>
                <div className="text-sm text-[#F6F1E7]/80 mt-0.5">{pool.length} curated questions with historical & critical explanations.</div>
              </div>
              <button
                onClick={handleStart}
                className="px-5 py-2.5 rounded-xl bg-[#C9A45C] text-[#0A111F] font-bold text-sm hover:bg-[#D8B66E] flex items-center gap-2 shrink-0"
              >
                Begin <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {started && !finished && current && (
          <div className="glass-panel rounded-3xl p-6 md:p-8 space-y-5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-[#C9A45C] font-bold uppercase tracking-wider">
                Question {index + 1} of {pool.length} · {current.category}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-[#080E1A] border border-[#F6F1E7]/15 text-[#E5CA8E]">
                {current.difficulty}
              </span>
            </div>

            <div className="text-xs text-[#F6F1E7]/55">Focus work: {current.bookTitle}</div>
            <h3 className="font-serif text-2xl md:text-3xl font-semibold text-[#F6F1E7] leading-snug">
              {current.question}
            </h3>

            <div className="space-y-2.5">
              {current.options.map((opt, idx) => {
                const isPicked = selectedOption === idx;
                const isRight = idx === current.correctAnswerIndex;
                let style = 'bg-[#080E1A] border-[#F6F1E7]/15 text-[#F6F1E7]/90 hover:border-[#C9A45C]';
                if (selectedOption !== null) {
                  if (isRight) style = 'bg-[#5EC2B7]/20 border-[#5EC2B7] text-[#F6F1E7]';
                  else if (isPicked) style = 'bg-rose-900/30 border-rose-400 text-rose-200';
                  else style = 'bg-[#080E1A]/60 border-white/5 text-[#F6F1E7]/45';
                }
                return (
                  <button
                    key={idx}
                    onClick={() => handleChoose(idx)}
                    disabled={selectedOption !== null}
                    className={`w-full p-4 rounded-2xl border text-left text-sm transition-all flex items-center justify-between gap-3 ${style}`}
                  >
                    <span>{opt}</span>
                    {selectedOption !== null && isRight && <CheckCircle className="w-4 h-4 text-[#5EC2B7] shrink-0" />}
                    {selectedOption !== null && isPicked && !isRight && <XCircle className="w-4 h-4 text-rose-400 shrink-0" />}
                  </button>
                );
              })}
            </div>

            {selectedOption !== null && (
              <div className="p-4 rounded-2xl bg-[#131F36] border border-[#C9A45C]/30 space-y-2 animate-fadeIn">
                <div className="text-xs font-bold text-[#E5CA8E] uppercase tracking-wider flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> Explanation
                </div>
                <p className="text-sm text-[#F6F1E7]/85 leading-relaxed">{current.explanation}</p>
                <button
                  onClick={handleNext}
                  className="mt-2 px-5 py-2 rounded-xl bg-[#C9A45C] text-[#0A111F] font-bold text-xs hover:bg-[#D8B66E]"
                >
                  {index + 1 >= pool.length ? 'View Score' : 'Next Question'}
                </button>
              </div>
            )}
          </div>
        )}

        {finished && (
          <div className="glass-panel rounded-3xl p-8 text-center space-y-4 animate-popIn">
            <Trophy className="w-12 h-12 text-[#C9A45C] mx-auto" />
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#E5CA8E]">Challenge Complete</div>
            <h3 className="font-serif text-4xl font-bold text-[#F6F1E7]">
              {score} / {pool.length}
            </h3>
            <p className="text-sm text-[#F6F1E7]/80">
              Literary Standing: <strong className="text-[#5EC2B7]">{rank.title}</strong> · +{score * 50 + 25} XP recorded
            </p>
            <button
              onClick={handleStart}
              className="mt-2 px-6 py-2.5 rounded-xl bg-[#C9A45C] text-[#0A111F] font-bold text-sm hover:bg-[#D8B66E] inline-flex items-center gap-2"
            >
              <RefreshCw className="w-4 h-4" /> Play Again
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Quiz;
