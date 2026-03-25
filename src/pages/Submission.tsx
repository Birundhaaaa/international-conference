import { Upload, Mail, FileType, Type, AlignLeft, Heading } from "lucide-react";
import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";

const guidelines = [
  { icon: FileType, label: "File Format", value: "IEEE-DOC / IEEE-DOCX" },
  { icon: Type, label: "Font", value: "Times New Roman" },
  { icon: AlignLeft, label: "Font Size", value: "12" },
  { icon: AlignLeft, label: "Line Spacing", value: "1.5" },
  { icon: Heading, label: "Title", value: "Bold" },
];

const Submission = () => (
  <Layout>
    <PageHeader title="Submission of Manuscripts" subtitle="Guidelines for submitting your research paper" icon={Upload} />
    <section className="section-padding bg-background">
      <div className="section-container max-w-3xl mx-auto">
        {/* Email */}
        <div className="cyber-card neon-border mb-8 text-center">
          <Mail className="w-10 h-10 text-accent mx-auto mb-4" />
          <h2 className="font-display text-xl font-bold text-foreground mb-2">Submit via Email</h2>
          <a href="mailto:perisconference@gmail.com" className="text-primary text-lg font-semibold hover:underline">
            perisconference@gmail.com
          </a>
        </div>

        {/* Format */}
        <h3 className="font-display text-xl font-bold text-foreground mb-6">Formatting Guidelines</h3>
        <div className="grid sm:grid-cols-2 gap-4">
          {guidelines.map((g, i) => (
            <div key={i} className="cyber-card flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <g.icon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{g.label}</p>
                <p className="font-semibold text-foreground">{g.value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default Submission;
