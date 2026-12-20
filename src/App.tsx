import { useMemo, useState } from 'react';
import { FollowScreen } from './components/FollowScreen';
import { HomeScreen } from './components/HomeScreen';
import { QuizScreen } from './components/QuizScreen';
import { ResultScreen } from './components/ResultScreen';
import { generateQuizSession } from './data/questions';
import { calculateQuizResult } from './data/tiers';
import type { QuizQuestion, UserAnswer } from './types/quiz';

type AppScreen = 'home' | 'quiz' | 'follow' | 'result';

function createDemoAnswers(sessionQuestions: QuizQuestion[], tierLevel: number): UserAnswer[] {
  const profiles: Record<number, { correctCount: number; expWeight: 1 | 2 | 3 | 4 }> = {
    1: { correctCount: 5, expWeight: 1 },
    2: { correctCount: 11, expWeight: 2 },
    3: { correctCount: 16, expWeight: 3 },
    4: { correctCount: 19, expWeight: 3 },
    5: { correctCount: 22, expWeight: 4 },
  };
  const { correctCount, expWeight } = profiles[tierLevel] ?? profiles[4];

  let knowledgeSeen = 0;
  return sessionQuestions.map((q) => {
    if (q.type === 'experience') {
      const opt = q.options.find((o) => o.weight === expWeight) ?? q.options[0];
      return {
        questionId: q.id,
        type: 'experience',
        category: 'experience',
        selectedOptionId: opt.id,
        experienceWeight: opt.weight,
      };
    }

    const shouldBeCorrect = knowledgeSeen < correctCount;
    knowledgeSeen += 1;
    const wrongOption = q.options.find((o) => o.id !== q.correctOptionId) ?? q.options[0];

    return {
      questionId: q.id,
      type: 'knowledge',
      category: q.category,
      selectedOptionId: shouldBeCorrect ? q.correctOptionId : wrongOption.id,
      isCorrect: shouldBeCorrect,
    };
  });
}

function getInitialState(): {
  screen: AppScreen;
  sessionQuestions: QuizQuestion[];
  answers: UserAnswer[];
} {
  const sessionQuestions = generateQuizSession();
  const params = new URLSearchParams(window.location.search);
  const demo = params.get('demo');
  if (demo === 'result' || demo === 'follow') {
    const tierParam = Number(params.get('tier') ?? '4');
    const tierLevel = Number.isInteger(tierParam) && tierParam >= 1 && tierParam <= 5 ? tierParam : 4;
    return {
      screen: demo,
      sessionQuestions,
      answers: createDemoAnswers(sessionQuestions, tierLevel),
    };
  }
  return { screen: 'home', sessionQuestions, answers: [] };
}

export function App() {
  const initial = useMemo(() => getInitialState(), []);
  const [screen, setScreen] = useState<AppScreen>(initial.screen);
  const [sessionQuestions, setSessionQuestions] = useState<QuizQuestion[]>(
    initial.sessionQuestions
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [answers, setAnswers] = useState<UserAnswer[]>(initial.answers);

  const currentQuestion = sessionQuestions[currentIndex];

  const clearDemoQuery = () => {
    if (window.location.search) {
      window.history.replaceState({}, '', window.location.pathname);
    }
  };

  const handleStart = () => {
    clearDemoQuery();
    setSessionQuestions(generateQuizSession());
    setAnswers([]);
    setCurrentIndex(0);
    setSelectedOptionId(null);
    setScreen('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectOption = (optionId: string) => {
    if (selectedOptionId !== null) return;
    setSelectedOptionId(optionId);

    if (currentQuestion.type === 'experience') {
      const chosen = currentQuestion.options.find((opt) => opt.id === optionId);
      setAnswers((prev) => [
        ...prev,
        {
          questionId: currentQuestion.id,
          type: 'experience',
          category: 'experience',
          selectedOptionId: optionId,
          experienceWeight: chosen?.weight ?? 1,
        },
      ]);
    } else {
      setAnswers((prev) => [
        ...prev,
        {
          questionId: currentQuestion.id,
          type: 'knowledge',
          category: currentQuestion.category,
          selectedOptionId: optionId,
          isCorrect: optionId === currentQuestion.correctOptionId,
        },
      ]);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < sessionQuestions.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOptionId(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setScreen('follow');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleRevealResult = () => {
    setScreen('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGoHome = () => {
    clearDemoQuery();
    setAnswers([]);
    setCurrentIndex(0);
    setSelectedOptionId(null);
    setScreen('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resultSummary = useMemo(() => {
    if (screen !== 'result') return null;
    return calculateQuizResult(answers, sessionQuestions);
  }, [screen, answers, sessionQuestions]);

  if (screen === 'home') {
    return <HomeScreen onStart={handleStart} />;
  }

  if (screen === 'quiz') {
    return (
      <QuizScreen
        question={currentQuestion}
        currentIndex={currentIndex}
        totalQuestions={sessionQuestions.length}
        selectedOptionId={selectedOptionId}
        onSelectOption={handleSelectOption}
        onNext={handleNext}
        onGoHome={handleGoHome}
      />
    );
  }

  if (screen === 'follow') {
    return <FollowScreen onContinue={handleRevealResult} onGoHome={handleGoHome} />;
  }

  return resultSummary ? (
    <ResultScreen result={resultSummary} onRestart={handleStart} onGoHome={handleGoHome} />
  ) : null;
}

export default App;
