import type {
  CategoryScore,
  KnowledgeCategory,
  QuizQuestion,
  QuizResultSummary,
  TravelerTier,
  UserAnswer,
} from '../types/quiz';
import { KNOWLEDGE_CATEGORY_META } from './questions';

export const TRAVELER_TIERS: TravelerTier[] = [
  {
    id: 'beginner',
    level: 1,
    title: 'มือใหม่หัดบิน',
    japaneseStamp: '初心者',
    subtitle: 'นักฝันผู้กำลังออกสตาร์ทสู่แดนอาทิตย์อุทัย',
    minScore: 0,
    maxScore: 35,
    description:
      'คุณอาจเพิ่งเริ่มตกหลุมรักญี่ปุ่นหรือกำลังเตรียมตัวสำหรับทริปแรกสุดตื่นเต้น! ทุกซอกมุมของญี่ปุ่นยังเต็มไปด้วยเรื่องเซอร์ไพรส์ให้คุณออกไปค้นพบแบบสดใหม่',
    travelStyle: 'สายเริ่มต้นใจฟู — ชอบแลนด์มาร์กดัง คาเฟ่น่ารัก และเก็บบรรยากาศญี่ปุ่นแบบคลาสสิก',
    recommendedNext: 'แนะนำทริปแรก: โตเกียว–คาวากุจิโกะ หรือ โอซาก้า–เกียวโต เดินทางง่าย ของกินอร่อยครบ!',
  },
  {
    id: 'landmark',
    level: 2,
    title: 'นักท่องเที่ยวสายแลนด์มาร์ก',
    japaneseStamp: '定番旅',
    subtitle: 'เช็กอินเมืองฮิตครบ พร้อมขยับสเต็ปสู่ความลึกซึ้ง',
    minScore: 36,
    maxScore: 54,
    description:
      'คุณรู้จักญี่ปุ่นดีในระดับที่เอาตัวรอดได้สบายๆ เก็บแลนด์มาร์กเมืองหลักและของอร่อยยอดฮิตมาแล้วหลายจุด ตอนนี้ถึงเวลาลองขยับออกนอกเส้นทางเดิมๆ ดูบ้างแล้วล่ะ!',
    travelStyle: 'สายเช็กอินครบเครื่อง — รู้จังหวะช้อป รู้ร้านเด็ด และพร้อมเปิดรับเส้นทางใหม่ๆ',
    recommendedNext: 'แนะนำทริปถัดไป: คานาซาวะ–ทาคายามะ หรือ ฟุกุโอกะ–ยูฟุอิน ได้ฟีลเมืองเก่าและออนเซ็นสุดชิล',
  },
  {
    id: 'pro',
    level: 3,
    title: 'สายเที่ยวตัวตึง',
    japaneseStamp: '旅の達人',
    subtitle: 'ลุยเดี่ยวได้ วางรูทคล่อง เริ่มหลงรักเมืองรอง',
    minScore: 55,
    maxScore: 72,
    description:
      'คุณคือสายเที่ยวญี่ปุ่นตัวจริงที่เพื่อนๆ ต้องขอคำปรึกษา! เข้าใจระบบรถไฟ รู้มารยาทท้องถิ่น และเริ่มหลงใหลเสน่ห์ของเมืองรองที่คนไม่พลุกพล่านแล้ว',
    travelStyle: 'สายลุยมีสไตล์ — คำนวณพาสเป็น กล้าเข้าร้านโลคอล และอินกับวัฒนธรรมท้องถิ่น',
    recommendedNext: 'แนะนำทริปถัดไป: โทโฮคุ (อาโอโมริ–ยามากาตะ) หรือ เซโตะอุจิ (คากาวะ–นาโอชิมะ)',
  },
  {
    id: 'expert',
    level: 4,
    title: 'เซียนญี่ปุ่นตัวจริง',
    japaneseStamp: '日本通',
    subtitle: 'รู้ลึกรถไฟ อาหาร วัฒนธรรม ลุยได้ทุกภูมิภาค',
    minScore: 73,
    maxScore: 87,
    description:
      'ความรู้และประสบการณ์ญี่ปุ่นของคุณแน่นปึ้ก! ไม่ว่าจะชินคันเซ็น ของดีประจำจังหวัด หรือธรรมเนียมเล็กๆ น้อยๆ คุณเก็บรายละเอียดได้ครบจนแทบจะหลับตาเดินในสถานีชินจูกุได้แล้ว',
    travelStyle: 'สายเจาะลึกตัวพ่อ/ตัวแม่ — เก็บจังหวัดรอง ชิมอาหารประจำฤดู และวางแผนได้ทุกภูมิภาค',
    recommendedNext: 'แนะนำทริปถัดไป: ซันอิน (ทตโตริ–ชิมาเนะ) หรือขับรถเที่ยวเกาะชิโกกุแบบสโลว์ไลฟ์',
  },
  {
    id: 'legend',
    level: 5,
    title: 'แฟนพันธุ์แท้ระดับตำนาน',
    japaneseStamp: '伝説級',
    subtitle: 'แทบจะเป็นคนท้องถิ่น รู้ลึกยันซอยลับและเกร็ดเฉพาะทาง',
    minScore: 88,
    maxScore: 100,
    description:
      'ขอคารวะอย่างเป็นทางการ! คุณคือแฟนพันธุ์แท้ญี่ปุ่นระดับตำนาน ทั้งชั่วโมงบินและคลังความรู้ระดับกูรู ต่อให้ปล่อยลงสถานีเล็กๆ กลางชนบท คุณก็ยังหามื้ออร่อยและออนเซ็นลับเจอได้ใน 10 นาที!',
    travelStyle: 'สายตำนานไร้พรมแดน — เที่ยวญี่ปุ่นเหมือนกลับบ้านหลังที่สอง ทุกฤดูมีเรื่องเล่าเสมอ',
    recommendedNext: 'ภารกิจต่อไป: พิชิตให้ครบทั้ง 47 จังหวัด และตามเก็บเกาะลับอย่างยาคุชิมะหรือซาโดะ!',
  },
];

const KNOWLEDGE_CATEGORIES: KnowledgeCategory[] = [
  'trains',
  'geography',
  'food',
  'culture',
  'seasons',
];

export function calculateQuizResult(
  answers: UserAnswer[],
  sessionQuestions: QuizQuestion[]
): QuizResultSummary {
  const knowledgeQuestions = sessionQuestions.filter((q) => q.type === 'knowledge');
  const experienceQuestions = sessionQuestions.filter((q) => q.type === 'experience');

  const knowledgeTotal = knowledgeQuestions.length;
  const experienceMax = experienceQuestions.length * 4;

  let knowledgeCorrect = 0;
  let experienceScore = 0;

  const categoryTotals: Record<KnowledgeCategory, { correct: number; total: number }> = {
    trains: { correct: 0, total: 0 },
    geography: { correct: 0, total: 0 },
    food: { correct: 0, total: 0 },
    culture: { correct: 0, total: 0 },
    seasons: { correct: 0, total: 0 },
  };

  for (const q of knowledgeQuestions) {
    categoryTotals[q.category].total += 1;
  }

  for (const ans of answers) {
    if (ans.type === 'knowledge') {
      if (ans.isCorrect) {
        knowledgeCorrect += 1;
        if (ans.category !== 'experience') {
          categoryTotals[ans.category].correct += 1;
        }
      }
    } else if (ans.type === 'experience') {
      experienceScore += ans.experienceWeight ?? 0;
    }
  }

  const knowledgePercent =
    knowledgeTotal > 0 ? Math.round((knowledgeCorrect / knowledgeTotal) * 100) : 0;
  const experiencePercent =
    experienceMax > 0 ? Math.round((experienceScore / experienceMax) * 100) : 0;

  // Composite score out of 100: 70% Knowledge + 30% Experience
  const totalScore = Math.min(
    100,
    Math.max(
      0,
      Math.round((knowledgeCorrect / knowledgeTotal) * 70 + (experienceScore / experienceMax) * 30)
    )
  );

  const categoryScores: CategoryScore[] = KNOWLEDGE_CATEGORIES.map((cat) => {
    const { correct, total } = categoryTotals[cat];
    return {
      category: cat,
      label: KNOWLEDGE_CATEGORY_META[cat].label,
      shortLabel: KNOWLEDGE_CATEGORY_META[cat].shortLabel,
      correct,
      total,
      percentage: total > 0 ? Math.round((correct / total) * 100) : 0,
    };
  });

  const tier =
    TRAVELER_TIERS.find((t) => totalScore >= t.minScore && totalScore <= t.maxScore) ??
    TRAVELER_TIERS[0];

  return {
    totalScore,
    knowledgeCorrect,
    knowledgeTotal,
    knowledgePercent,
    experienceScore,
    experienceMax,
    experiencePercent,
    categoryScores,
    tier,
  };
}
