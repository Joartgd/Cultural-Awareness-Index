import { useMemo } from "react";
import { useSurvey } from "@/lib/survey-store";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { FileDown, ArrowLeft, Loader2, LogOut, Users, BarChart3 } from "lucide-react";
import { Link } from "wouter";
import { PieChart, Pie, Cell, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from "recharts";
import type { SurveyResponse } from "@shared/schema";

const COLORS = ["#2D7A5F", "#D4973B", "#3B82A0", "#7C5CBF", "#D45070", "#2E8B57", "#E8A340", "#4A90C4", "#9B6ABF", "#E06080"];

function countBy(data: SurveyResponse[], field: keyof SurveyResponse): { name: string; value: number }[] {
  const counts: Record<string, number> = {};
  data.forEach(item => {
    const val = String(item[field] || "غير محدد");
    counts[val] = (counts[val] || 0) + 1;
  });
  return Object.entries(counts)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);
}

function avgScore(data: SurveyResponse[], field: keyof SurveyResponse): number {
  if (data.length === 0) return 0;
  const sum = data.reduce((acc, item) => acc + (Number(item[field]) || 0), 0);
  return Math.round((sum / data.length) * 10) / 10;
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

export default function Dashboard() {
  const { responses, isLoading, exportToExcel, logout } = useSurvey();

  const charts = useMemo(() => {
    if (responses.length === 0) return null;

    const genderData = countBy(responses, "gender");
    const ageData = countBy(responses, "age");
    const regionData = countBy(responses, "region");
    const knowledgeLevelData = countBy(responses, "knowledgeLevel");
    const habitData = countBy(responses, "mostImportantHabit");
    const lackOfCulturalMeansData = countBy(responses.filter(r => r.lackOfCulturalMeans), "lackOfCulturalMeans");
    const habitsDisappearingData = countBy(responses, "habitsDisappearing");
    const newGenInterestData = countBy(responses, "newGenInterest");
    const visualStyleData = countBy(responses, "preferredVisualStyle");
    const culturalElementData = countBy(responses, "preferredCulturalElement");
    const preservationData = countBy(responses, "preservationMethod");
    const touristClarityData = countBy(responses, "touristClarity");
    const touristExperienceData = countBy(responses, "touristExperienceReal");
    const visualImportanceData = countBy(responses, "touristVisualImportance");
    const introMethodData = countBy(responses, "touristIntroductionMethod");

    const radarData = [
      { subject: "فهم العادات", score: avgScore(responses, "understandingScore") },
      { subject: "رمز القهوة", score: avgScore(responses, "coffeeReasonScore") },
      { subject: "التعليم والإعلام", score: avgScore(responses, "educationScore") },
    ];

    return {
      genderData, ageData, regionData, knowledgeLevelData,
      habitData, lackOfCulturalMeansData, habitsDisappearingData, newGenInterestData,
      visualStyleData, culturalElementData, preservationData,
      touristClarityData, touristExperienceData, visualImportanceData,
      introMethodData, radarData,
    };
  }, [responses]);

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="container mx-auto max-w-7xl space-y-8">

        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-3xl font-bold text-primary mb-2" data-testid="text-dashboard-title">لوحة التحكم</h1>
            <p className="text-foreground/70" data-testid="text-response-count">عدد المشاركات: {responses.length}</p>
          </div>
          <div className="flex gap-4 flex-wrap">
            <Link href="/">
              <Button variant="outline" className="gap-2" data-testid="button-back">
                <ArrowLeft className="w-4 h-4" />
                العودة للاستبيان
              </Button>
            </Link>
            <Button onClick={exportToExcel} className="gap-2 bg-green-600 hover:bg-green-700 text-white" disabled={responses.length === 0} data-testid="button-export">
              <FileDown className="w-4 h-4" />
              تصدير لملف Excel
            </Button>
            <Button onClick={logout} variant="destructive" className="gap-2" data-testid="button-logout">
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

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4" data-testid="text-stats-summary">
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
                  <Card>
                    <CardContent className="pt-6">
                      <div className="flex items-center gap-4">
                        <div className="p-3 rounded-full bg-primary/10">
                          <BarChart3 className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">متوسط الدرجات</p>
                          <div className="flex gap-4 text-sm mt-1">
                            <span>فهم العادات: <strong>{charts.radarData[0].score}/5</strong></span>
                            <span>رمز القهوة: <strong>{charts.radarData[1].score}/5</strong></span>
                            <span>التعليم: <strong>{charts.radarData[2].score}/5</strong></span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <PieChartCard title="توزيع الجنس" data={charts.genderData} dataTestId="chart-gender" />
                  <PieChartCard title="الفئات العمرية" data={charts.ageData} dataTestId="chart-age" />
                  <PieChartCard title="المناطق" data={charts.regionData} dataTestId="chart-region" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <BarChartCard title="مستوى المعرفة بالعادات" data={charts.knowledgeLevelData} dataTestId="chart-knowledge" />
                  <BarChartCard title="أهم عادة للحفاظ عليها" data={charts.habitData} dataTestId="chart-habit" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <PieChartCard title="قلة الوسائل الداعمة لنشر العادات الثقافية" data={charts.lackOfCulturalMeansData} dataTestId="chart-lack-cultural" />
                  <PieChartCard title="هل تختفي العادات؟" data={charts.habitsDisappearingData} dataTestId="chart-disappearing" />
                  <PieChartCard title="اهتمام الجيل الجديد" data={charts.newGenInterestData} dataTestId="chart-newgen" />
                  <PieChartCard title="وضوح الثقافة للسياح" data={charts.touristClarityData} dataTestId="chart-clarity" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <BarChartCard title="الأسلوب البصري المفضل" data={charts.visualStyleData} dataTestId="chart-visual-style" />
                  <BarChartCard title="العنصر الثقافي المفضل" data={charts.culturalElementData} dataTestId="chart-cultural" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <BarChartCard title="طريقة الحفاظ على العادات" data={charts.preservationData} dataTestId="chart-preservation" />
                  <PieChartCard title="واقعية تجربة السائح" data={charts.touristExperienceData} dataTestId="chart-experience" />
                  <PieChartCard title="أهمية العرض البصري للسياح" data={charts.visualImportanceData} dataTestId="chart-visual-importance" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <BarChartCard title="طريقة تعريف السائح بالثقافة" data={charts.introMethodData} dataTestId="chart-intro-method" />
                  <Card data-testid="chart-radar-scores">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-base">متوسط الدرجات (من 5)</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ChartContainer config={{ score: { label: "الدرجة", color: "#4A7C59" } }} className="aspect-square max-h-[250px] mx-auto">
                        <RadarChart data={charts.radarData} cx="50%" cy="50%" outerRadius={80}>
                          <PolarGrid />
                          <PolarAngleAxis dataKey="subject" tick={{ fontSize: 12 }} />
                          <PolarRadiusAxis domain={[0, 5]} tickCount={6} />
                          <Radar dataKey="score" stroke="#4A7C59" fill="#4A7C59" fillOpacity={0.3} />
                        </RadarChart>
                      </ChartContainer>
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
                      <TableHead className="text-right">مستوى المعرفة</TableHead>
                      <TableHead className="text-right">أهم عادة</TableHead>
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
                        <TableRow key={response.id} data-testid={`row-response-${index}`}>
                          <TableCell>{index + 1}</TableCell>
                          <TableCell>{new Date(response.timestamp).toLocaleDateString('ar-SA')}</TableCell>
                          <TableCell>{response.gender}</TableCell>
                          <TableCell>{response.age}</TableCell>
                          <TableCell>{response.region}</TableCell>
                          <TableCell>{response.city}</TableCell>
                          <TableCell>{response.knowledgeLevel}</TableCell>
                          <TableCell>{response.mostImportantHabit}</TableCell>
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
