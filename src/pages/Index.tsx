import { Link } from "react-router-dom";
import { Award, Building2, FlaskConical, GraduationCap, ArrowRight, Mic } from "lucide-react";
import Layout from "@/components/Layout";
import heroBg from "@/assets/hero-bg.jpg";

const highlights = [
  { icon: Award, title: "NAAC Accredited", desc: "Nationally recognized quality standards" },
  { icon: Building2, title: "Autonomous Institution", desc: "Academic freedom with industry-aligned curriculum" },
  { icon: GraduationCap, title: "CSE & CT Departments", desc: "14 UG and 5 PG programs across disciplines" },
  { icon: FlaskConical, title: "Research & Innovation", desc: "Focused on cutting-edge tech research" },
];

const keySpeakers = [
  { name: "Speaker 1" },
  { name: "Speaker 2" },
];

const Index = () => (
  <Layout>
    {/* Hero */}
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      <img src={heroBg} alt="" className="absolute inset-0 w-full h-full object-cover" width={1920} height={1080} />
      <div className="absolute inset-0 hero-overlay opacity-90" />
      <div className="relative section-container py-20">
        <div className="max-w-3xl">
          <h1 className="animate-fade-up font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-2">
            PERI Institute of Technology
          </h1>
          <p className="animate-fade-up-delay-1 text-lg md:text-xl text-primary-foreground/80 font-medium mb-1">
            An Autonomous Institution, NAAC Accredited
          </p>
          <div className="animate-fade-up-delay-1 w-20 h-1 bg-primary-foreground/40 rounded my-5" />
          <p className="animate-fade-up-delay-2 text-primary-foreground/70 mb-1">
            Organized by the Department of Computer Science and Engineering &amp; Department of Computer Technology
          </p>
          <div className="animate-fade-up-delay-2 mt-6 mb-2">
            <h2 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-primary-foreground">
              ICICDT <span className="text-primary-foreground/90">2026</span>
            </h2>
            <p className="text-lg md:text-xl text-primary-foreground/80 mt-1">
              International Conference on Intelligent Cyber and Data Technologies
            </p>
          </div>
          <p className="animate-fade-up-delay-3 text-primary-foreground/60 text-sm mt-4 mb-8">
            📅 08 April 2026 · Chennai, India
          </p>
          <div className="animate-fade-up-delay-3 flex flex-wrap gap-4">
            <Link
              to="/submission"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary-foreground text-primary font-semibold hover:bg-primary-foreground/90 transition-colors"
            >
              Submit Paper <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/details"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-primary-foreground/30 text-primary-foreground font-semibold hover:bg-primary-foreground/10 transition-colors"
            >
              View Details
            </Link>
          </div>
        </div>
      </div>
    </section>

    {/* Key Speakers */}
    <section className="section-padding bg-background">
      <div className="section-container">
        <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-10 text-foreground">
          Key <span className="gradient-text">Speakers</span>
        </h2>
        <div className="grid sm:grid-cols-2 gap-8 max-w-2xl mx-auto">
          {keySpeakers.map((speaker, i) => (
            <div key={i} className="cyber-card text-center animate-fade-up" style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="w-28 h-28 rounded-full bg-muted mx-auto mb-4 flex items-center justify-center border-2 border-primary/20">
                <Mic className="w-10 h-10 text-muted-foreground" />
              </div>
              <h3 className="font-display font-semibold text-foreground text-lg">{speaker.name}</h3>
              <p className="text-sm text-muted-foreground mt-1">Speaker photo placeholder</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Intro */}
    <section className="section-padding bg-muted/50">
      <div className="section-container">
        <div className="max-w-3xl mx-auto text-center animate-fade-up">
          <h2 className="font-display text-2xl md:text-3xl font-bold mb-6 text-foreground">
            About <span className="gradient-text">PERI Institute of Technology</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            PERI Institute of Technology (PERI IT), established in 2010 by PERI Educational and Charitable Trust, aims to provide quality technical education with NAAC accreditation. Located in Mannivakkam, Chennai, the institute spans 15 acres with modern infrastructure including smart classrooms, labs, transport, cafeteria, and library. It offers 14 UG and 5 PG programs, focusing on holistic student development.
          </p>
        </div>
      </div>
    </section>

    {/* Highlights */}
    <section className="section-padding bg-background">
      <div className="section-container">
        <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-12 text-foreground">
          Why <span className="gradient-text">ICICDT 2026</span>?
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((h, i) => (
            <div key={i} className="cyber-card text-center animate-fade-up" style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary mb-4">
                <h.icon className="w-6 h-6" />
              </div>
              <h3 className="font-display font-semibold text-foreground mb-2">{h.title}</h3>
              <p className="text-sm text-muted-foreground">{h.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default Index;
