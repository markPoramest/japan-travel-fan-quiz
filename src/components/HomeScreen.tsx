import { ArrowRight, Award, ChevronRight, Crown, Sparkles } from 'lucide-react';
import coverMarkJapan from '../assets/cover-mark-japan.jpg';

interface HomeScreenProps {
  onStart: () => void;
}

const TIER_ROW_1 = ['มือใหม่หัดบิน', 'สายแลนด์มาร์ก', 'สายเที่ยวตัวตึง'];
const TIER_ROW_2 = ['เซียนญี่ปุ่นตัวจริง', 'ระดับตำนาน'];

export function HomeScreen({ onStart }: HomeScreenProps) {
  return (
    <main className="min-h-[100dvh] flex items-center justify-center px-3 py-2.5 sm:px-4 sm:py-6">
      <div className="w-full max-w-md sm:max-w-xl animate-fade-slide-up">
        <div className="relative overflow-hidden rounded-3xl sm:rounded-[2rem] bg-[#FFFDF9] editorial-border shadow-[0_20px_60px_-20px_rgba(30,58,95,0.22)]">
          {/* Generated Mascot Cover Image */}
          <div className="relative h-44 sm:h-auto sm:aspect-[16/9] w-full overflow-hidden bg-[#FAF6F0]">
            <img
              src={coverMarkJapan}
              alt="แฟนพันธุ์แท้ คนเที่ยวญี่ปุ่น By Mark no Nihon Tabi"
              className="h-full w-full object-cover object-[50%_22%] select-none"
            />

            {/* Minimal bottom edge blend so mascot hands & camera stay crisp */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-3.5 bg-gradient-to-t from-[#FFFDF9]/90 to-transparent"
            />

            {/* Top Editorial Badges */}
            <div className="absolute inset-x-0 top-0 flex items-start justify-between p-3 sm:p-4">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#1E3A5F]/85 backdrop-blur-md px-3 py-1 border border-[#FAF6F0]/30 shadow-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-[#D9381E]" />
                <span className="text-[10px] sm:text-xs font-semibold tracking-wider text-[#FAF6F0]">
                  MARK NO NIHON TABI
                </span>
              </div>

              {/* Traditional Vermilion Hanko Stamp */}
              <div
                aria-hidden="true"
                className="flex h-9 w-9 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-lg border-2 border-[#FAF6F0]/90 bg-[#D9381E]/95 text-[#FAF6F0] font-extrabold text-[10px] sm:text-xs leading-tight tracking-tighter shadow-md rotate-[-5deg] select-none"
              >
                <span className="text-center">
                  日本
                  <br />
                  旅通
                </span>
              </div>
            </div>
          </div>

          {/* Editorial Content Body */}
          <div className="px-5 pb-4 pt-2.5 sm:px-9 sm:pb-7 sm:pt-3.5">
            {/* Hero Title */}
            <div className="text-center">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#C5A059]/15 px-3 py-0.5 text-[11px] sm:text-xs font-bold text-[#8C6B29] mb-1.5">
                <Sparkles className="h-3 w-3 text-[#C5A059]" />
                <span>ท้าวัดกึ๋นและชั่วโมงบินสายเที่ยวญี่ปุ่นตัวจริง</span>
              </div>

              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#1C1B19] leading-[1.18]">
                แฟนพันธุ์แท้{' '}
                <span className="text-[#D9381E]">คนเที่ยวญี่ปุ่น</span>
              </h1>

              <p className="mt-1.5 max-w-md mx-auto text-xs sm:text-sm text-[#5C5852] leading-relaxed">
                เที่ยวญี่ปุ่นมากี่รอบแล้ว... รู้ลึกจริง หรือแค่ไปตามรีวิว? เช็กทั้ง{' '}
                <strong className="text-[#1E3A5F]">ความรู้รถไฟ อาหาร วัฒนธรรม</strong> และ{' '}
                <strong className="text-[#1E3A5F]">ประสบการณ์จริง</strong> ใน 30 ข้อรวดเดียว!
              </p>
            </div>

            {/* Balanced 5-Tier Progression Ladder */}
            <div className="mt-3 sm:mt-4 rounded-2xl border border-dashed border-[#C5A059]/60 bg-[#FAF6F0]/75 px-3 py-2 sm:px-4 sm:py-3">
              <div className="flex items-center justify-center mb-1.5">
                <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-bold text-[#8C6B29]">
                  <Award className="h-3.5 w-3.5 text-[#D9381E]" />
                  คุณอยู่ระดับไหนใน 5 ขั้นนี้?
                </span>
              </div>

              <div className="flex flex-col items-center gap-1.5">
                {/* Row 1: Tiers 1 -> 2 -> 3 */}
                <div className="flex flex-wrap items-center justify-center gap-1">
                  {TIER_ROW_1.map((label, idx) => (
                    <div key={label} className="inline-flex items-center gap-1">
                      <span className="rounded-full bg-[#FFFDF9] px-2.5 py-0.5 text-[10px] sm:text-xs font-semibold text-[#1E3A5F] border border-[#1E3A5F]/12">
                        {label}
                      </span>
                      {idx < TIER_ROW_1.length - 1 && (
                        <ChevronRight className="h-3 w-3 text-[#C5A059] shrink-0" />
                      )}
                    </div>
                  ))}
                </div>

                {/* Row 2: Tier 4 -> Tier 5 (Crowned Legend) */}
                <div className="flex items-center justify-center gap-1">
                  <ChevronRight className="h-3 w-3 text-[#C5A059] shrink-0" />
                  <span className="rounded-full bg-[#FFFDF9] px-2.5 py-0.5 text-[10px] sm:text-xs font-semibold text-[#1E3A5F] border border-[#1E3A5F]/12">
                    {TIER_ROW_2[0]}
                  </span>
                  <ChevronRight className="h-3 w-3 text-[#D9381E]/70 shrink-0" />
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#D9381E]/10 px-2.5 py-0.5 text-[10px] sm:text-xs font-bold text-[#D9381E] border border-[#D9381E]/30 shadow-[0_2px_8px_-3px_rgba(217,56,30,0.35)]">
                    <Crown className="h-3 w-3 text-[#C5A059] fill-[#C5A059]" />
                    {TIER_ROW_2[1]}
                  </span>
                </div>
              </div>
            </div>

            {/* Single Prominent CTA */}
            <div className="mt-3.5 sm:mt-5">
              <button
                type="button"
                onClick={onStart}
                className="group relative w-full overflow-hidden flex items-center justify-center gap-2.5 rounded-2xl bg-[#D9381E] px-6 py-3.5 sm:py-4 text-base sm:text-lg font-bold text-white shadow-[0_12px_26px_-8px_rgba(217,56,30,0.6)] transition-all duration-200 hover:bg-[#B52B15] hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
              >
                <span>เริ่มทดสอบ (30 ข้อ)</span>
                <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
              <p className="mt-2 text-center text-[10px] sm:text-xs text-[#5C5852]">
                เล่นเพลินๆ แค่ 5 นาที • เฉลยเกร็ดความรู้ทุกข้อ • By Mark no Nihon Tabi
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
