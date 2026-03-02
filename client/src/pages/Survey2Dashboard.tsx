import { useMemo, useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { FileDown, ArrowLeft, Loader2, LogOut, Users, BarChart3 } from "lucide-react";
import { Link, useLocation } from "wouter";
import { PieChart, Pie, Cell } from "recharts";
import type { Survey2Response } from "@shared/schema";

const COLORS = ["#2D7A5F", "#D4973B", "#3B82A0", "#7C5CBF", "#D45070", "#2E8B57", "#E8A340", "#4A90C4", "#9B6ABF", "#E06080"];

function countBy(data: Survey2Response[], field: keyof Survey2Response): { name: string; value: number }[] {
  const counts: Record<string, number> = {};
  data.forEach(item => {
    const val = String(item[field] || "غير محدد");
    counts[val] = (counts[val] || 0) + 1;
  });
  return Object.entries(counts)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);
}

function PieChartCard({ title, data, dataTestId }: { title: string; data: { name: string; value: number }[]; dataTestId: string }) {
  const total = data.reduce((s, d) => s + d.value, 0);

  return (
    <Card data-testid={dataTestId}>
      <CardHeader className="pb-2">
        <CardTitle className="text-base">{title}</CardTitle>
      </CardHeader>
      <CardContent className="p-4">
        <div style={{ display: "flex", flexDirection: "row-reverse", alignItems: "center", gap: "24px" }}>
          <div style={{ width: "150px", height: "150px", flexShrink: 0 }}>
            <svg viewBox="0 0 200 200" width="150" height="150">
              {(() => {
                let cumulative = 0;
                return data.map((d, i) => {
                  const pct = total > 0 ? d.value / total : 0;
                  const startAngle = cumulative * 360;
                  cumulative += pct;
                  const endAngle = cumulative * 360;
                  const startRad = ((startAngle - 90) * Math.PI) / 180;
                  const endRad = ((endAngle - 90) * Math.PI) / 180;
                  const largeArc = pct > 0.5 ? 1 : 0;
                  const x1 = 100 + 80 * Math.cos(startRad);
                  const y1 = 100 + 80 * Math.sin(startRad);
                  const x2 = 100 + 80 * Math.cos(endRad);
                  const y2 = 100 + 80 * Math.sin(endRad);
                  if (pct === 0) return null;
                  if (pct >= 0.999) return <circle key={i} cx="100" cy="100" r="80" fill={COLORS[i % COLORS.length]} />;
                  return <path key={i} d={`M100,100 L${x1},${y1} A80,80 0 ${largeArc},1 ${x2},${y2} Z`} fill={COLORS[i % COLORS.length]} />;
                });
              })()}
            </svg>
          </div>
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "8px" }}>
            {data.map((d, i) => (
              <div key={d.name} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px", fontSize: "13px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <div style={{ width: "12px", height: "12px", borderRadius: "2px", flexShrink: 0, backgroundColor: COLORS[i % COLORS.length] }} />
                  <span style={{ color: "var(--foreground)", opacity: 0.8 }}>{d.name}</span>
                </div>
                <span style={{ fontWeight: 600, flexShrink: 0, color: "var(--foreground)" }}>{d.value} ({total > 0 ? Math.round(d.value/total*100) : 0}%)</span>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function BarChartCard({ title, data, dataTestId }: { title: string; data: { name: string; value: number }[]; dataTestId: string }) {
  const total = data.reduce((s, d) => s + d.value, 0);
  const maxVal = Math.max(...data.map(d => d.value), 1);

  return (
    <Card data-testid={dataTestId}>
      <CardHeader className="pb-2">
        <CardTitle className="text-base">{title}</CardTitle>
      </CardHeader>
      <CardContent className="p-4">
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {data.map((d, i) => (
            <div key={d.name} style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px" }}>
                <span style={{ color: "var(--foreground)", opacity: 0.85 }}>{d.name}</span>
                <span style={{ fontWeight: 600, color: "var(--foreground)" }}>{d.value} ({total > 0 ? Math.round(d.value/total*100) : 0}%)</span>
              </div>
              <div style={{ width: "100%", height: "14px", backgroundColor: "#f0f0f0", borderRadius: "7px", overflow: "hidden" }}>
                <div style={{ width: `${(d.value / maxVal) * 100}%`, height: "100%", backgroundColor: COLORS[i % COLORS.length], borderRadius: "7px", transition: "width 0.5s ease" }} />
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export default function Survey2Dashboard() {
  const [responses, setResponses] = useState<Survey2Response[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [, setLocation] = useLocation();

  useEffect(() => {
    const token = sessionStorage.getItem("admin_token");
    if (!token) {
      setLocation("/survey2/login");
      return;
    }
    fetch("/api/survey2", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(res => {
        if (!res.ok) {
          sessionStorage.removeItem("admin_token");
          setLocation("/survey2/login");
          return [];
        }
        return res.json();
      })
      .then(data => { if (data) setResponses(data); })
      .catch(() => {
        setLocation("/survey2/login");
      })
      .finally(() => setIsLoading(false));
  }, []);

  function exportToExcel() {
    const token = sessionStorage.getItem("admin_token");
    window.open(`/api/survey2/export?token=${token}`, "_blank");
  }

  function logout() {
    sessionStorage.removeItem("admin_token");
    setLocation("/survey2/login");
  }

  const charts = useMemo(() => {
    if (responses.length === 0) return null;

    return {
      genderData: countBy(responses, "gender"),
      ageData: countBy(responses, "age"),
      regionData: countBy(responses, "region"),
      interestLevelData: countBy(responses, "interestLevel"),
      heritageAttractionData: countBy(responses, "heritageAttraction"),
      heritageVisitData: countBy(responses, "heritageVisitExperience"),
      engagementReasonData: countBy(responses, "contentEngagementReason"),
      lackOfCulturalMeansData: countBy(responses.filter(r => r.lackOfCulturalMeans), "lackOfCulturalMeans"),
      gameTypeData: countBy(responses, "preferredGameType"),
      playModeData: countBy(responses, "gamePlayMode"),
      sessionDurationData: countBy(responses, "sessionDuration"),
      motivationData: countBy(responses, "continuationMotivation"),
      experienceStyleData: countBy(responses, "experienceStyle"),
      challengeLevelData: countBy(responses, "challengeLevel"),
      passportInterestData: countBy(responses, "culturalPassportInterest"),
      passportContentData: countBy(responses, "passportContent"),
      passportRewardsData: countBy(responses, "passportRewards"),
      livingMethodData: countBy(responses, "livingExperienceMethod"),
      barrierData: countBy(responses, "biggestBarrier"),
      platformData: countBy(responses, "platformPreference"),
      digitalFeatureData: countBy(responses, "digitalFeatureAttraction"),
      boardGameData: countBy(responses, "boardGameAttraction"),
      gamingHoursData: countBy(responses, "dailyGamingHours"),
      digitalLearningData: countBy(responses, "digitalLearningBetter"),
      choiceFactorData: countBy(responses, "gameChoiceFactor"),
      worldCupInterestData: countBy(responses, "worldCupInterest"),
      worldCupCulturalVisitData: countBy(responses, "worldCupCulturalVisit"),
      worldCupGameVersionData: countBy(responses, "worldCupGameVersion"),
      worldCupContentTypeData: countBy(responses, "worldCupContentType"),
      worldCupCulturalStampsData: countBy(responses, "worldCupCulturalStamps"),
      worldCupBesideMatchesData: countBy(responses, "worldCupBesideMatches"),
      worldCupAppSuggestionsData: countBy(responses, "worldCupAppSuggestions"),
      worldCupRealRewardsData: countBy(responses, "worldCupRealRewards"),
      worldCupReturnVisitData: countBy(responses, "worldCupReturnVisit"),
      worldCupFanCompetitionData: countBy(responses, "worldCupFanCompetition"),
      worldCupCulturalElementData: countBy(responses, "worldCupCulturalElement"),
      worldCupExperienceDepthData: countBy(responses, "worldCupExperienceDepth"),
    };
  }, [responses]);

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="container mx-auto max-w-7xl space-y-8">

        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-3xl font-bold text-primary mb-2" data-testid="text-dashboard2-title">لوحة تحكم الاستبيان الثاني</h1>
            <p className="text-foreground/70" data-testid="text-response2-count">عدد المشاركات: {responses.length}</p>
          </div>
          <div className="flex gap-4 flex-wrap">
            <Link href="/">
              <Button variant="outline" className="gap-2" data-testid="button-back2">
                <ArrowLeft className="w-4 h-4" />
                العودة للرئيسية
              </Button>
            </Link>
            <Button onClick={exportToExcel} className="gap-2 bg-green-600 hover:bg-green-700 text-white" disabled={responses.length === 0} data-testid="button-export2">
              <FileDown className="w-4 h-4" />
              تصدير لملف Excel
            </Button>
            <Button onClick={logout} variant="destructive" className="gap-2" data-testid="button-logout2">
              <LogOut className="w-4 h-4" />
              تسجيل خروج
            </Button>
          </div>
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
            <span className="mr-3 text-muted-foreground">جاري تحميل البيانات...</span>
          </div>
        ) : (
          <>
            {charts && (
              <>
                <div className="flex items-center gap-2 text-xl font-bold text-primary">
                  <BarChart3 className="w-6 h-6" />
                  <span>الرسوم البيانية</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Card>
                    <CardContent className="pt-6">
                      <div className="flex items-center gap-4">
                        <div className="p-3 rounded-full bg-primary/10">
                          <Users className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">إجمالي المشاركات</p>
                          <p className="text-3xl font-bold text-primary">{responses.length}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <h3 className="text-lg font-bold text-primary">البيانات الديموغرافية</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <PieChartCard title="توزيع الجنس" data={charts.genderData} dataTestId="chart2-gender" />
                  <PieChartCard title="الفئات العمرية" data={charts.ageData} dataTestId="chart2-age" />
                  <PieChartCard title="المناطق" data={charts.regionData} dataTestId="chart2-region" />
                </div>

                <h3 className="text-lg font-bold text-primary">الاهتمام بالموضوع</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <BarChartCard title="مستوى الاهتمام بالعادات" data={charts.interestLevelData} dataTestId="chart2-interest" />
                  <BarChartCard title="أكثر ما يجذب في التراث" data={charts.heritageAttractionData} dataTestId="chart2-heritage" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <PieChartCard title="تجربة زيارة المواقع التراثية" data={charts.heritageVisitData} dataTestId="chart2-visit" />
                  <BarChartCard title="سبب التفاعل مع المحتوى" data={charts.engagementReasonData} dataTestId="chart2-engagement" />
                  <PieChartCard title="قلة الوسائل الداعمة لنشر العادات الثقافية" data={charts.lackOfCulturalMeansData} dataTestId="chart2-lack-cultural" />
                </div>

                <h3 className="text-lg font-bold text-primary">تفضيلات أسلوب اللعبة</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <BarChartCard title="نوع اللعبة المفضل" data={charts.gameTypeData} dataTestId="chart2-gametype" />
                  <PieChartCard title="فردية أم جماعية" data={charts.playModeData} dataTestId="chart2-playmode" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <PieChartCard title="مدة الجلسة المناسبة" data={charts.sessionDurationData} dataTestId="chart2-session" />
                  <BarChartCard title="ما يشجع على الاستمرار" data={charts.motivationData} dataTestId="chart2-motivation" />
                  <PieChartCard title="أسلوب التجربة" data={charts.experienceStyleData} dataTestId="chart2-style" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <PieChartCard title="مستوى التحدي المفضل" data={charts.challengeLevelData} dataTestId="chart2-challenge" />
                </div>

                <h3 className="text-lg font-bold text-primary">الجواز الثقافي</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <PieChartCard title="الاهتمام بالجواز الثقافي" data={charts.passportInterestData} dataTestId="chart2-passport" />
                  <BarChartCard title="محتوى الجواز المفضل" data={charts.passportContentData} dataTestId="chart2-passport-content" />
                  <PieChartCard title="ربط الجواز بمكافآت حقيقية" data={charts.passportRewardsData} dataTestId="chart2-rewards" />
                </div>

                <h3 className="text-lg font-bold text-primary">التجربة والتفاعل</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <BarChartCard title="طريقة عيش العادة" data={charts.livingMethodData} dataTestId="chart2-living" />
                  <BarChartCard title="أكبر عائق لاستخدام التطبيق" data={charts.barrierData} dataTestId="chart2-barrier" />
                </div>

                <h3 className="text-lg font-bold text-primary">نوع المنصة</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <PieChartCard title="تفضيل نوع المنصة" data={charts.platformData} dataTestId="chart2-platform" />
                  <BarChartCard title="ميزة رقمية جاذبة" data={charts.digitalFeatureData} dataTestId="chart2-digital" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <BarChartCard title="ما يجذب في اللعبة اللوحية" data={charts.boardGameData} dataTestId="chart2-board" />
                  <PieChartCard title="ساعات اللعب اليومية" data={charts.gamingHoursData} dataTestId="chart2-hours" />
                  <PieChartCard title="التعلم الرقمي أفضل؟" data={charts.digitalLearningData} dataTestId="chart2-learning" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <BarChartCard title="العامل الأهم في اختيار اللعبة" data={charts.choiceFactorData} dataTestId="chart2-factor" />
                </div>

                <h3 className="text-lg font-bold text-primary">كأس العالم 2034</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <BarChartCard title="الاهتمام بكأس العالم 2034" data={charts.worldCupInterestData} dataTestId="chart2-wc-interest" />
                  <PieChartCard title="زيارة مواقع ثقافية أثناء كأس العالم" data={charts.worldCupCulturalVisitData} dataTestId="chart2-wc-cultural-visit" />
                  <PieChartCard title="نسخة خاصة مرتبطة بكأس العالم" data={charts.worldCupGameVersionData} dataTestId="chart2-wc-game-version" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <BarChartCard title="نوع المحتوى المرتبط بكأس العالم" data={charts.worldCupContentTypeData} dataTestId="chart2-wc-content" />
                  <PieChartCard title="جمع أختام ثقافية عند زيارة المدن" data={charts.worldCupCulturalStampsData} dataTestId="chart2-wc-stamps" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <BarChartCard title="ما تبحث عنه بجانب المباريات" data={charts.worldCupBesideMatchesData} dataTestId="chart2-wc-beside" />
                  <PieChartCard title="اقتراح أنشطة قريبة من الملاعب" data={charts.worldCupAppSuggestionsData} dataTestId="chart2-wc-suggestions" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <PieChartCard title="مكافآت حقيقية مقابل تحديات ثقافية" data={charts.worldCupRealRewardsData} dataTestId="chart2-wc-rewards" />
                  <PieChartCard title="التأثير على قرار زيارة مستقبلية" data={charts.worldCupReturnVisitData} dataTestId="chart2-wc-return" />
                  <PieChartCard title="تنافس مشجعي الدول في تحديات ثقافية" data={charts.worldCupFanCompetitionData} dataTestId="chart2-wc-competition" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <BarChartCard title="العنصر الثقافي المرغوب اكتشافه" data={charts.worldCupCulturalElementData} dataTestId="chart2-wc-element" />
                  <PieChartCard title="عمق التجربة الثقافية المفضل" data={charts.worldCupExperienceDepthData} dataTestId="chart2-wc-depth" />
                </div>

                <h3 className="text-lg font-bold text-primary">ربط القصة بالتجربة</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <PieChartCard title="هل ربط القصة بتجربة يجعل الثقافة أسهل للفهم؟" data={countBy(responses, "storyExperienceOpinion")} dataTestId="chart2-story-experience" />
                </div>

                <h3 className="text-lg font-bold text-primary">الإجابات المفتوحة</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card data-testid="open-improvement">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-base">كيف يمكن تحسين فكرة اللعبة؟</CardTitle>
                    </CardHeader>
                    <CardContent className="max-h-[300px] overflow-y-auto space-y-2">
                      {responses.filter(r => r.improvementSuggestion).length === 0 ? (
                        <p className="text-sm text-muted-foreground text-center py-4">لا توجد إجابات بعد</p>
                      ) : (
                        responses.filter(r => r.improvementSuggestion).map((r, i) => (
                          <div key={i} className="p-3 rounded-lg bg-secondary/30 text-sm text-foreground/80 border border-border/50">
                            {r.improvementSuggestion}
                          </div>
                        ))
                      )}
                    </CardContent>
                  </Card>
                  <Card data-testid="open-recommendation">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-base">ما الذي يجعلك توصي باللعبة؟</CardTitle>
                    </CardHeader>
                    <CardContent className="max-h-[300px] overflow-y-auto space-y-2">
                      {responses.filter(r => r.recommendationReason).length === 0 ? (
                        <p className="text-sm text-muted-foreground text-center py-4">لا توجد إجابات بعد</p>
                      ) : (
                        responses.filter(r => r.recommendationReason).map((r, i) => (
                          <div key={i} className="p-3 rounded-lg bg-secondary/30 text-sm text-foreground/80 border border-border/50">
                            {r.recommendationReason}
                          </div>
                        ))
                      )}
                    </CardContent>
                  </Card>
                </div>
              </>
            )}

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  سجل الإجابات
                </CardTitle>
              </CardHeader>
              <CardContent className="overflow-auto">
                <Table dir="rtl">
                  <TableHeader>
                    <TableRow>
                      <TableHead className="text-right">#</TableHead>
                      <TableHead className="text-right">التاريخ</TableHead>
                      <TableHead className="text-right">الجنس</TableHead>
                      <TableHead className="text-right">العمر</TableHead>
                      <TableHead className="text-right">المنطقة</TableHead>
                      <TableHead className="text-right">المدينة</TableHead>
                      <TableHead className="text-right">مستوى الاهتمام</TableHead>
                      <TableHead className="text-right">نوع اللعبة</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {responses.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={8} className="text-center py-8 text-muted-foreground">
                          لا توجد مشاركات حتى الآن
                        </TableCell>
                      </TableRow>
                    ) : (
                      responses.map((response, index) => (
                        <TableRow key={response.id} data-testid={`row-response2-${index}`}>
                          <TableCell>{index + 1}</TableCell>
                          <TableCell>{new Date(response.timestamp).toLocaleDateString('ar-SA')}</TableCell>
                          <TableCell>{response.gender}</TableCell>
                          <TableCell>{response.age}</TableCell>
                          <TableCell>{response.region}</TableCell>
                          <TableCell>{response.city}</TableCell>
                          <TableCell>{response.interestLevel}</TableCell>
                          <TableCell>{response.preferredGameType}</TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </>
        )}
      </div>
    </div>
  );
}
