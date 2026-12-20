import { useEffect, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { toPng } from 'html-to-image';
import { BookOpen, Check, Compass, Download, Home, RotateCcw, Sparkles, X } from 'lucide-react';
import tier1Cover from '../assets/tier-1-cover.jpg';
import tier2Cover from '../assets/tier-2-cover.jpg';
import tier3Cover from '../assets/tier-3-cover.jpg';
import tier4Cover from '../assets/tier-4-cover.jpg';
import tier5Cover from '../assets/tier-5-cover.jpg';
import type { QuizResultSummary, TravelerTier } from '../types/quiz';
import { CategoryRadarChart } from './CategoryRadarChart';

interface ResultScreenProps {
  result: QuizResultSummary;
  onRestart: () => void;
  onGoHome: () => void;
}

const TIER_COVERS: Record<TravelerTier['level'], string> = {
  1: tier1Cover,
  2: tier2Cover,
  3: tier3Cover,
  4: tier4Cover,
  5: tier5Cover,
};

function isMobileOrTablet(): boolean {
  if (typeof navigator === 'undefined') return false;
  return (
    /iPhone|iPad|iPod|Android/i.test(navigator.userAgent) ||
    (navigator.maxTouchPoints > 1 && /Macintosh/i.test(navigator.userAgent))
  );
}

function dataUrlToFile(dataUrl: string, filename: string): File {
  const [header, base64] = dataUrl.split(',');
  const mimeMatch = header.match(/:(.*?);/);
  const mime = mimeMatch ? mimeMatch[1] : 'image/png';
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new File([bytes], filename, { type: mime });
}

export function ResultScreen({ result, onRestart, onGoHome }: ResultScreenProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isExporting, setIsExporting] = useState(false);
  const [exportDone, setExportDone] = useState(false);
  const [previewDataUrl, setPreviewDataUrl] = useState<string | null>(null);
  const [inlineCoverSrc, setInlineCoverSrc] = useState<string | null>(null);

  const { tier } = result;
  const coverImage = TIER_COVERS[tier.level];

  // Pre-inline cover image as base64 data URL so iOS Safari html-to-image never drops the mascot
  useEffect(() => {
    let cancelled = false;
    fetch(coverImage)
      .then((res) => res.blob())
      .then(
        (blob) =>
          new Promise<string>((resolve, reject) => {
            const reader = new FileReader();
            reader.onloadend = () => resolve(String(reader.result));
            reader.onerror = reject;
            reader.readAsDataURL(blob);
          })
      )
      .then((dataUrl) => {
        if (!cancelled) setInlineCoverSrc(dataUrl);
      })
      .catch(() => {
        if (!cancelled) setInlineCoverSrc(coverImage);
      });
    return () => {
      cancelled = true;
    };
  }, [coverImage]);

  useEffect(() => {
    const colors = ['#D9381E', '#C5A059', '#1E3A5F', '#F2EBE0'];
    confetti({
      particleCount: 65,
      spread: 75,
      origin: { y: 0.55 },
      colors,
    });

    const timer = window.setTimeout(() => {
      confetti({
        particleCount: 38,
        angle: 60,
        spread: 55,
        origin: { x: 0.1, y: 0.65 },
        colors,
      });
      confetti({
        particleCount: 38,
        angle: 120,
        spread: 55,
        origin: { x: 0.9, y: 0.65 },
        colors,
      });
    }, 320);

    return () => window.clearTimeout(timer);
  }, []);

  const triggerFileDownload = (dataUrl: string, filename: string) => {
    const link = document.createElement('a');
    link.download = filename;
    link.href = dataUrl;
    link.click();
  };

  const handleSaveImage = async () => {
    if (!cardRef.current || isExporting) return;

    const filename = `mark-no-nihon-tabi-story-${result.tier.id}.png`;

    try {
      setIsExporting(true);
      setExportDone(false);

      // Ensure fonts & images inside the card are fully decoded before capture
      if (document.fonts && document.fonts.ready) {
        await document.fonts.ready;
      }
      const imgs = Array.from(cardRef.current.querySelectorAll('img'));
      await Promise.all(
        imgs.map((img) =>
          img.complete
            ? img.decode?.().catch(() => undefined)
            : new Promise((resolve) => {
                img.onload = resolve;
                img.onerror = resolve;
              })
        )
      );

      // Scale dynamically so exported PNG is always crisp 1080 x 1920 px (IG Story 9:16)
      const currentWidth = cardRef.current.offsetWidth || 390;
      const targetPixelRatio = Math.max(2, 1080 / currentWidth);
      const exportOptions = {
        pixelRatio: targetPixelRatio,
        backgroundColor: '#FAF6F0',
        skipAutoScale: true,
      };

      // iOS Safari WebKit warm-up pass: ensures embedded fonts & base64 images paint on the final capture
      if (isMobileOrTablet()) {
        await toPng(cardRef.current, exportOptions).catch(() => undefined);
      }

      const dataUrl = await toPng(cardRef.current, exportOptions);

      if (isMobileOrTablet()) {
        const file = dataUrlToFile(dataUrl, filename);
        const nav = navigator as Navigator & {
          canShare?: (data: ShareData) => boolean;
        };

        if (typeof nav.share === 'function' && nav.canShare?.({ files: [file] })) {
          try {
            await nav.share({
              files: [file],
              title: `แฟนพันธุ์แท้ คนเที่ยวญี่ปุ่น — ${result.tier.title}`,
            });
            setExportDone(true);
            window.setTimeout(() => setExportDone(false), 3000);
            return;
          } catch (shareError) {
            // User dismissed the native share sheet — do not force download
            if (shareError instanceof Error && shareError.name === 'AbortError') {
              return;
            }
            // Fallback for in-app browsers where share fails: show long-press save modal
            setPreviewDataUrl(dataUrl);
            return;
          }
        }

        // Fallback for Facebook / LINE in-app browsers on iPhone: long-press image to Save to Photos
        setPreviewDataUrl(dataUrl);
        return;
      }

      // Desktop browsers: direct PNG download
      triggerFileDownload(dataUrl, filename);
      setExportDone(true);
      window.setTimeout(() => setExportDone(false), 3000);
    } catch (error) {
      console.error('Failed to export result card:', error);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <main className="min-h-[100dvh] flex flex-col items-center justify-center px-3 py-5 sm:py-8">
      <div className="w-full max-w-[390px] sm:max-w-[420px] animate-fade-slide-up">
        {/* Exportable 9:16 IG Story Poster Card */}
        <div
          ref={cardRef}
          className="relative aspect-[9/16] w-full flex flex-col overflow-hidden rounded-[1.75rem] bg-[#FFFDF9] editorial-border shadow-[0_24px_64px_-20px_rgba(30,58,95,0.24)]"
        >
          {/* 1. SPLIT HERO COVER: Celebratory Mascot (Left) + Tier Title & Score (Right) */}
          <div className="relative aspect-[16/9] w-full shrink-0 overflow-hidden bg-[#FAF6F0]">
            <img
              src={inlineCoverSrc ?? coverImage}
              alt={`${tier.title} — Mark no Nihon Tabi`}
              loading="eager"
              decoding="sync"
              className="h-full w-full object-cover object-left select-none"
            />

            {/* Subtle Japanese Editorial Watermark & Seigaiha Accent on Right Side */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-[60%] overflow-hidden"
            >
              {/* Soft warm gold glow */}
              <div className="absolute -right-8 -top-8 h-36 w-36 rounded-full bg-[#C5A059]/14 blur-2xl" />
              <div className="absolute -bottom-6 right-8 h-24 w-24 rounded-full bg-[#D9381E]/8 blur-xl" />

              {/* Subtle Seigaiha wave corner pattern */}
              <svg
                viewBox="0 0 180 120"
                className="absolute bottom-0 right-0 h-24 w-36 opacity-50"
                fill="none"
              >
                <g stroke="#C5A059" strokeOpacity="0.28" strokeWidth="1.1">
                  <path d="M20 120a30 30 0 0 1 60 0M80 120a30 30 0 0 1 60 0M140 120a30 30 0 0 1 60 0" />
                  <path d="M50 120a30 30 0 0 1 60 0M110 120a30 30 0 0 1 60 0" />
                  <path d="M50 96a24 24 0 0 1 48 0M110 96a24 24 0 0 1 48 0" />
                </g>
              </svg>

              {/* Delicate Gold Corner Frame Accent */}
              <div className="absolute top-2.5 right-2.5 h-6 w-6 border-t-[1.5px] border-r-[1.5px] border-[#C5A059]/45 rounded-tr-lg" />
            </div>

            {/* Right-side Typography Column */}
            <div className="absolute z-10 inset-y-0 right-0 w-[57%] flex flex-col justify-center pr-4 pl-1.5 py-3 text-left">
              {/* Top Mini Level Badge */}
              <div className="flex items-center mb-1.5">
                <span className="inline-flex items-center gap-1 rounded-full bg-[#C5A059]/20 px-2.5 py-0.5 text-[9.5px] font-extrabold tracking-wider text-[#8C6B29]">
                  <Sparkles className="h-2.5 w-2.5 text-[#D9381E]" />
                  LEVEL {tier.level} / 5
                </span>
              </div>

              {/* Celebratory Tier Title */}
              <h1 className="text-[1.22rem] sm:text-[1.45rem] font-extrabold text-[#D9381E] leading-[1.18] tracking-tight">
                {tier.title}!
              </h1>

              {/* Subtitle */}
              <p className="mt-1 text-[10px] sm:text-[11px] font-semibold text-[#1E3A5F] leading-snug line-clamp-2">
                {tier.subtitle}
              </p>

              {/* Total Score Pill */}
              <div className="mt-2.5 inline-flex items-baseline gap-1.5 self-start rounded-xl bg-[#1E3A5F] px-3 py-1 text-white shadow-sm whitespace-nowrap">
                <span className="text-[9.5px] font-medium text-[#FAF6F0]/80">คะแนนรวม</span>
                <span className="text-lg sm:text-xl font-extrabold leading-none">
                  {result.totalScore}
                </span>
                <span className="text-[10px] font-bold text-[#C5A059]">/ 100</span>
              </div>
            </div>
          </div>

          {/* 2. BOARDING-PASS PERFORATED DIVIDER */}
          <div className="relative flex items-center bg-[#FFFDF9]">
            <div
              aria-hidden="true"
              className="h-4 w-2 rounded-r-full bg-[#FAF6F0] border-y border-r border-[#1E3A5F]/15 -ml-px"
            />
            <div className="flex-1 border-t border-dashed border-[#C5A059]/60 mx-2" />
            <div
              aria-hidden="true"
              className="h-4 w-2 rounded-l-full bg-[#FAF6F0] border-y border-l border-[#1E3A5F]/15 -mr-px"
            />
          </div>

          {/* 3. EDITORIAL PASSPORT BODY */}
          <div className="relative flex-1 min-h-0 flex flex-col justify-between bg-gradient-to-b from-[#FFFDF9] via-[#FFFDF9] to-[#F7F1E6]/90 px-4 sm:px-5 pt-2 pb-3.5 overflow-hidden">
            {/* Subtle Japanese decorative background wave at bottom of card */}
            <svg
              aria-hidden="true"
              viewBox="0 0 400 80"
              className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-14 opacity-35"
              fill="none"
            >
              <g stroke="#1E3A5F" strokeOpacity="0.08" strokeWidth="1">
                <path d="M0 80a40 40 0 0 1 80 0M80 80a40 40 0 0 1 80 0M160 80a40 40 0 0 1 80 0M240 80a40 40 0 0 1 80 0M320 80a40 40 0 0 1 80 0" />
                <path d="M40 80a40 40 0 0 1 80 0M120 80a40 40 0 0 1 80 0M200 80a40 40 0 0 1 80 0M280 80a40 40 0 0 1 80 0" />
              </g>
            </svg>

            {/* Personality Description (Fixed 2-line height across all tiers) */}
            <p className="relative z-10 text-[10.5px] sm:text-[11.5px] text-[#2D2A26] leading-snug text-center line-clamp-2">
              {tier.description}
            </p>

            {/* Compact 2-Column Score Pills */}
            <div className="relative z-10 mt-1.5 grid grid-cols-2 gap-2">
              <div className="rounded-xl bg-[#FAF6F0] px-2.5 py-1.5 border border-[#1E3A5F]/10">
                <div className="flex items-center justify-between text-[10px] font-bold text-[#1E3A5F]">
                  <span className="inline-flex items-center gap-1">
                    <BookOpen className="h-3 w-3 text-[#D9381E]" />
                    ความรู้
                  </span>
                  <span className="text-[#D9381E]">{result.knowledgePercent}%</span>
                </div>
                <div className="mt-0.5 flex items-baseline justify-between">
                  <span className="text-sm sm:text-base font-extrabold text-[#1C1B19]">
                    {result.knowledgeCorrect}
                    <span className="text-[10px] font-medium text-[#5C5852]">
                      /{result.knowledgeTotal} ข้อ
                    </span>
                  </span>
                  <span className="text-[9px] text-[#5C5852]">70%</span>
                </div>
                <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-[#E6DDD0]">
                  <div
                    className="h-full rounded-full bg-[#D9381E]"
                    style={{ width: `${result.knowledgePercent}%` }}
                  />
                </div>
              </div>

              <div className="rounded-xl bg-[#FAF6F0] px-2.5 py-1.5 border border-[#1E3A5F]/10">
                <div className="flex items-center justify-between text-[10px] font-bold text-[#1E3A5F]">
                  <span className="inline-flex items-center gap-1">
                    <Compass className="h-3 w-3 text-[#C5A059]" />
                    ประสบการณ์
                  </span>
                  <span className="text-[#8C6B29]">{result.experiencePercent}%</span>
                </div>
                <div className="mt-0.5 flex items-baseline justify-between">
                  <span className="text-sm sm:text-base font-extrabold text-[#1C1B19]">
                    {result.experienceScore}
                    <span className="text-[10px] font-medium text-[#5C5852]">
                      /{result.experienceMax}
                    </span>
                  </span>
                  <span className="text-[9px] text-[#5C5852]">30%</span>
                </div>
                <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-[#E6DDD0]">
                  <div
                    className="h-full rounded-full bg-[#C5A059]"
                    style={{ width: `${result.experiencePercent}%` }}
                  />
                </div>
              </div>
            </div>

            {/* 5-Axis Radar Chart Showcase */}
            <div className="relative z-10 mt-1.5 rounded-2xl bg-[#FAF6F0]/85 px-2.5 pt-2 pb-1 border border-[#1E3A5F]/10">
              <div className="text-center text-[10px] font-bold tracking-wide text-[#1E3A5F]">
                พลังความรู้สายเที่ยวญี่ปุ่น 5 หมวด
              </div>
              <CategoryRadarChart scores={result.categoryScores} />
            </div>

            {/* Recommended Next Trip */}
            <div className="relative z-10 mt-1.5 rounded-xl bg-[#1E3A5F]/[0.05] border border-[#1E3A5F]/10 px-2.5 py-1.5 flex items-start gap-2">
              <Compass className="h-3.5 w-3.5 shrink-0 text-[#D9381E] mt-0.5" />
              <p className="text-[10px] text-[#2D2A26] leading-snug line-clamp-2">
                {tier.recommendedNext}
              </p>
            </div>

            {/* Editorial Signature Footer */}
            <div className="relative z-10 mt-1.5 pt-2 border-t border-[#1E3A5F]/12 flex items-center justify-between gap-2 text-[10px] shrink-0 whitespace-nowrap">
              <span className="font-extrabold text-[#1E3A5F]">
                แฟนพันธุ์แท้ คนเที่ยวญี่ปุ่น
              </span>
              <span className="font-bold text-[#8C6B29]">By Mark no Nihon Tabi</span>
            </div>
          </div>
        </div>

        {/* Action Controls Outside the Exportable IG Story Card */}
        <div className="mt-4 space-y-2.5">
          <button
            type="button"
            onClick={handleSaveImage}
            disabled={isExporting}
            className="w-full flex items-center justify-center gap-2 rounded-2xl bg-[#D9381E] px-5 py-3.5 text-sm sm:text-base font-bold text-white shadow-[0_12px_26px_-8px_rgba(217,56,30,0.55)] transition-all duration-200 hover:bg-[#B52B15] hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-65 cursor-pointer"
          >
            {exportDone ? (
              <>
                <Check className="h-5 w-5" />
                <span>บันทึกภาพเรียบร้อยแล้ว!</span>
              </>
            ) : (
              <>
                <Download className="h-5 w-5" />
                <span>{isExporting ? 'กำลังสร้างไฟล์ภาพ...' : 'บันทึกภาพผลลัพธ์'}</span>
              </>
            )}
          </button>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={onRestart}
              className="flex items-center justify-center gap-1.5 rounded-2xl bg-[#FFFDF9] px-4 py-3 text-xs sm:text-sm font-bold text-[#1E3A5F] border border-[#1E3A5F]/20 transition-all duration-200 hover:border-[#1E3A5F] hover:bg-[#1E3A5F] hover:text-white cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              <span>เล่นใหม่อีกครั้ง</span>
            </button>

            <button
              type="button"
              onClick={onGoHome}
              className="flex items-center justify-center gap-1.5 rounded-2xl bg-[#FFFDF9] px-4 py-3 text-xs sm:text-sm font-bold text-[#5C5852] border border-[#1E3A5F]/15 transition-all duration-200 hover:border-[#1E3A5F]/40 hover:text-[#1E3A5F] cursor-pointer"
            >
              <Home className="h-4 w-4" />
              <span>กลับหน้าแรก</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile / In-App Browser Save-to-Photos Fallback Modal */}
      {previewDataUrl && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#142842]/80 backdrop-blur-sm p-4 animate-pop-in"
          onClick={() => setPreviewDataUrl(null)}
        >
          <div
            className="relative w-full max-w-sm rounded-3xl bg-[#FFFDF9] p-4 shadow-2xl border border-[#1E3A5F]/15"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-2 mb-2.5">
              <span className="text-xs font-extrabold text-[#1E3A5F]">
                กดค้างที่รูปแล้วเลือก &ldquo;บันทึกลงรูปภาพ&rdquo;
              </span>
              <button
                type="button"
                onClick={() => setPreviewDataUrl(null)}
                aria-label="ปิดหน้าต่าง"
                className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FAF6F0] text-[#5C5852] hover:text-[#1C1B19] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="overflow-hidden rounded-2xl border border-[#1E3A5F]/12 bg-[#FAF6F0]">
              <img
                src={previewDataUrl}
                alt={`ผลลัพธ์ ${tier.title}`}
                className="w-full max-h-[68dvh] object-contain mx-auto"
              />
            </div>

            <button
              type="button"
              onClick={() => setPreviewDataUrl(null)}
              className="mt-3 w-full rounded-xl bg-[#1E3A5F] py-2.5 text-xs font-bold text-white cursor-pointer"
            >
              เสร็จสิ้น
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
