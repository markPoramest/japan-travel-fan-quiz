import { useState } from 'react';
import { ArrowRight, CheckCircle2, ExternalLink, Heart, Home, Sparkles } from 'lucide-react';
import followMascot from '../assets/tier-2-cover.jpg';

interface FollowScreenProps {
  onContinue: () => void;
  onGoHome: () => void;
}

const FACEBOOK_PAGE_URL = 'https://www.facebook.com/marknonihontabi';

export function FollowScreen({ onContinue, onGoHome }: FollowScreenProps) {
  const [hasClickedFollow, setHasClickedFollow] = useState(false);

  return (
    <main className="min-h-[100dvh] flex flex-col items-center justify-center px-3 py-4 sm:px-4 sm:py-8">
      <div className="w-full max-w-md animate-fade-slide-up">
        <div className="relative overflow-hidden rounded-3xl sm:rounded-[2rem] bg-[#FFFDF9] editorial-border shadow-[0_24px_64px_-22px_rgba(30,58,95,0.22)]">
          {/* Top Editorial Accent Bar */}
          <div className="h-2 w-full bg-gradient-to-r from-[#1E3A5F] via-[#D9381E] to-[#C5A059]" />

          <div className="px-6 py-6 sm:px-8 sm:py-8 text-center">
            {/* Completed Pill */}
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#C5A059]/18 px-3.5 py-1 text-xs font-bold text-[#8C6B29]">
              <Sparkles className="h-3.5 w-3.5 text-[#D9381E]" />
              <span>ตอบครบ 30 ข้อเรียบร้อยแล้ว!</span>
            </div>

            {/* Expressive Mascot Showcase */}
            <div className="mt-4 flex justify-center">
              <div className="relative">
                {/* Cute Speech Bubble */}
                <div className="absolute -right-10 -top-2 z-10 rounded-2xl rounded-bl-sm bg-[#D9381E] px-2.5 py-1 text-[10px] font-bold text-white shadow-md rotate-[4deg]">
                  ฝากติดตามด้วยน้า~
                </div>

                <div className="h-32 w-32 sm:h-36 sm:w-36 overflow-hidden rounded-full bg-[#FAF6F0] border-2 border-[#C5A059]/60 shadow-[0_12px_28px_-10px_rgba(30,58,95,0.28)]">
                  <img
                    src={followMascot}
                    alt="Mark no Nihon Tabi"
                    className="h-full w-full object-cover object-left translate-x-[6%] scale-[1.08] select-none"
                  />
                </div>

                {/* Floating Heart Accent */}
                <div
                  aria-hidden="true"
                  className="absolute -bottom-1 -left-1 flex h-8 w-8 items-center justify-center rounded-full bg-[#FFFDF9] border border-[#D9381E]/25 shadow-sm"
                >
                  <Heart className="h-4 w-4 text-[#D9381E] fill-[#D9381E]" />
                </div>
              </div>
            </div>

            {/* Heading & Message */}
            <h1 className="mt-5 text-2xl sm:text-3xl font-extrabold text-[#1C1B19] leading-tight">
              ผลลัพธ์ของคุณ<span className="text-[#D9381E]">พร้อมแล้ว!</span>
            </h1>

            <p className="mt-2.5 text-xs sm:text-sm text-[#5C5852] leading-relaxed">
              ก่อนไปดูว่าคุณได้ฉายาแฟนพันธุ์แท้ระดับไหน แวะกดติดตามเพจ{' '}
              <strong className="text-[#1E3A5F]">Mark no Nihon Tabi</strong>{' '}
              ไว้รับเกร็ดเที่ยวญี่ปุ่น เมืองรองลับๆ และรีวิวจัดเต็มด้วยนะครับ
            </p>

            {/* Single Unified Clickable Facebook Follow Card */}
            <div className="mt-5 space-y-3">
              <a
                href={FACEBOOK_PAGE_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setHasClickedFollow(true)}
                className="group w-full rounded-2xl bg-[#FAF6F0] p-3.5 border-2 border-[#1877F2]/30 text-left flex items-center gap-3 transition-all duration-200 hover:border-[#1877F2] hover:bg-[#1877F2]/[0.05] hover:-translate-y-0.5 shadow-sm cursor-pointer"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#1877F2] text-white shadow-sm transition-transform duration-200 group-hover:scale-105">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-6 w-6 fill-current"
                    aria-hidden="true"
                  >
                    <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.84c0-2.52 1.49-3.91 3.78-3.91 1.09 0 2.24.2 2.24.2v2.47h-1.26c-1.24 0-1.63.78-1.63 1.57v1.89h2.78l-.44 2.91h-2.34V22c4.78-.76 8.43-4.92 8.43-9.94Z" />
                  </svg>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="text-sm font-extrabold text-[#1C1B19] truncate">
                    Mark no Nihon Tabi
                  </div>
                  <div className="text-[11px] text-[#5C5852] truncate">
                    facebook.com/marknonihontabi
                  </div>
                </div>

                <span className="shrink-0 inline-flex items-center gap-1 rounded-xl bg-[#1877F2] px-3 py-1.5 text-xs font-bold text-white shadow-sm transition-colors group-hover:bg-[#1465D1]">
                  <span>กดติดตาม</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </span>
              </a>

              {hasClickedFollow && (
                <div className="flex items-center justify-center gap-1.5 text-xs font-semibold text-emerald-700 animate-pop-in">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>ขอบคุณที่กดติดตามนะครับ! กดดูผลลัพธ์ด้านล่างได้เลย</span>
                </div>
              )}

              <button
                type="button"
                onClick={onContinue}
                className={`w-full flex items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-sm sm:text-base font-bold transition-all duration-200 cursor-pointer ${
                  hasClickedFollow
                    ? 'bg-[#D9381E] text-white shadow-[0_12px_26px_-8px_rgba(217,56,30,0.55)] hover:bg-[#B52B15] hover:-translate-y-0.5'
                    : 'bg-[#1E3A5F] text-white shadow-[0_10px_24px_-10px_rgba(30,58,95,0.5)] hover:bg-[#142842] hover:-translate-y-0.5'
                }`}
              >
                <span>
                  {hasClickedFollow ? 'เปิดดูผลลัพธ์ของฉันเลย!' : 'ติดตามแล้ว • ดูผลลัพธ์ของฉัน'}
                </span>
                <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Subtle Back to Home Link */}
        <div className="mt-3 flex justify-center">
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
