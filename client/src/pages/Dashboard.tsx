import { useSurvey } from "@/lib/survey-store";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { FileDown, ArrowLeft } from "lucide-react";
import { Link } from "wouter";

export default function Dashboard() {
  const { responses, exportToExcel } = useSurvey();

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="container mx-auto max-w-7xl space-y-8">
        
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-primary mb-2">لوحة التحكم</h1>
            <p className="text-foreground/70">عدد المشاركات: {responses.length}</p>
          </div>
          <div className="flex gap-4">
            <Link href="/">
              <Button variant="outline" className="gap-2">
                <ArrowLeft className="w-4 h-4" />
                العودة للاستبيان
              </Button>
            </Link>
            <Button onClick={exportToExcel} className="gap-2 bg-green-600 hover:bg-green-700 text-white">
              <FileDown className="w-4 h-4" />
              تصدير لملف Excel
            </Button>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>سجل الإجابات</CardTitle>
          </CardHeader>
          <CardContent className="overflow-auto">
            <Table dir="rtl">
              <TableHeader>
                <TableRow>
                  <TableHead className="text-right">التاريخ</TableHead>
                  <TableHead className="text-right">البريد الإلكتروني</TableHead>
                  <TableHead className="text-right">العمر</TableHead>
                  <TableHead className="text-right">المنطقة</TableHead>
                  <TableHead className="text-right">مستوى المعرفة</TableHead>
                  <TableHead className="text-right">أهم عادة</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {responses.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                      لا توجد مشاركات حتى الآن
                    </TableCell>
                  </TableRow>
                ) : (
                  responses.map((response) => (
                    <TableRow key={response.id}>
                      <TableCell>{new Date(response.timestamp).toLocaleDateString('ar-SA')}</TableCell>
                      <TableCell>{response.email}</TableCell>
                      <TableCell>{response.age}</TableCell>
                      <TableCell>{response.region}</TableCell>
                      <TableCell>{response.knowledgeLevel}</TableCell>
                      <TableCell>{response.mostImportantHabit}</TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

      </div>
    </div>
  );
}
