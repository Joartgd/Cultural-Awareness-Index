import XLSX from "xlsx";
import * as path from "path";
import * as fs from "fs";
import pg from "pg";
import { drizzle } from "drizzle-orm/node-postgres";
import { surveyResponses } from "../shared/schema";

async function importNewRows() {
  const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
  const db = drizzle(pool);

  const files = fs.readdirSync("attached_assets");
  const xlsxFile = files.find(f => f.endsWith(".xlsx") && f.includes("1770480548757"));
  
  if (!xlsxFile) {
    console.error("Excel file not found");
    process.exit(1);
  }

  const filePath = path.join("attached_assets", xlsxFile);
  console.log("Reading:", filePath);

  const wb = XLSX.readFile(filePath);
  const ws = wb.Sheets[wb.SheetNames[0]];
  const data = XLSX.utils.sheet_to_json(ws) as Record<string, any>[];

  console.log(`Total rows in file: ${data.length}`);

  const headerMap: Record<string, string> = {
    "Email Address": "email",
    "الجنس": "gender",
    "العمر": "age",
    "من أي منطقة في السعودية ؟": "region",
    "كيف تصف معرفتك بالعادات والتقاليد السعودية ؟": "knowledgeLevel",
    "إلى أي درجة تشعر أن العادات السعودية تمثل هويتك؟": "identityRepresentation",
    "أي من هذه العادات تعتبرها الأهم للحفاظ عليها؟": "mostImportantHabit",
    "أفهم معنى العادات السعودية (مثل القهوة ،المجالس ،الضيافة، المناسبات)": "understandingScore",
    "أعرف سبب تقديم القهوة السعودية وما ترمز إليه ": "coffeeReasonScore",
    "أعتقد بأن المدارس والإعلام يقدمان الثقافة بطريقة جذابة": "educationScore",
    "تعرفت على العادات السعودية بشكل اساسي من :": "knowledgeSource",
    "هل تشعر أن بعض العادات بدأت تختفي مع الوقت؟": "habitsDisappearing",
    "هل تعتقد أن الجيل الجديد مهتم بالعادات والتقاليد السعودية؟": "newGenInterest",
    "    هل سبق وشاركت في فعالية أو مناسبة تعكس التراث السعودي؟": "participatedInEvent",
    "إذا تم عرض العادات السعودية بطريقة بصرية (رسوم/صور/تصميم)، هل تعتقد أنها ستكون فكرة جذابة؟": "visualsAttractive",
    "    أي أسلوب بصري تفضله لعرض الثقافة السعودية؟": "preferredVisualStyle",
    "أي عنصر ثقافي تفضل ان تراه ممثل في المشروع؟": "preferredCulturalElement",
    "برأيك، ما أفضل طريقة للحفاظ على العادات السعودية؟": "preservationMethod",
    "    ما رأيك بفكرة تحويل العادات السعودية إلى محتوى بصري أو فني لتوصيلها للناس؟": "visualContentOpinion",
    "مامدى اهتمامك بمعرفة قصص المناطق السعودية المختلفة ؟": "regionalStoriesInterest",
    "هل ترى أن نقل الثقافة من جيل إلى جيل مهم لمستقبل المملكة ؟": "transmissionImportance",
    "ما مدى وضوح الثقافة السعودية للسياح؟": "touristClarity",
    "ما أكثر شي يربك السائح في العادات السعودية؟": "touristConfusion",
    "ما أكثر جانب من الثقافة السعودية يلفت انتباه السياح؟": "touristAttraction",
    ".    هل تعتقد أن السياح يحصلون على تجربة ثقافية سعودية حقيقية أم سطحية فقط؟": "touristExperienceReal",
    "أي طريقة تراها الأفضل لتعريف السائح بالثقافة ؟": "touristIntroductionMethod",
    "ما مدى أهمية عرض العادات والتقاليد السعودية بطريقة بصرية للسياح؟": "touristVisualImportance",
    "هل ربط القصة بتجربة ( مثلاً شرب القهوة مع شرح معناها ) يجعل الثقافة أسهل للفهم؟": "storyExperienceLink",
    "برأيك ما الذي ينقص الجيل الجديد لفهم ثقافته بشكل أكبر ؟": "newGenMissing",
    "ما المعلومة الثقافية التي تعتقد أن كل سائح يجب أن يعرفها ؟": "touristMustKnow",
  };

  // Only import rows 67-71 (index 66-70)
  const newRows = data.slice(66, 71);
  console.log(`Importing ${newRows.length} new rows (67-71)`);

  let imported = 0;

  for (const row of newRows) {
    try {
      const mapped: Record<string, any> = {};

      for (const [arabicKey, englishKey] of Object.entries(headerMap)) {
        let value = row[arabicKey];
        if (value === undefined || value === null || value === "") {
          value = "غير محدد";
        }

        if (["understandingScore", "coffeeReasonScore", "educationScore"].includes(englishKey)) {
          mapped[englishKey] = parseInt(String(value)) || 3;
        } else {
          mapped[englishKey] = String(value);
        }
      }

      mapped["city"] = "غير محدد";

      await db.insert(surveyResponses).values(mapped as any);
      imported++;
      console.log(`Imported row: ${mapped["email"]}`);
    } catch (error: any) {
      console.error(`Error: ${error.message}`);
    }
  }

  console.log(`Done! ${imported} rows imported.`);
  await pool.end();
}

importNewRows().catch(console.error);
