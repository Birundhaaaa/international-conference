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
    <section className="section-padding bg-background">
      <div className="section-container">
        <p className="text-muted-foreground max-w-2xl mb-12 text-center mx-auto">
          We invite submissions in the following areas of Intelligent Cyber and Data Technologies. Authors are encouraged to submit original, unpublished work for review.
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {topics.map((t, i) => (
            <div key={i} className="cyber-card flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <t.icon className="w-5 h-5" />
              </div>
              <span className="font-medium text-foreground text-sm">{t.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default CallForPapers;
