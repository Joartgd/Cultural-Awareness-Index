import { useMemo } from "react";
import { useSurvey } from "@/lib/survey-store";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { FileDown, ArrowLeft, Loader2, LogOut, Users, BarChart3 } from "lucide-react";
import { Link } from "wouter";
import { BarChart, Bar, XAxis, YAxis, PieChart, Pie, Cell, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from "recharts";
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
  const config = Object.fromEntries(data.map((d, i) => [d.name, { label: d.name, color: COLORS[i % COLORS.length] }]));
  const total = data.reduce((s, d) => s + d.value, 0);

  return (
    <Card data-testid={dataTestId}>
      <CardHeader className="pb-2">
        <CardTitle className="text-base">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-4">
          <ChartContainer config={config} className="w-[140px] h-[140px] shrink-0">
            <PieChart>
              <ChartTooltip content={<ChartTooltipContent />} />
              <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={60} labelLine={false}>
                {data.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
            </PieChart>
          </ChartContainer>
          <div className="flex-1 space-y-1.5 min-w-0">
            {data.map((d, i) => (
              <div key={d.name} className="flex items-center justify-between text-xs gap-2">
                <div className="flex items-center gap-1.5 min-w-0">
                  <div className="w-2.5 h-2.5 rounded-sm shrink-0" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
                  <span className="text-foreground/80 truncate">{d.name}</span>
                </div>
                <span className="font-medium shrink-0">{d.value} ({total > 0 ? Math.round(d.value/total*100) : 0}%)</span>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function BarChartCard({ title, data, dataTestId }: { title: string; data: { name: string; value: number }[]; dataTestId: string }) {
  const config = { value: { label: "العدد", color: "#2D7A5F" } };

  return (
    <Card data-testid={dataTestId}>
      <CardHeader className="pb-2">
        <CardTitle className="text-base">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <ChartContainer config={config} className="aspect-video max-h-[250px]">
          <BarChart data={data} layout="vertical" margin={{ right: 20, left: 10 }}>
            <XAxis type="number" />
            <YAxis type="category" dataKey="name" width={120} tick={{ fontSize: 12 }} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Bar dataKey="value" fill="#2D7A5F" radius={[0, 4, 4, 0]} />
          </BarChart>
        </ChartContainer>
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
      habitData, habitsDisappearingData, newGenInterestData,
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

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <PieChartCard title="توزيع الجنس" data={charts.genderData} dataTestId="chart-gender" />
                  <PieChartCard title="الفئات العمرية" data={charts.ageData} dataTestId="chart-age" />
                  <PieChartCard title="المناطق" data={charts.regionData} dataTestId="chart-region" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <BarChartCard title="مستوى المعرفة بالعادات" data={charts.knowledgeLevelData} dataTestId="chart-knowledge" />
                  <BarChartCard title="أهم عادة للحفاظ عليها" data={charts.habitData} dataTestId="chart-habit" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <PieChartCard title="هل تختفي العادات؟" data={charts.habitsDisappearingData} dataTestId="chart-disappearing" />
                  <PieChartCard title="اهتمام الجيل الجديد" data={charts.newGenInterestData} dataTestId="chart-newgen" />
                  <PieChartCard title="وضوح الثقافة للسياح" data={charts.touristClarityData} dataTestId="chart-clarity" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <BarChartCard title="الأسلوب البصري المفضل" data={charts.visualStyleData} dataTestId="chart-visual-style" />
                  <BarChartCard title="العنصر الثقافي المفضل" data={charts.culturalElementData} dataTestId="chart-cultural" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <BarChartCard title="طريقة الحفاظ على العادات" data={charts.preservationData} dataTestId="chart-preservation" />
                  <PieChartCard title="واقعية تجربة السائح" data={charts.touristExperienceData} dataTestId="chart-experience" />
                  <PieChartCard title="أهمية العرض البصري للسياح" data={charts.visualImportanceData} dataTestId="chart-visual-importance" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
