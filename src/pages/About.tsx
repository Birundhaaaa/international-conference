import { Building2, BookOpen, Globe } from "lucide-react";
import Layout from "@/components/Layout";

const sections = [
  {
    icon: Building2,
    title: "About the College",
    content:
      "PERI Institute of Technology (PERI IT), established in 2010 by PERI Educational and Charitable Trust, is committed to providing quality technical education. The institution is NAAC accredited and recognized as an Autonomous Institution. Located in Mannivakkam, Chennai, the campus spans 15 acres with modern infrastructure including smart classrooms, state-of-the-art laboratories, transport facilities, cafeteria, and a well-equipped library. The institute offers 14 UG and 5 PG programs with a strong focus on holistic student development.",
  },
  {
    icon: BookOpen,
    title: "About the Departments",
    content:
      "The Department of Computer Science and Engineering (CSE), established in 2010, offers 6 UG and 1 PG programs. The Department of Computer Technology (CT) offers 3 UG programs. Both departments emphasize fundamentals, real-time problem solving, and exposure to the latest technologies, supported by experienced and dedicated faculty members.",
  },
  {
    icon: Globe,
    title: "About the Conference",
    content:
      "The International Conference on Intelligent Cyber and Data Technologies (ICICDT 2026) promotes research and development in Computer Science and Engineering & Computer Technology. The conference encourages interaction among researchers, scientists, engineers, and students. It provides a platform for presenting original research and innovative ideas, and includes invited talks from distinguished academic and industry experts.",
  },
];

const About = () => (
  <Layout>
    <div className="bg-primary text-primary-foreground">
      <div className="section-container py-10 md:py-12">
        <div className="animate-fade-up">
          <Building2 className="mb-4 h-10 w-10 text-primary-foreground/80" />
          <h1 className="mb-3 font-display text-3xl font-bold md:text-4xl">About</h1>
          <p className="max-w-2xl text-base text-primary-foreground/70 sm:text-lg">
            Learn about our institution, departments, and the conference
          </p>
        </div>
      </div>
    </div>
    <section className="section-padding bg-background pt-10">
      <div className="section-container space-y-6 md:space-y-10">
        {sections.map((s, i) => (
          <div key={i} className="cyber-card flex flex-col items-start gap-5 p-6 sm:p-8 md:flex-row md:gap-6 md:p-10">
            <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary sm:h-14 sm:w-14">
              <s.icon className="h-7 w-7" />
            </div>
            <div className="flex-1">
              <h2 className="mb-3 font-display text-xl font-bold text-foreground">{s.title}</h2>
              <p className="text-base leading-relaxed text-muted-foreground sm:text-lg md:text-xl" style={{ textAlign: "justify" }}>
                {s.content}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  </Layout>
);

export default About;
