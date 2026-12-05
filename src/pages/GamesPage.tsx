import { useState } from 'react';
import { Award, CheckCircle2, RotateCcw, Trophy, Volume2, XCircle } from 'lucide-react';
import type {
  Achievement,
  LeaderboardEntry,
  QuizQuestion,
  Track,
} from '../types/platform';
import { synthAudioEngine } from '../utils/audioEngine';

interface GamesPageProps {
  questions: QuizQuestion[];
  tracks: Track[];
  leaderboard: LeaderboardEntry[];
  achievements: Achievement[];
  userPoints: number;
  onPausePlayer: () => void;
  onAwardPoints: (delta: number) => void;
}

export function GamesPage({
  questions,
  tracks,
  leaderboard,
  achievements,
  userPoints,
  onPausePlayer,
  onAwardPoints,
}: GamesPageProps) {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [sessionScore, setSessionScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [isPreviewing, setIsPreviewing] = useState(false);

  const currentQuestion = questions[questionIndex];
  const previewTrack = currentQuestion?.audioTrackId
    ? tracks.find((t) => t.id === currentQuestion.audioTrackId)
    : undefined;

  const handlePlaySnippet = () => {
    if (!previewTrack) return;
    onPausePlayer();
    setIsPreviewing(true);
    synthAudioEngine.previewSnippet(previewTrack, 3000);
    window.setTimeout(() => setIsPreviewing(false), 3000);
  };

  const handleSelectOption = (idx: number) => {
    if (selectedOption !== null || !currentQuestion) return;
    setSelectedOption(idx);
    if (idx === currentQuestion.correctIndex) {
      setSessionScore((s) => s + currentQuestion.points);
      setCorrectCount((c) => c + 1);
      onAwardPoints(currentQuestion.points);
    }
  };

  const handleNextQuestion = () => {
    synthAudioEngine.stop();
    setIsPreviewing(false);
    if (questionIndex + 1 < questions.length) {
      setQuestionIndex((i) => i + 1);
      setSelectedOption(null);
    } else {
      setQuizCompleted(true);
    }
  };

  const handleRestartQuiz = () => {
    synthAudioEngine.stop();
    setQuestionIndex(0);
    setSelectedOption(null);
    setSessionScore(0);
    setCorrectCount(0);
    setQuizCompleted(false);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-display text-2xl font-semibold text-white">
            Music Games & Competitions
          </h1>
          <p className="mt-1 text-sm text-[#A5A8B8]">
            Play trivia and Guess-the-Song rounds to earn points on the weekly board.
          </p>
        </div>
        <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#161727] px-4 py-2.5">
          <Trophy className="h-4 w-4 text-[#36C9E8]" />
          <span className="text-xs text-[#A5A8B8]">Your Total Score</span>
          <span className="font-mono text-sm font-semibold tabular-nums text-white">
            {userPoints.toLocaleString()} pts
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Playable Quiz & Guess-the-Song Card */}
        <section
          aria-labelledby="quiz-heading"
          className="rounded-2xl border border-white/10 bg-[#161727] p-6 lg:col-span-7"
        >
          {!quizCompleted && currentQuestion ? (
            <div>
              <div className="flex items-center justify-between border-b border-white/8 pb-4">
                <span className="text-xs font-medium text-[#36C9E8]">
                  {currentQuestion.category} · Question {questionIndex + 1} of{' '}
                  {questions.length}
                </span>
                <span className="font-mono text-xs tabular-nums text-[#A5A8B8]">
                  +{currentQuestion.points} pts
                </span>
              </div>

              <h2
                id="quiz-heading"
                className="mt-5 font-display text-xl font-semibold text-white"
              >
                {currentQuestion.prompt}
              </h2>

              {previewTrack && (
                <div className="mt-4">
                  <button
                    type="button"
                    onClick={handlePlaySnippet}
                    className="inline-flex h-10 items-center gap-2 rounded-xl border border-[#36C9E8]/40 bg-[#36C9E8]/10 px-4 text-xs font-medium text-[#36C9E8] transition-colors hover:bg-[#36C9E8]/20"
                  >
                    <Volume2 className="h-4 w-4" />
                    <span>
                      {isPreviewing
                        ? 'Playing Synthesized Motif...'
                        : 'Play Audio Motif Preview'}
                    </span>
                  </button>
                </div>
              )}

              <div className="mt-6 space-y-3">
                {currentQuestion.options.map((option, idx) => {
                  const answered = selectedOption !== null;
                  const isChosen = selectedOption === idx;
                  const isCorrect = idx === currentQuestion.correctIndex;

                  let buttonStyle =
                    'border-white/10 bg-[#10111D] text-white hover:border-[#9668FF]/60';
                  if (answered) {
                    if (isCorrect) {
                      buttonStyle =
                        'border-[#36C9E8] bg-[#36C9E8]/15 text-white';
                    } else if (isChosen) {
                      buttonStyle =
                        'border-rose-400/70 bg-rose-500/15 text-white';
                    } else {
                      buttonStyle =
                        'border-white/6 bg-[#10111D]/60 text-[#A5A8B8]';
                    }
                  }

                  return (
                    <button
                      key={option}
                      type="button"
                      disabled={answered}
                      onClick={() => handleSelectOption(idx)}
                      className={`flex min-h-[48px] w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-colors ${buttonStyle}`}
                    >
                      <span>{option}</span>
                      {answered && isCorrect && (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#36C9E8]" />
                      )}
                      {answered && isChosen && !isCorrect && (
                        <XCircle className="h-4 w-4 shrink-0 text-rose-400" />
                      )}
                    </button>
                  );
                })}
              </div>

              {selectedOption !== null && (
                <div className="mt-6 flex flex-col justify-between gap-4 rounded-xl border border-white/10 bg-[#10111D] p-4 sm:flex-row sm:items-center">
                  <div className="text-sm">
                    <p className="font-semibold text-white">
                      {selectedOption === currentQuestion.correctIndex
                        ? `Correct — +${currentQuestion.points} points`
                        : 'Not quite'}
                    </p>
                    <p className="mt-0.5 text-xs text-[#A5A8B8]">
                      {currentQuestion.explanation}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleNextQuestion}
                    className="h-10 shrink-0 rounded-xl bg-[#9668FF] px-5 text-sm font-medium text-white hover:bg-[#a67eff]"
                  >
                    {questionIndex + 1 < questions.length
                      ? 'Next Question'
                      : 'View Results'}
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="py-6 text-center">
              <Trophy className="mx-auto h-10 w-10 text-[#36C9E8]" />
              <h2 className="mt-4 font-display text-2xl font-semibold text-white">
                Challenge Complete
              </h2>
              <p className="mt-2 text-sm text-[#A5A8B8]">
                You answered{' '}
                <span className="font-semibold text-white">
                  {correctCount} of {questions.length}
                </span>{' '}
                questions correctly and earned{' '}
                <span className="font-mono font-semibold text-[#36C9E8]">
                  +{sessionScore} pts
                </span>
                .
              </p>
              <button
                type="button"
                onClick={handleRestartQuiz}
                className="mt-6 inline-flex h-11 items-center gap-2 rounded-xl bg-[#9668FF] px-5 text-sm font-medium text-white hover:bg-[#a67eff]"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Play Another Round</span>
              </button>
            </div>
          )}
        </section>

        {/* Leaderboard & Achievements */}
        <div className="space-y-6 lg:col-span-5">
          <section
            aria-labelledby="leaderboard-heading"
            className="rounded-2xl border border-white/10 bg-[#161727] p-5"
          >
            <h2
              id="leaderboard-heading"
              className="mb-4 font-display text-lg font-semibold text-white"
            >
              Weekly Leaderboard
            </h2>
            <div className="divide-y divide-white/8">
              {leaderboard.map((entry) => (
                <div
                  key={entry.handle}
                  className={`flex items-center justify-between gap-3 py-3 ${
                    entry.isCurrentUser ? 'text-[#36C9E8]' : 'text-white'
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="w-5 font-mono text-xs tabular-nums text-[#A5A8B8]">
                      #{entry.rank}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium">
                        {entry.username}
                      </p>
                      <p className="text-xs text-[#A5A8B8]">
                        Streak {entry.streak} · {entry.winRate} accuracy
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-sm font-semibold tabular-nums">
                    {entry.points.toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section
            aria-labelledby="achievements-heading"
            className="rounded-2xl border border-white/10 bg-[#161727] p-5"
          >
            <h2
              id="achievements-heading"
              className="mb-4 font-display text-lg font-semibold text-white"
            >
              Points & Achievements
            </h2>
            <div className="space-y-4">
              {achievements.map((ach) => {
                const pct = Math.min(100, Math.round((ach.progress / ach.target) * 100));
                return (
                  <div key={ach.id}>
                    <div className="flex items-center justify-between text-sm">
                      <span className="flex items-center gap-2 font-medium text-white">
                        <Award
                          className={`h-4 w-4 ${
                            ach.unlocked ? 'text-[#36C9E8]' : 'text-[#A5A8B8]'
                          }`}
                        />
                        {ach.title}
                      </span>
                      <span className="font-mono text-xs tabular-nums text-[#A5A8B8]">
                        {ach.progress}/{ach.target}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#A5A8B8]">
                      {ach.description}
                    </p>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#9668FF] to-[#36C9E8]"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
