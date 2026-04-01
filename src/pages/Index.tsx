import { Link } from "react-router-dom";
import { Award, Building2, FlaskConical, GraduationCap, ArrowRight } from "lucide-react";
import Layout from "@/components/Layout";
import heroBg from "@/assets/hero-bg.jpg";
import { Button } from "@/components/ui/button";

const highlights = [
  { icon: Award, title: "NAAC Accredited", desc: "Nationally recognized quality standards" },
  { icon: Building2, title: "Autonomous Institution", desc: "Academic freedom with industry-aligned curriculum" },
  { icon: GraduationCap, title: "CSE & CT Departments", desc: "14 UG and 5 PG programs across disciplines" },
  { icon: FlaskConical, title: "Research & Innovation", desc: "Focused on cutting-edge tech research" },
];

const Index = () => (
  <Layout>
    <section className="relative flex min-h-[90vh] items-center overflow-hidden">
      <img src={heroBg} alt="" className="absolute inset-0 h-full w-full object-cover" width={1920} height={1080} />
      <div className="absolute inset-0 hero-overlay" style={{ opacity: 0.4 }} />
      <img
        src="/plogo1.jpg"
        alt="Institute Logo"
        className="absolute left-3 top-3 z-10 h-12 w-auto object-contain sm:left-6 sm:top-6 sm:h-20 md:h-24 lg:h-28"
      />
      <video
        src="/clogogif.mp4"
        autoPlay
        loop
        muted
        playsInline
        className="absolute right-3 top-3 z-10 h-12 w-auto object-contain sm:right-6 sm:top-2 sm:h-20 md:h-24 lg:h-32"
      />
      <div className="relative section-container py-20 sm:py-28 md:py-20">
        <div className="w-full max-w-9xl pt-10 sm:pt-16 md:pt-0">
          <h1 className="animate-fade-up mb-2 max-w-[17rem] font-display text-2xl font-bold leading-tight text-white sm:max-w-3xl sm:text-3xl md:text-4xl lg:text-5xl">
            International Conference on Intelligent Cyber and Data Technologies
          </h1>
          <h2 className="font-display text-xl font-bold text-[#FFD54F] sm:text-2xl md:text-3xl lg:text-4xl">
            ICICDT <span className="text-[#FFD54F]">2026</span>
          </h2>
          <p className="animate-fade-up-delay-1 mb-1 text-sm font-medium leading-6 text-primary-foreground/80 sm:text-lg md:text-2xl">
            Organized by
          </p>
          <p className="animate-fade-up-delay-1 mb-1 max-w-[18rem] text-sm font-medium leading-6 text-primary-foreground/80 sm:max-w-none sm:text-lg md:text-2xl">
            Department of Computer Science and Engineering &amp;
          </p>
          <p className="animate-fade-up-delay-1 mb-1 max-w-[18rem] text-sm font-medium leading-6 text-primary-foreground/80 sm:max-w-none sm:text-lg md:text-2xl">
            Department of Computer Technology
          </p>
          <div className="animate-fade-up-delay-1 my-5 h-1 w-20 rounded bg-primary-foreground/40" />

          <div className="animate-fade-up-delay-2 mb-2 mt-6">
            <p className="mt-1 max-w-[18rem] text-lg font-bold leading-7 text-white sm:max-w-none sm:text-2xl md:text-3xl">
              PERI Institute Of Technology, Chennai, India
            </p>
            <p className="mt-1 max-w-[18rem] text-sm leading-6 text-primary-foreground/80 sm:max-w-none sm:text-lg md:text-xl">
              (An Autonomous Instituition, NAAC Accrediation )
            </p>
          </div>
          <div className="animate-fade-up-delay-2 mb-2 mt-6">
            <p className="animate-fade-up-delay-1 mb-1 text-sm font-medium leading-6 text-primary-foreground/80 sm:text-lg md:text-xl">
              In assosiation with
            </p>
            <p className="mt-1 max-w-[18rem] text-lg font-bold leading-7 text-white sm:max-w-none sm:text-2xl md:text-3xl">
              FDRE TVT Institute Addis Ababa Ethiopia
            </p>
            <img
              src="/alogo.jpg"
              alt="FDRE TVT Institute logo"
              className="mt-3 h-14 w-auto object-contain sm:h-20"
            />
          </div>

          <p className="animate-fade-up-delay-3 mb-6 mt-4 text-xs tracking-wide text-primary-foreground/80 sm:mb-8 sm:text-base">
            April 8, 2026 - Chennai, India
          </p>
          <div className="animate-fade-up-delay-3 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
            <Link
              to="/submission"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary-foreground px-5 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary-foreground/90 sm:w-auto sm:px-6 sm:text-base"
            >
              Submit Paper <ArrowRight className="h-4 w-4" />
            </Link>
            <Button
              onClick={() => window.open("https://forms.gle/WV9s47phGWEindz7A", "_blank")}
              className="w-full border border-white px-5 py-4 text-sm sm:w-auto sm:px-10 sm:py-6 sm:text-lg"
            >
              Register
            </Button>
          </div>
        </div>
      </div>
    </section>

    <section className="section-padding bg-muted/50 pb-10 pt-10">
      <div className="section-container">
        <div className="mx-auto max-w-3xl text-center animate-fade-up">
          <h2 className="mb-5 font-display text-xl font-bold text-foreground sm:text-2xl md:text-4xl">
            About <span className="gradient-text">PERI Institute of Technology</span>
          </h2>
          <p className="text-sm leading-7 text-muted-foreground sm:text-lg md:text-xl">
            PERI Institute of Technology (PERI IT), established in 2010 by PERI Educational and Charitable Trust, aims to provide quality technical education with NAAC accreditation. Located in Mannivakkam, Chennai, the institute spans 15 acres with modern infrastructure including smart classrooms, labs, transport, cafeteria, and library. It offers 14 UG and 5 PG programs, focusing on holistic student development.
          </p>
        </div>
      </div>
    </section>

    <section className="section-padding bg-background pb-10 pt-10">
      <div className="section-container">
        <h2 className="mb-8 text-center font-display text-xl font-bold text-foreground sm:mb-12 sm:text-2xl md:text-4xl">
          Why <span className="gradient-text">ICICDT 2026</span>?
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {highlights.map((h, i) => (
            <div key={i} className="cyber-card animate-fade-up text-center" style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <h.icon className="h-6 w-6" />
              </div>
              <h3 className="mb-2 font-display font-semibold text-foreground">{h.title}</h3>
              <p className="text-sm leading-6 text-muted-foreground">{h.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="section-padding bg-background pt-10">
      <div className="section-container">
        <h2 className="mb-8 text-center font-display text-xl font-bold text-foreground sm:mb-10 sm:text-2xl md:text-4xl">
          Key <span className="gradient-text">Speakers</span>
        </h2>

        <div className="mx-auto grid max-w-2xl gap-4 sm:grid-cols-2 sm:gap-8">
          <div className="cyber-card speaker-card-1 animate-fade-up px-4 py-5 text-center sm:px-6 sm:py-6">
            <div className="mx-auto mb-4 h-28 w-28 overflow-hidden rounded-full border-2 border-primary/20 sm:h-40 sm:w-40">
              <img src="/speaker1.jpg" alt="Speaker 1" className="h-full w-full object-cover" />
            </div>

            <h3 className="font-display text-sm font-semibold text-foreground sm:text-lg">
              Dr. Ravindra Babu Bellam, PhD
            </h3>

            <p className="mt-1 text-sm leading-6 text-muted-foreground">
              Professor - Computer Science & Engineering
              <br />
              FDRE TVT Institute, Addis Ababa, Ethiopia
            </p>
          </div>

          <div className="cyber-card speaker-card-2 animate-fade-up px-4 py-5 text-center sm:px-6 sm:py-6">
            <div className="mx-auto mb-4 h-28 w-28 overflow-hidden rounded-full border-2 border-primary/20 sm:h-40 sm:w-40">
              <img src="/speaker2.jpg" alt="Speaker 2" className="h-full w-full object-cover" />
            </div>

            <h3 className="font-display text-sm font-semibold text-foreground sm:text-lg">Prof S Bose</h3>

            <p className="mt-1 text-sm leading-6 text-muted-foreground">
              Professor
              <br />
              Department of Computer Science and Engineering
              <br />
              Anna University
            </p>
          </div>
        </div>
      </div>
    </section>
  </Layout>
);

export default Index;