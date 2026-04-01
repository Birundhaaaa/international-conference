import { CalendarDays, FileUp, CheckCircle, FileText } from "lucide-react";
import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";

const dates = [
  { icon: FileUp, label: "Submission of Abstract", date: "28th March 2026", status: "upcoming" },
  { icon: CheckCircle, label: "Intimation of Acceptance", date: "3th April 2026", status: "upcoming" },
  { icon: FileText, label: "Submission of Full Paper", date: "6th April 2026", status: "upcoming" },
];

const ImportantDates = () => (
  <Layout>
    <PageHeader title="Important Dates" subtitle="Key deadlines for the conference" icon={CalendarDays} />
    <section className="section-padding bg-background pt-10">
      <div className="section-container mx-auto max-w-2xl">
        <div className="relative">
          <div className="absolute bottom-0 left-5 top-0 w-0.5 bg-border sm:left-6" />
          <div className="space-y-6 sm:space-y-8">
            {dates.map((d, i) => (
              <div key={i} className="relative flex items-start gap-4 sm:gap-6">
                <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground sm:h-12 sm:w-12">
                  <d.icon className="h-4 w-4 sm:h-5 sm:w-5" />
                </div>
                <div className="cyber-card flex-1 p-5 sm:p-6">
                  <p className="mb-1 text-sm text-muted-foreground">{d.label}</p>
                  <p className="font-display text-lg font-bold text-foreground sm:text-xl">{d.date}</p>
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