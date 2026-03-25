import { Mic, QrCode } from "lucide-react";
import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";

const keySpeakers = [
  { name: "Speaker 1" },
  { name: "Speaker 2" },
];

const Details = () => (
  <Layout>
    <PageHeader
      title="Conference Details"
      subtitle="Key Speakers & Event Information"
      icon={Mic}
    />

    <section className="section-padding bg-background">
      <div className="section-container">
        <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-10 text-foreground">
          Key <span className="gradient-text">Speakers</span>
        </h2>
        <div className="grid sm:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {keySpeakers.map((speaker, i) => (
            <div key={i} className="cyber-card text-center animate-fade-up" style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="w-36 h-36 rounded-full bg-muted mx-auto mb-5 flex items-center justify-center border-2 border-primary/20 overflow-hidden">
                <Mic className="w-12 h-12 text-muted-foreground" />
              </div>
              <h3 className="font-display font-bold text-foreground text-xl">{speaker.name}</h3>
              <p className="text-sm text-muted-foreground mt-2">Insert speaker image above</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="section-padding bg-muted/50">
      <div className="section-container">
        <div className="max-w-md mx-auto text-center animate-fade-up">
          <h2 className="font-display text-2xl md:text-3xl font-bold mb-8 text-foreground">
            Scan for <span className="gradient-text">More Info</span>
          </h2>
          <div className="cyber-card inline-flex flex-col items-center p-8">
            <div className="w-48 h-48 bg-muted rounded-xl flex items-center justify-center border-2 border-dashed border-primary/30">
              <QrCode className="w-16 h-16 text-muted-foreground" />
            </div>
            <p className="text-sm text-muted-foreground mt-4">QR Code Placeholder</p>
          </div>
        </div>
      </div>
    </section>
  </Layout>
);

export default Details;
