import { useEffect, useState } from 'react';
import { EngagementView } from './components/EngagementView';
import { PracticeWorkspace } from './components/PracticeWorkspace';
import { QuizMode } from './components/QuizMode';
import { TopBar } from './components/TopBar';
import {
  ChemProblem,
  PracticeAttemptRecord,
  PracticeStats,
  PracticeTier,
  QuizAttemptSummary,
  TopicId,
} from './types/chemistry';
import { generatePracticeSet } from './utils/chemistryEngine';

const STATS_STORAGE_KEY = 'molmetric_practice_stats_v2';
const HISTORY_STORAGE_KEY = 'molmetric_practice_history_v2';
const QUIZ_HISTORY_KEY = 'molmetric_quiz_history_v2';
const STUDENT_INFO_KEY = 'molmetric_student_info_v1';

const DEFAULT_STATS: PracticeStats = {
  totalAttempted: 0,
  totalCorrect: 0,
  currentStreak: 0,
  bestStreak: 0,
  byTopic: {
    molarity: { attempted: 0, correct: 0 },
    titration: { attempted: 0, correct: 0 },
    ppm: { attempted: 0, correct: 0 },
    precipitation: { attempted: 0, correct: 0 },
  },
};

function loadInitialStats(): PracticeStats {
  try {
    const raw = localStorage.getItem(STATS_STORAGE_KEY);
    if (!raw) return DEFAULT_STATS;
    const parsed = JSON.parse(raw) as PracticeStats;
    if (
      typeof parsed.totalAttempted === 'number' &&
      parsed.byTopic?.molarity &&
      parsed.byTopic?.titration &&
      parsed.byTopic?.ppm
    ) {
      return {
        ...DEFAULT_STATS,
        ...parsed,
        byTopic: {
          ...DEFAULT_STATS.byTopic,
          ...parsed.byTopic,
        },
      };
    }
    return DEFAULT_STATS;
  } catch {
    return DEFAULT_STATS;
  }
}

function loadInitialHistory(): PracticeAttemptRecord[] {
  try {
    const raw = localStorage.getItem(HISTORY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function loadInitialQuizzes(): QuizAttemptSummary[] {
  try {
    const raw = localStorage.getItem(QUIZ_HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function loadStudentInfo(): { name: string; period: string } {
  try {
    const raw = localStorage.getItem(STUDENT_INFO_KEY);
    if (!raw) return { name: '', period: '' };
    const parsed = JSON.parse(raw) as { name?: string; period?: string };
    return {
      name: typeof parsed.name === 'string' ? parsed.name : '',
      period: typeof parsed.period === 'string' ? parsed.period : '',
    };
  } catch {
    return { name: '', period: '' };
  }
}

function getSetKey(topic: TopicId, tier: PracticeTier): string {
  return `${topic}:${tier}`;
}

export default function App() {
  const [mode, setMode] = useState<'practice' | 'engagement' | 'quiz'>('practice');
  const [activeTopic, setActiveTopic] = useState<TopicId>('molarity');
  const [activeTier, setActiveTier] = useState<PracticeTier>('foundational');
  const [practiceSets, setPracticeSets] = useState<Record<string, ChemProblem[]>>(() => ({
    'molarity:foundational': generatePracticeSet('molarity', 'foundational'),
  }));
  const [problemIndices, setProblemIndices] = useState<Record<string, number>>({
    'molarity:foundational': 0,
  });
  const [completedIds, setCompletedIds] = useState<Record<string, boolean>>({});
  const [stats, setStats] = useState<PracticeStats>(loadInitialStats);
  const [practiceHistory, setPracticeHistory] = useState<PracticeAttemptRecord[]>(
    loadInitialHistory
  );
  const [quizHistory, setQuizHistory] = useState<QuizAttemptSummary[]>(
    loadInitialQuizzes
  );

  const initialStudent = loadStudentInfo();
  const [studentName, setStudentName] = useState(initialStudent.name);
  const [classPeriod, setClassPeriod] = useState(initialStudent.period);

  useEffect(() => {
    try {
      localStorage.setItem(STATS_STORAGE_KEY, JSON.stringify(stats));
    } catch {
      // Ignore storage quota errors
    }
  }, [stats]);

  useEffect(() => {
    try {
      localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(practiceHistory));
    } catch {
      // Ignore storage quota errors
    }
  }, [practiceHistory]);

  useEffect(() => {
    try {
      localStorage.setItem(QUIZ_HISTORY_KEY, JSON.stringify(quizHistory));
    } catch {
      // Ignore storage quota errors
    }
  }, [quizHistory]);

  useEffect(() => {
    try {
      localStorage.setItem(
        STUDENT_INFO_KEY,
        JSON.stringify({ name: studentName, period: classPeriod })
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [studentName, classPeriod]);

  const currentKey = getSetKey(activeTopic, activeTier);
  const currentSet = practiceSets[currentKey] ?? [];
  const currentIndex = problemIndices[currentKey] ?? 0;
  const currentProblem = currentSet[currentIndex];

  const ensureSetExists = (topic: TopicId, tier: PracticeTier) => {
    const key = getSetKey(topic, tier);
    if (!practiceSets[key]) {
      setPracticeSets((prev) => ({
        ...prev,
        [key]: generatePracticeSet(topic, tier),
      }));
      setProblemIndices((prev) => ({ ...prev, [key]: 0 }));
    }
  };

  const handleSelectTopic = (topic: TopicId) => {
    setActiveTopic(topic);
    setMode('practice');
    ensureSetExists(topic, activeTier);
  };

  const handleSelectTier = (tier: PracticeTier) => {
    setActiveTier(tier);
    ensureSetExists(activeTopic, tier);
  };

  const handleSelectProblemIndex = (index: number) => {
    setProblemIndices((prev) => ({ ...prev, [currentKey]: index }));
  };

  const handleNewPracticeSet = (topicOverride?: TopicId, tierOverride?: PracticeTier) => {
    const t = topicOverride ?? activeTopic;
    const tier = tierOverride ?? activeTier;
    const key = getSetKey(t, tier);
    const prevSet = practiceSets[key] ?? [];
    const prevEquations = new Set<string>(
      prevSet
        .map((p) => p.equation)
        .filter((eq): eq is string => Boolean(eq))
    );
    const nextSet = generatePracticeSet(t, tier, prevEquations);
    setPracticeSets((prev) => ({ ...prev, [key]: nextSet }));
    setProblemIndices((prev) => ({ ...prev, [key]: 0 }));
  };

  const handleNextProblem = () => {
    if (currentIndex < currentSet.length - 1) {
      handleSelectProblemIndex(currentIndex + 1);
      return;
    }
    if (activeTier === 'foundational') {
      handleSelectTier('regular');
      return;
    }
    if (activeTier === 'regular') {
      handleSelectTier('challenging');
      return;
    }
    handleNewPracticeSet();
  };

  const handleResultSubmitted = (result: {
    isCorrect: boolean;
    userInput: string;
    parsedValue: number;
    workSummary?: string;
    workIsValid: boolean;
    answerIsValid: boolean;
  }) => {
    if (!currentProblem) return;
    const topicKey = currentProblem.topic;

    setCompletedIds((prev) => ({
      ...prev,
      [currentProblem.id]: result.isCorrect,
    }));

    setPracticeHistory((prev) => [
      ...prev,
      {
        problem: currentProblem,
        userInput: result.userInput,
        parsedValue: result.parsedValue,
        isCorrect: result.isCorrect,
        workSummary: result.workSummary,
        workIsValid: result.workIsValid,
        answerIsValid: result.answerIsValid,
        answeredAt: new Date().toISOString(),
      },
    ]);

    setStats((prev) => {
      const nextStreak = result.isCorrect ? prev.currentStreak + 1 : 0;
      const prevTopic = prev.byTopic[topicKey] ?? { attempted: 0, correct: 0 };
      return {
        totalAttempted: prev.totalAttempted + 1,
        totalCorrect: prev.totalCorrect + (result.isCorrect ? 1 : 0),
        currentStreak: nextStreak,
        bestStreak: Math.max(prev.bestStreak, nextStreak),
        byTopic: {
          ...prev.byTopic,
          [topicKey]: {
            attempted: prevTopic.attempted + 1,
            correct: prevTopic.correct + (result.isCorrect ? 1 : 0),
          },
        },
      };
    });
  };

  const handleResetStats = () => {
    setStats(DEFAULT_STATS);
    setPracticeHistory([]);
    setCompletedIds({});
  };

  const handleQuizCompleted = (summary: QuizAttemptSummary) => {
    setQuizHistory((prev) => [summary, ...prev]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <TopBar
        mode={mode}
        activeTopic={activeTopic}
        onSelectTopic={handleSelectTopic}
        onSelectEngagement={() => setMode('engagement')}
        onToggleQuiz={() =>
          setMode((prev) => (prev === 'quiz' ? 'practice' : 'quiz'))
        }
      />

      <div className="flex-1">
        {mode === 'practice' && (
          <PracticeWorkspace
            activeTopic={activeTopic}
            activeTier={activeTier}
            practiceSet={currentSet}
            problemIndex={currentIndex}
            completedIds={completedIds}
            stats={stats}
            onSelectTier={handleSelectTier}
            onSelectProblemIndex={handleSelectProblemIndex}
            onNewPracticeSet={() => handleNewPracticeSet()}
            onNextProblem={handleNextProblem}
            onResultSubmitted={handleResultSubmitted}
            onResetStats={handleResetStats}
            onOpenEngagement={() => setMode('engagement')}
          />
        )}

        {mode === 'engagement' && (
          <EngagementView
            stats={stats}
            practiceHistory={practiceHistory}
            quizHistory={quizHistory}
            studentName={studentName}
            classPeriod={classPeriod}
            onChangeStudentName={setStudentName}
            onChangeClassPeriod={setClassPeriod}
            onResetPracticeHistory={handleResetStats}
            onGoToPractice={() => setMode('practice')}
            onGoToQuiz={() => setMode('quiz')}
          />
        )}

        {mode === 'quiz' && (
          <QuizMode
            initialTopic={activeTopic}
            stats={stats}
            onQuizCompleted={handleQuizCompleted}
            onOpenEngagement={() => setMode('engagement')}
            onExitToPractice={() => setMode('practice')}
          />
        )}
      </div>

      <footer className="border-t border-slate-200 bg-white mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
          <span>MolMetric · High School Chemistry Practice</span>
          <span>Value-only grading (±2% rounding tolerance)</span>
        </div>
      </footer>
    </div>
  );
}
