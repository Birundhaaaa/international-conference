import { Upload, Mail, FileType, Type, AlignLeft, Heading, MessageCircle } from "lucide-react";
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
    <section className="section-padding bg-background pt-10">
      <div className="section-container mx-auto max-w-3xl">
        <div className="mb-12 grid gap-6 md:grid-cols-2 md:gap-8">
          <div className="cyber-card neon-border p-6 text-center transition-transform duration-300 hover:scale-105 md:p-8">
            <Mail className="mx-auto mb-4 h-10 w-10 text-accent" />
            <h2 className="mb-2 font-display text-xl font-bold text-foreground">Submit via Email</h2>
            <a href="mailto:perisconference@gmail.com" className="break-all text-base font-semibold text-primary hover:underline sm:text-lg">
              pericseconference@gmail.com
            </a>
          </div>

          <div className="cyber-card neon-border p-6 text-center md:p-8">
            <MessageCircle className="mx-auto mb-4 h-10 w-10 text-accent" />
            <h2 className="mb-2 font-display text-xl font-bold text-foreground">WhatsApp Contact</h2>
            <a
              href="https://chat.whatsapp.com/FRakcIYHavYD2QJNZBx95v?mode=gi_t"
              target="_blank"
              rel="noreferrer"
              className="text-base font-semibold text-primary hover:underline sm:text-lg"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>

        <h3 className="mb-8 font-display text-2xl font-bold text-foreground md:text-3xl">Formatting Guidelines</h3>
        <div className="grid gap-4 sm:grid-cols-2">
          {guidelines.map((g, i) => (
            <div key={i} className="cyber-card flex items-center gap-4 p-5 sm:p-6">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <g.icon className="h-5 w-5" />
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