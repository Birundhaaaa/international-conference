import { CalendarDays, FileUp, CheckCircle, FileText } from "lucide-react";
import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";

const dates = [
  { icon: FileUp, label: "Submission of Abstract", date: "28 March 2026", status: "upcoming" },
  { icon: CheckCircle, label: "Intimation of Acceptance", date: "03 April 2026", status: "upcoming" },
  { icon: FileText, label: "Submission of Full Paper", date: "06 April 2026", status: "upcoming" },
];

const ImportantDates = () => (
  <Layout>
    <PageHeader title="Important Dates" subtitle="Key deadlines for the conference" icon={CalendarDays} />
    <section className="section-padding bg-background">
      <div className="section-container max-w-2xl mx-auto">
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-border" />
          <div className="space-y-8">
            {dates.map((d, i) => (
              <div key={i} className="relative flex items-start gap-6">
                <div className="relative z-10 w-12 h-12 rounded-xl bg-primary text-primary-foreground flex items-center justify-center shrink-0">
                  <d.icon className="w-5 h-5" />
                </div>
                <div className="cyber-card flex-1">
                  <p className="text-sm text-muted-foreground mb-1">{d.label}</p>
                  <p className="font-display text-xl font-bold text-foreground">{d.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  </Layout>
);

export default ImportantDates;
