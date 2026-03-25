import { Building2, BookOpen, Globe } from "lucide-react";
import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";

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
    <PageHeader title="About" subtitle="Learn about our institution, departments, and the conference" icon={Building2} />
    <section className="section-padding bg-background">
      <div className="section-container space-y-10">
        {sections.map((s, i) => (
          <div key={i} className="cyber-card flex flex-col md:flex-row gap-6 items-start">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary/10 text-primary shrink-0">
              <s.icon className="w-7 h-7" />
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-foreground mb-3">{s.title}</h2>
              <p className="text-muted-foreground leading-relaxed">{s.content}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  </Layout>
);

export default About;
