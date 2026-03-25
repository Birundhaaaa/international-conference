import { Link } from "react-router-dom";
import { Award, Building2, FlaskConical, GraduationCap, ArrowRight } from "lucide-react";
import Layout from "@/components/Layout";
import heroBg from "@/assets/hero-bg.jpg";

const highlights = [
  { icon: Award, title: "NAAC Accredited", desc: "Nationally recognized quality standards" },
  { icon: Building2, title: "Autonomous Institution", desc: "Academic freedom with industry-aligned curriculum" },
  { icon: GraduationCap, title: "CSE & CT Departments", desc: "14 UG and 5 PG programs across disciplines" },
  { icon: FlaskConical, title: "Research & Innovation", desc: "Focused on cutting-edge tech research" },
];

const Index = () => (
  <Layout>
    {/* Hero */}
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      <img src={heroBg} alt="" className="absolute inset-0 w-full h-full object-cover" width={1920} height={1080} />
      <div className="absolute inset-0 hero-overlay opacity-85" />
      <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-transparent to-transparent" />
      <div className="relative section-container py-20">
        <div className="max-w-3xl">
          <div className="animate-fade-up inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent/30 bg-accent/10 text-accent text-sm font-medium mb-6">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse-glow" />
            08 April 2026 · Chennai, India
          </div>
          <h1 className="animate-fade-up-delay-1 font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-4">
            ICICDT <span className="text-accent">2026</span>
          </h1>
          <p className="animate-fade-up-delay-2 text-xl md:text-2xl text-primary-foreground/80 font-display font-medium mb-2">
            International Conference on Intelligent Cyber and Data Technologies
          </p>
          <p className="animate-fade-up-delay-2 text-primary-foreground/60 mb-2">
            Organized by the Department of Computer Science and Engineering & Department of Computer Technology
          </p>
          <p className="animate-fade-up-delay-2 text-primary-foreground/50 text-sm mb-8">
            PERI Institute of Technology (An Autonomous Institution, NAAC Accredited)
          </p>
          <div className="animate-fade-up-delay-3 flex flex-wrap gap-4">
            <Link
              to="/submission"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors"
            >
              Submit Paper <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-primary-foreground/20 text-primary-foreground font-semibold hover:bg-primary-foreground/10 transition-colors"
            >
              View Details
            </Link>
          </div>
        </div>
      </div>
    </section>

    {/* Intro */}
    <section className="section-padding bg-background">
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
    <section className="section-padding bg-muted/50">
      <div className="section-container">
        <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-12 text-foreground">
          Why <span className="gradient-text">ICICDT 2026</span>?
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((h, i) => (
            <div key={i} className={`cyber-card text-center animate-fade-up-delay-${Math.min(i, 3) + 1 > 3 ? 3 : i}`} style={{ animationDelay: `${i * 0.1}s` }}>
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
