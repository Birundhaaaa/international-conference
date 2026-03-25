import { BookOpen, IndianRupee, Users, QrCode } from "lucide-react";
import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";

const journals = [
  "International Journal of Advanced Research in Science, Engineering & Technology",
  "International Journal of Innovative Research in Computer and Communication Engineering",
  "Journal of Information Security and Cybercrimes Research (JISCR)",
];

const Publications = () => (
  <Layout>
    <PageHeader title="Research Publications" subtitle="Publication opportunities for accepted papers" icon={BookOpen} />
    <section className="section-padding bg-background">
      <div className="section-container">
        <div className="grid lg:grid-cols-3 gap-6 mb-12">
          <div className="cyber-card text-center">
            <IndianRupee className="w-8 h-8 text-primary mx-auto mb-3" />
            <p className="text-sm text-muted-foreground">Registration Fee</p>
            <p className="font-display text-2xl font-bold text-foreground">₹1,000</p>
            <p className="text-sm text-muted-foreground mt-1">per paper</p>
          </div>
          <div className="cyber-card text-center">
            <Users className="w-8 h-8 text-primary mx-auto mb-3" />
            <p className="text-sm text-muted-foreground">Open To</p>
            <p className="font-display text-lg font-bold text-foreground">Students, Researchers, Faculty & Industry</p>
          </div>
          <div className="cyber-card text-center neon-border flex flex-col items-center justify-center">
            <QrCode className="w-16 h-16 text-accent mb-3" />
            <p className="text-sm text-muted-foreground">QR Code for Registration</p>
            <p className="text-xs text-muted-foreground mt-1">(To be updated)</p>
          </div>
        </div>

        <h3 className="font-display text-xl font-bold text-foreground mb-6">Selected Papers Published In</h3>
        <div className="space-y-4">
          {journals.map((j, i) => (
            <div key={i} className="cyber-card flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <BookOpen className="w-5 h-5" />
              </div>
              <p className="font-medium text-foreground text-sm">{j}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default Publications;
