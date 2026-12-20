import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Compass,
  Home,
  Lightbulb,
  MapPin,
  Sparkles,
  Train,
  Utensils,
  XCircle,
} from 'lucide-react';
import { CATEGORY_LABELS } from '../data/questions';
import type { QuestionCategory, QuizQuestion } from '../types/quiz';

interface QuizScreenProps {
  question: QuizQuestion;
  currentIndex: number;
  totalQuestions: number;
  selectedOptionId: string | null;
  onSelectOption: (optionId: string) => void;
  onNext: () => void;
  onGoHome: () => void;
}

const CHOICE_LABELS = ['ก', 'ข', 'ค', 'ง'] as const;

const CATEGORY_ICONS: Record<QuestionCategory, typeof Train> = {
  experience: Sparkles,
  trains: Train,
  geography: MapPin,
  food: Utensils,
  culture: Compass,
  seasons: Calendar,
};

export function QuizScreen({
  question,
  currentIndex,
  totalQuestions,
  selectedOptionId,
  onSelectOption,
  onNext,
  onGoHome,
}: QuizScreenProps) {
  const hasAnswered = selectedOptionId !== null;
  const progressPercent = ((currentIndex + (hasAnswered ? 1 : 0)) / totalQuestions) * 100;
  const CategoryIcon = CATEGORY_ICONS[question.category];
  const isLastQuestion = currentIndex === totalQuestions - 1;

  const isExperience = question.type === 'experience';
  const selectedExperienceOption =
    isExperience && selectedOptionId
      ? question.options.find((opt) => opt.id === selectedOptionId)
      : null;

  const isKnowledgeCorrect =
    !isExperience && hasAnswered && selectedOptionId === question.correctOptionId;

  return (
    <main className="min-h-[100dvh] flex flex-col items-center justify-center px-3 py-3 sm:px-4 sm:py-8">
      <div className="w-full max-w-md sm:max-w-2xl">
        {/* Top Progress Header */}
        <header className="mb-2.5 sm:mb-4 rounded-2xl bg-[#FFFDF9]/95 backdrop-blur-sm px-4 py-2.5 sm:px-5 sm:py-3.5 editorial-border shadow-sm">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-xs sm:text-base font-extrabold text-[#1E3A5F]">
              ข้อที่ {currentIndex + 1}{' '}
              <span className="font-medium text-[#5C5852]">/ {totalQuestions}</span>
            </span>

            <div
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 sm:px-3 sm:py-1 text-[11px] sm:text-xs font-semibold border ${
                isExperience
                  ? 'bg-[#C5A059]/15 text-[#876421] border-[#C5A059]/35'
                  : 'bg-[#1E3A5F]/8 text-[#1E3A5F] border-[#1E3A5F]/15'
              }`}
            >
              <CategoryIcon className="h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0" />
              <span className="truncate">หมวด: {CATEGORY_LABELS[question.category]}</span>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="h-1.5 sm:h-2 w-full overflow-hidden rounded-full bg-[#ECE4D7]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#1E3A5F] via-[#D9381E] to-[#C5A059] transition-all duration-500 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </header>

        {/* Question Card */}
        <section
          key={question.id}
          className="animate-fade-slide-up rounded-2xl sm:rounded-3xl bg-[#FFFDF9] p-4 sm:p-8 editorial-border shadow-[0_18px_50px_-20px_rgba(30,58,95,0.14)]"
        >
          {/* Question Type Tag */}
          <div className="mb-1.5 sm:mb-2.5 flex items-center justify-between">
            <span className="text-[11px] sm:text-xs font-semibold tracking-wide text-[#5C5852]">
              {isExperience
                ? 'คำถามวัดประสบการณ์จริง (ไม่มีถูกหรือผิด)'
                : 'คำถามวัดความรู้สายเที่ยวญี่ปุ่น'}
            </span>
            <span className="text-[11px] sm:text-xs font-mono text-[#C5A059] font-semibold">
              #{String(currentIndex + 1).padStart(2, '0')}
            </span>
          </div>

          {/* Question Text */}
          <h2 className="text-base sm:text-2xl font-bold text-[#1C1B19] leading-[1.38] sm:leading-[1.45]">
            {question.question}
          </h2>

          {isExperience && question.subtitle && (
            <p className="mt-1 text-xs sm:text-sm text-[#5C5852]">{question.subtitle}</p>
          )}

          {/* Options List */}
          <div className="mt-3.5 sm:mt-5 space-y-2 sm:space-y-3">
            {question.options.map((option, idx) => {
              const isSelected = selectedOptionId === option.id;
              const isCorrectChoice = !isExperience && option.id === question.correctOptionId;

              let cardClasses =
                'bg-white border-[#1E3A5F]/15 hover:border-[#1E3A5F]/45 hover:bg-[#FAF6F0]/70 text-[#1C1B19]';
              let badgeClasses = 'bg-[#FAF6F0] text-[#1E3A5F] border-[#1E3A5F]/15';

              if (hasAnswered) {
                if (isExperience) {
                  if (isSelected) {
                    cardClasses = 'bg-[#1E3A5F] border-[#1E3A5F] text-white shadow-md';
                    badgeClasses = 'bg-[#C5A059] text-[#1C1B19] border-transparent';
                  } else {
                    cardClasses = 'bg-white/60 border-[#1E3A5F]/10 text-[#5C5852] opacity-60';
                    badgeClasses = 'bg-[#FAF6F0] text-[#5C5852] border-[#1E3A5F]/10';
                  }
                } else {
                  if (isCorrectChoice) {
                    cardClasses =
                      'bg-emerald-50/90 border-emerald-600 text-emerald-950 shadow-sm';
                    badgeClasses = 'bg-emerald-600 text-white border-transparent';
                  } else if (isSelected && !isCorrectChoice) {
                    cardClasses = 'bg-[#D9381E]/8 border-[#D9381E] text-[#8E200F]';
                    badgeClasses = 'bg-[#D9381E] text-white border-transparent';
                  } else {
                    cardClasses = 'bg-white/60 border-[#1E3A5F]/10 text-[#5C5852] opacity-55';
                    badgeClasses = 'bg-[#FAF6F0] text-[#5C5852] border-[#1E3A5F]/10';
                  }
                }
              }

              return (
                <button
                  key={option.id}
                  type="button"
                  disabled={hasAnswered}
                  onClick={() => onSelectOption(option.id)}
                  className={`w-full flex items-start gap-2.5 sm:gap-3.5 rounded-xl sm:rounded-2xl border-2 px-3 py-2.5 sm:px-5 sm:py-3.5 text-left transition-all duration-200 ${cardClasses} ${
                    hasAnswered ? 'cursor-default' : 'cursor-pointer active:scale-[0.99]'
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-6 w-6 sm:h-7 sm:w-7 shrink-0 items-center justify-center rounded-md sm:rounded-lg border text-xs sm:text-sm font-bold transition-colors ${badgeClasses}`}
                  >
                    {CHOICE_LABELS[idx]}
                  </span>

                  <span className="flex-1 text-[13px] sm:text-base font-medium leading-snug sm:leading-relaxed">
                    {option.text}
                  </span>

                  {hasAnswered && !isExperience && isCorrectChoice && (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 sm:h-5 sm:w-5 shrink-0 text-emerald-600" />
                  )}
                  {hasAnswered && !isExperience && isSelected && !isCorrectChoice && (
                    <XCircle className="mt-0.5 h-4 w-4 sm:h-5 sm:w-5 shrink-0 text-[#D9381E]" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Feedback Area */}
          {hasAnswered && (
            <div className="mt-3.5 sm:mt-5 animate-pop-in">
              {isExperience && selectedExperienceOption ? (
                <div className="rounded-xl sm:rounded-2xl bg-[#FAF6F0] border border-[#C5A059]/45 px-3.5 py-2.5 sm:p-4">
                  <div className="flex items-center gap-1.5 text-[11px] sm:text-xs font-bold text-[#8C6B29] mb-1">
                    <Sparkles className="h-3.5 w-3.5 text-[#C5A059]" />
                    <span>บันทึกสไตล์การเที่ยวของคุณแล้ว</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#1C1B19] leading-snug sm:leading-relaxed font-medium">
                    {selectedExperienceOption.reaction}
                  </p>
                </div>
              ) : (
                !isExperience && (
                  <div
                    className={`rounded-xl sm:rounded-2xl border px-3.5 py-2.5 sm:p-4 ${
                      isKnowledgeCorrect
                        ? 'bg-emerald-50/70 border-emerald-200'
                        : 'bg-[#FAF6F0] border-[#D9381E]/30'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 mb-1">
                      <Lightbulb
                        className={`h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 ${
                          isKnowledgeCorrect ? 'text-emerald-700' : 'text-[#D9381E]'
                        }`}
                      />
                      <span
                        className={`text-xs sm:text-sm font-bold ${
                          isKnowledgeCorrect ? 'text-emerald-800' : 'text-[#D9381E]'
                        }`}
                      >
                        {isKnowledgeCorrect ? 'ถูกต้องเป๊ะ!' : 'เฉลยไว้เก็บเป็นความรู้!'} • เกร็ดความรู้สายเที่ยว
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#2D2A26] leading-snug sm:leading-relaxed">
                      {question.triviaTip}
                    </p>
                  </div>
                )
              )}

              {/* Next Button */}
              <button
                type="button"
                onClick={onNext}
                className="mt-3 sm:mt-4 w-full flex items-center justify-center gap-2 rounded-xl sm:rounded-2xl bg-[#1E3A5F] px-5 py-3 sm:py-3.5 text-sm sm:text-base font-bold text-white shadow-[0_10px_24px_-10px_rgba(30,58,95,0.6)] transition-all duration-200 hover:bg-[#142842] hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
              >
                <span>{isLastQuestion ? 'สรุปผลระดับแฟนพันธุ์แท้ของฉัน' : 'ข้อถัดไป'}</span>
                <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5" />
              </button>
            </div>
          )}
        </section>

        {/* Subtle Back to Home Link Below Card */}
        <div className="mt-3 sm:mt-4 flex justify-center">
          <button
            type="button"
            onClick={onGoHome}
            className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium text-[#5C5852] transition-colors hover:bg-[#1E3A5F]/8 hover:text-[#1E3A5F] cursor-pointer"
          >
            <Home className="h-3.5 w-3.5" />
            <span>กลับหน้าแรก</span>
          </button>
        </div>
      </div>
    </main>
  );
}
