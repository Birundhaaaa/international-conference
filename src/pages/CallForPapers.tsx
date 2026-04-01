import { FileText, Brain, HeartPulse, BarChart3, Shield, Cloud, Cpu, Leaf, Atom, Database, Eye, Tractor } from "lucide-react";
import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";

const topics = [
  { icon: Brain, label: "Intelligent Systems" },
  { icon: HeartPulse, label: "AI in Healthcare & Smart Cities" },
  { icon: Eye, label: "Explainable AI (XAI)" },
  { icon: Database, label: "Big Data Technologies" },
  { icon: BarChart3, label: "Data Visualization" },
  { icon: Tractor, label: "IoT Security / Smart Agriculture" },
  { icon: Shield, label: "Digital Forensics" },
  { icon: Cloud, label: "Cloud & Application Security" },
  { icon: Cpu, label: "Applications of LLM" },
  { icon: Database, label: "Data Engineering" },
  { icon: Leaf, label: "Green AI" },
  { icon: Atom, label: "Quantum Computing" },
];

const CallForPapers = () => (
  <Layout>
    <PageHeader title="Call for Papers" subtitle="Technical papers describing original, unpublished results are invited" icon={FileText} />
    <section className="section-padding bg-background pt-10">
      <div className="section-container">
        <p className="mx-auto mb-10 max-w-3xl text-center text-base leading-relaxed text-muted-foreground sm:mb-14 sm:text-lg md:text-xl">
          We invite submissions in the following areas of Intelligent Cyber and Data Technologies. Authors are encouraged to submit original, unpublished work for review.
        </p>
        <div className="grid gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4 xl:gap-8">
          {topics.map((t, i) => (
            <div key={i} className="cyber-card flex items-center gap-4 p-5 transition-transform duration-300 hover:scale-105 sm:gap-5 sm:p-6 md:p-7">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary sm:h-14 sm:w-14">
                <t.icon className="h-6 w-6 md:h-8 md:w-8" />
              </div>
              <span className="text-sm font-medium text-foreground sm:text-base md:text-lg">{t.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default CallForPapers;