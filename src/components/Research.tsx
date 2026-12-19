import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookOpen, FileText, Mail } from "lucide-react";

const MAILTO =
  "mailto:amrhewala@gmail.com?subject=Full%20study%20request%20%E2%80%94%20Digital%20Management%20and%20Crisis%20Management%20(2023)";
const SUMMARY_EN =
  "https://drive.google.com/file/d/1vvRZ1O8d9noQa6FxhUWRevAdkaGCaiCE/view";
const SUMMARY_AR =
  "https://drive.google.com/file/d/1iwdhbz9-P2KdM_kpY3NwwXFw7fklaxqU/view";

const linkClass =
  "inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90";
const linkSecondaryClass =
  "inline-flex items-center gap-2 rounded-md border border-accent/40 px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent/10";

export const Research = () => {
  return (
    <section id="research" className="py-24 bg-gradient-to-br from-accent/5 to-primary/5">
      <div className="container">
        <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          Research
        </h2>
        <div className="mx-auto max-w-4xl">
          <Card className="group hover:shadow-xl transition-all duration-300">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <BookOpen className="w-6 h-6 text-accent" />
                <CardTitle className="text-xl">
                  The Effect of Digital Management on Improving the Efficiency of Crisis
                  Management: A Field Study
                </CardTitle>
              </div>
              <p className="text-sm text-gray-500">
                Professional MBA research project, Faculty of Commerce, Suez Canal
                University, 2023.
                <br />
                Supervisors: Prof. Dr. Sayed Mohamed Gad Al-Rab; Dr. Mohamed Farouk Ali.
              </p>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">
                A field study at the General Authority for Investment and Free Zones
                (GAFI), Suez Governorate, based on 60 returned questionnaires (of a
                62-person population). All digital-management dimensions correlate
                significantly with crisis-management efficiency (overall Pearson r =
                0.768; technical requirements r = 0.745; all Sig. = 0.000). In the
                stepwise regression, <strong>databases and information security</strong>{" "}
                (β = 0.228, Sig. 0.035) and{" "}
                <strong>technical and technological requirements</strong> (β = 0.402,
                Sig. 0.003) carry the significant effect, and the final model explains
                about <strong>58.3%</strong> of the variance in crisis-management
                efficiency (adjusted R² = 0.583) — not funding or formal restructuring
                alone.
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                {[
                  "Digital Management",
                  "Crisis Management",
                  "GAFI",
                  "Databases & Information Security",
                  "Field Study",
                ].map((tag) => (
                  <Badge
                    key={tag}
                    variant="secondary"
                    className="hover:bg-accent/20 transition-colors"
                  >
                    {tag}
                  </Badge>
                ))}
              </div>
              <div className="flex flex-wrap gap-3 mb-4">
                <a className={linkClass} href={MAILTO}>
                  <Mail className="w-4 h-4" />
                  Request the full study (144 pages)
                </a>
                <a
                  className={linkSecondaryClass}
                  href={SUMMARY_EN}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FileText className="w-4 h-4" />
                  One-page summary (English)
                </a>
                <a
                  className={linkSecondaryClass}
                  href={SUMMARY_AR}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FileText className="w-4 h-4" />
                  One-page summary (Arabic)
                </a>
              </div>
              <p className="text-sm text-gray-500 mb-8">
                Status: completed and supervised to final submission in 2023; the
                degree was not conferred because the program's legal maximum duration
                elapsed.
              </p>

              <hr className="border-accent/20 mb-8" />

              <div dir="rtl" lang="ar">
                <h3 className="text-xl font-semibold mb-2">
                  أثر الإدارة الرقمية في تحسين كفاءة إدارة الأزمات (دراسة ميدانية)
                </h3>
                <p className="text-sm text-gray-500 mb-4">
                  بحث مقدم لاستكمال متطلبات الماجستير المهني في إدارة الأعمال، كلية
                  التجارة، جامعة قناة السويس، 2023.
                  <br />
                  إشراف: الأستاذ الدكتور سيد محمد جاد الرب، والدكتور محمد فاروق علي.
                </p>
                <p className="text-gray-600 mb-4">
                  دراسة ميدانية على الهيئة العامة للاستثمار والمناطق الحرة بمحافظة
                  السويس، اعتمدت على 60 استبيانًا مسترجعًا (من مجتمع قوامه 62 فردًا).
                  ارتبطت أبعاد الإدارة الرقمية جميعها ارتباطًا دالًا إحصائيًا بكفاءة
                  إدارة الأزمات (معامل ارتباط بيرسون الكلي 0.768؛ والمتطلبات الفنية
                  0.745؛ وجميعها عند دلالة 0.000). وفي نموذج الانحدار التدريجي كان
                  المؤثران الدالان هما <strong>قواعد البيانات وأمن المعلومات</strong>{" "}
                  (β = 0.228، دلالة 0.035) و
                  <strong>المتطلبات الفنية والتقنية</strong> (β = 0.402، دلالة
                  0.003)، وفسر النموذج النهائي نحو <strong>58.3%</strong> من التغير
                  في كفاءة إدارة الأزمات (معامل التحديد المعدل 0.583) — لا التمويل أو
                  إعادة الهيكلة وحدهما.
                </p>
                <div className="flex flex-wrap gap-3 mb-4">
                  <a className={linkClass} href={MAILTO}>
                    <Mail className="w-4 h-4" />
                    طلب الدراسة الكاملة (144 صفحة)
                  </a>
                  <a
                    className={linkSecondaryClass}
                    href={SUMMARY_EN}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FileText className="w-4 h-4" />
                    ملخص من صفحة واحدة (إنجليزي)
                  </a>
                  <a
                    className={linkSecondaryClass}
                    href={SUMMARY_AR}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FileText className="w-4 h-4" />
                    ملخص من صفحة واحدة (عربي)
                  </a>
                </div>
                <p className="text-sm text-gray-500">
                  الحالة: بحث مكتمل بإشراف أكاديمي حتى مرحلة التقديم النهائي في
                  2023؛ ولم تُمنح الدرجة لانتهاء المدة القانونية للبرنامج.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};
