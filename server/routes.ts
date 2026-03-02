import type { Express, Request, Response, NextFunction } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertSurveySchema, insertSurvey2Schema } from "@shared/schema";
import { fromError } from "zod-validation-error";
import XLSX from "xlsx";

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "admin123";
const SURVEY1_PASSWORD = process.env.SURVEY1_PASSWORD || "survey1";

function requireAdmin(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  const queryToken = req.query.token as string | undefined;
  
  if (authHeader === `Bearer ${ADMIN_PASSWORD}` || queryToken === ADMIN_PASSWORD) {
    return next();
  }
  return res.status(401).json({ message: "غير مصرح" });
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  app.post("/api/admin/login", async (req, res) => {
    const { password } = req.body;
    if (password === ADMIN_PASSWORD) {
      return res.json({ success: true, token: ADMIN_PASSWORD });
    }
    return res.status(401).json({ message: "كلمة المرور غير صحيحة" });
  });

  app.post("/api/survey1/login", async (req, res) => {
    const { password } = req.body;
    if (password === SURVEY1_PASSWORD) {
      return res.json({ success: true, token: SURVEY1_PASSWORD });
    }
    return res.status(401).json({ message: "الرقم السري غير صحيح" });
  });

  // ==================== Survey 1 Routes ====================

  app.post("/api/survey", async (req, res) => {
    try {
      const parsed = insertSurveySchema.safeParse(req.body);
      if (!parsed.success) {
        const validationError = fromError(parsed.error);
        return res.status(400).json({ message: validationError.toString() });
      }
      const response = await storage.createSurveyResponse(parsed.data);
      return res.status(201).json(response);
    } catch (error: any) {
      console.error("Error creating survey response:", error);
      return res.status(500).json({ message: "حدث خطأ أثناء حفظ البيانات" });
    }
  });

  app.get("/api/survey", requireAdmin, async (_req, res) => {
    try {
      const responses = await storage.getAllSurveyResponses();
      return res.json(responses);
    } catch (error: any) {
      console.error("Error fetching survey responses:", error);
      return res.status(500).json({ message: "حدث خطأ أثناء جلب البيانات" });
    }
  });

  app.get("/api/survey/count", async (_req, res) => {
    try {
      const count = await storage.getSurveyResponseCount();
      return res.json({ count });
    } catch (error: any) {
      console.error("Error getting count:", error);
      return res.status(500).json({ message: "حدث خطأ" });
    }
  });

  app.get("/api/survey/export", requireAdmin, async (_req, res) => {
    try {
      const responses = await storage.getAllSurveyResponses();
      
      const arabicHeaders: Record<string, string> = {
        id: "المعرف",
        timestamp: "التاريخ",
        email: "البريد الإلكتروني",
        gender: "الجنس",
        age: "العمر",
        region: "المنطقة",
        city: "المدينة",
        knowledgeLevel: "مستوى المعرفة",
        identityRepresentation: "تمثيل الهوية",
        mostImportantHabit: "أهم عادة",
        understandingScore: "فهم العادات",
        coffeeReasonScore: "فهم رمز القهوة",
        educationScore: "تقييم التعليم والإعلام",
        knowledgeSource: "مصدر المعرفة",
        habitsDisappearing: "اختفاء العادات",
        newGenInterest: "اهتمام الجيل الجديد",
        participatedInEvent: "مشاركة في فعاليات",
        visualsAttractive: "جاذبية العرض البصري",
        preferredVisualStyle: "الأسلوب البصري المفضل",
        preferredCulturalElement: "العنصر الثقافي المفضل",
        preservationMethod: "طريقة الحفاظ",
        visualContentOpinion: "رأي المحتوى البصري",
        regionalStoriesInterest: "الاهتمام بقصص المناطق",
        transmissionImportance: "أهمية نقل الثقافة",
        touristClarity: "وضوح الثقافة للسياح",
        touristConfusion: "ما يربك السائح",
        touristAttraction: "ما يلفت السائح",
        touristExperienceReal: "واقعية تجربة السائح",
        touristIntroductionMethod: "طريقة تعريف السائح",
        touristVisualImportance: "أهمية العرض البصري للسياح",
        storyExperienceLink: "ربط القصة بالتجربة",
        newGenMissing: "ما ينقص الجيل الجديد",
        touristMustKnow: "ما يجب أن يعرفه السائح",
      };

      const mappedData = responses.map((r) => {
        const row: Record<string, any> = {};
        for (const [key, value] of Object.entries(r)) {
          const header = arabicHeaders[key] || key;
          row[header] = value instanceof Date ? value.toLocaleDateString('ar-SA') : value;
        }
        return row;
      });

      const worksheet = XLSX.utils.json_to_sheet(mappedData);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, "الإجابات");

      const buffer = XLSX.write(workbook, { type: "buffer", bookType: "xlsx" });

      res.setHeader("Content-Type", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
      res.setHeader("Content-Disposition", `attachment; filename="survey_responses.xlsx"`);
      return res.send(buffer);
    } catch (error: any) {
      console.error("Error exporting:", error);
      return res.status(500).json({ message: "حدث خطأ أثناء تصدير الملف" });
    }
  });

  app.post("/api/admin/bulk-import", requireAdmin, async (req, res) => {
    try {
      const { records } = req.body;
      if (!records || !Array.isArray(records)) {
        return res.status(400).json({ message: "records array required" });
      }
      const imported = await storage.bulkImportResponses(records);
      const total = await storage.getSurveyResponseCount();
      return res.json({ imported, total });
    } catch (error: any) {
      console.error("Error bulk importing:", error);
      return res.status(500).json({ message: "حدث خطأ أثناء الاستيراد" });
    }
  });

  // ==================== Survey 2 Routes ====================

  app.post("/api/survey2", async (req, res) => {
    try {
      const parsed = insertSurvey2Schema.safeParse(req.body);
      if (!parsed.success) {
        const validationError = fromError(parsed.error);
        return res.status(400).json({ message: validationError.toString() });
      }
      const response = await storage.createSurvey2Response(parsed.data);
      return res.status(201).json(response);
    } catch (error: any) {
      console.error("Error creating survey2 response:", error);
      return res.status(500).json({ message: "حدث خطأ أثناء حفظ البيانات" });
    }
  });

  app.get("/api/survey2", requireAdmin, async (_req, res) => {
    try {
      const responses = await storage.getAllSurvey2Responses();
      return res.json(responses);
    } catch (error: any) {
      console.error("Error fetching survey2 responses:", error);
      return res.status(500).json({ message: "حدث خطأ أثناء جلب البيانات" });
    }
  });

  app.get("/api/survey2/count", async (_req, res) => {
    try {
      const count = await storage.getSurvey2ResponseCount();
      return res.json({ count });
    } catch (error: any) {
      console.error("Error getting count:", error);
      return res.status(500).json({ message: "حدث خطأ" });
    }
  });

  app.get("/api/survey2/export", requireAdmin, async (_req, res) => {
    try {
      const responses = await storage.getAllSurvey2Responses();
      
      const arabicHeaders: Record<string, string> = {
        id: "المعرف",
        timestamp: "التاريخ",
        gender: "الجنس",
        age: "العمر",
        region: "المنطقة",
        city: "المدينة",
        interestLevel: "مستوى الاهتمام",
        heritageAttraction: "أكثر ما يجذبك في التراث",
        heritageVisitExperience: "تجربة زيارة موقع تراثي",
        contentEngagementReason: "سبب التفاعل مع المحتوى",
        preferredGameType: "نوع اللعبة المفضل",
        gamePlayMode: "فردية أم جماعية",
        sessionDuration: "مدة الجلسة المناسبة",
        continuationMotivation: "ما يشجع على الاستمرار",
        experienceStyle: "أسلوب التجربة",
        challengeLevel: "مستوى التحدي",
        culturalPassportInterest: "الاهتمام بالجواز الثقافي",
        passportContent: "محتوى الجواز الثقافي",
        passportRewards: "مكافآت حقيقية للجواز",
        livingExperienceMethod: "طريقة عيش العادة",
        biggestBarrier: "أكبر عائق",
        platformPreference: "تفضيل المنصة",
        digitalFeatureAttraction: "ميزة رقمية جاذبة",
        boardGameAttraction: "ما يجذب في اللعبة اللوحية",
        dailyGamingHours: "ساعات اللعب اليومية",
        digitalLearningBetter: "التعلم الرقمي أفضل",
        gameChoiceFactor: "عامل اختيار اللعبة",
        lackOfCulturalMeans: "قلة الوسائل الداعمة لنشر العادات",
        worldCupInterest: "الاهتمام بكأس العالم 2034",
        worldCupCulturalVisit: "زيارة مواقع ثقافية أثناء كأس العالم",
        worldCupGameVersion: "نسخة خاصة مرتبطة بكأس العالم",
        worldCupContentType: "نوع المحتوى المرتبط بكأس العالم",
        worldCupCulturalStamps: "جمع أختام ثقافية",
        worldCupBesideMatches: "ما تبحث عنه بجانب المباريات",
        worldCupAppSuggestions: "اقتراح أنشطة قريبة من الملاعب",
        worldCupRealRewards: "مكافآت حقيقية مقابل تحديات ثقافية",
        worldCupReturnVisit: "التأثير على قرار زيارة مستقبلية",
        worldCupFanCompetition: "تنافس مشجعي الدول في تحديات ثقافية",
        worldCupCulturalElement: "العنصر الثقافي المرغوب اكتشافه",
        worldCupExperienceDepth: "عمق التجربة الثقافية المفضل",
        storyExperienceOpinion: "ربط القصة بتجربة لفهم الثقافة",
        improvementSuggestion: "اقتراح تحسين اللعبة",
        recommendationReason: "سبب التوصية باللعبة",
      };

      const mappedData = responses.map((r) => {
        const row: Record<string, any> = {};
        for (const [key, value] of Object.entries(r)) {
          const header = arabicHeaders[key] || key;
          row[header] = value instanceof Date ? value.toLocaleDateString('ar-SA') : value;
        }
        return row;
      });

      const worksheet = XLSX.utils.json_to_sheet(mappedData);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, "الإجابات");

      const buffer = XLSX.write(workbook, { type: "buffer", bookType: "xlsx" });

      res.setHeader("Content-Type", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
      res.setHeader("Content-Disposition", `attachment; filename="survey2_responses.xlsx"`);
      return res.send(buffer);
    } catch (error: any) {
      console.error("Error exporting survey2:", error);
      return res.status(500).json({ message: "حدث خطأ أثناء تصدير الملف" });
    }
  });

  app.post("/api/excel/save", async (req, res) => {
    try {
      const { filename, data } = req.body;
      if (!filename || !data) {
        return res.status(400).json({ message: "filename and data required" });
      }
      const result = await storage.saveExcelFile(filename, data);
      return res.status(201).json(result);
    } catch (error: any) {
      console.error("Error saving excel:", error);
      return res.status(500).json({ message: "حدث خطأ أثناء حفظ الملف" });
    }
  });

  return httpServer;
}
