import { Users, Crown, Star, UserCheck, MapPin, Mail, Phone } from "lucide-react";
import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";

interface CommitteeSection {
  title: string;
  icon: typeof Users;
  members: string[];
}

const committees: CommitteeSection[] = [
  {
    title: "Chief Patrons",
    icon: Crown,
    members: [
      "Shri. Saravanan Periasamy – Chairman, PERI Education",
      "Mr. K. Periasamy – Managing Director, PERI Education",
      "Mr. Sasikumar Veerarajan – COO, PERI Education",
    ],
  },
  {
    title: "Patrons",
    icon: Star,
    members: [
      "Dr. R. Palson Kennedy – Principal",
      "Dr. B. Magesh – Vice Principal",
    ],
  },
  {
    title: "Convenors",
    icon: UserCheck,
    members: [
      "Dr. D. Manohari – HoD / CSE",
      "Prof. A. Vijayanarayanan – HoD / CT",
    ],
  },
  {
    title: "Coordinators",
    icon: Users,
    members: [
      "Mrs. R. Kiruthika, AP/CSE",
      "Ms. S. Sowmiya, AP/CT",
    ],
  },
  {
    title: "Organizing Committee",
    icon: Users,
    members: [
      "Dr. T. Senthil Kumar, Prof/CSE",
      "Dr. K.R. Uthayan, Prof/CSE",
      "Dr. P. Maria Jesi, ASP/CSE",
      "Mrs. G. Sophia Jasmine, AP/CSE",
      "Mrs. V. Rajeshwari, AP/CSE",
      "Mrs. N. Suganya, AP/CSE",
      "Mrs. B. Rajaveni, AP/CSE",
      "Mrs. T. Priyanka, AP/CSE",
      "Mrs. B. Nishanthi, AP/CT",
      "Ms. B. Amirthavarshini, AP/CT",
      "Mr. S. K. Syed Ali, AP/CT",
      "Mr. M. Meenatchi Sundaram, AP/CT",
    ],
  },
  {
    title: "International Advisory & Technical Committee",
    icon: Users,
    members: [
      "Dr. Santhosh Fernandes, London South Bank University, UK",
      "Dr. Chaman Lal Sabharwal, Missouri University of S&T, USA",
      "Dr. Ahmed J. Obaid, University of Kufa, Iraq",
      "Dr. Ayman Al-Dmour, Al-Balqa Applied University, Jordan",
      "Dr. Musavarah Sarwar, Government College University, Pakistan",
      "Dr. Mohammad Tabrez Quasim, University of Bisha, KSA",
    ],
  },
  {
    title: "National Advisory & Technical Committee",
    icon: Users,
    members: [
      "Dr. B. Paramasivan, NIT Nagaland",
      "Dr. R. Baskaran, Anna University, Chennai",
      "Dr. C. Mala, NIT Trichy",
      "Dr. V. Vijayakumar, SRM IST, Chennai",
      "Dr. R. Manikandan, SRM TRP Engineering College",
      "Dr. N. Jeyanthi, VIT, Vellore",
      "Dr. K. Ramar, Muthayammal Engineering College",
      "Dr. R. Kanagavalli, Bishop Heber College, Trichy",
      "Dr. N. Malarvizhi, SRM IST, Chennai",
    ],
  },
];

const Committees = () => (
  <Layout>
    <PageHeader title="Organizing Committee & Advisory Board" subtitle="Meet the people behind ICICDT 2026" icon={Users} />
    <section className="section-padding bg-background">
      <div className="section-container">
        <div className="space-y-10">
          {committees.map((c, i) => (
            <div key={i}>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                  <c.icon className="w-5 h-5" />
                </div>
                <h2 className="font-display text-xl font-bold text-foreground">{c.title}</h2>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {c.members.map((m, j) => (
                  <div key={j} className="cyber-card py-4 px-5">
                    <p className="text-sm font-medium text-foreground">{m}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Address */}
        <div className="mt-16 cyber-card neon-border">
          <h3 className="font-display text-xl font-bold text-foreground mb-4 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-accent" /> Address for Correspondence
          </h3>
          <div className="text-muted-foreground space-y-2 text-sm">
            <p className="font-semibold text-foreground">PERI Institute of Technology</p>
            <p>PERI Knowledge Park, Mannivakkam, Chennai – 600048, Tamil Nadu, India</p>
            <p className="flex items-center gap-2"><Mail className="w-4 h-4 text-primary" /> perisconference@gmail.com</p>
            <p className="flex items-center gap-2"><Phone className="w-4 h-4 text-primary" /> +91 44 3505 5400</p>
            <p className="flex items-center gap-2"><Phone className="w-4 h-4 text-primary" /> 98845 33103 / 98401 29260</p>
          </div>
        </div>
      </div>
    </section>
  </Layout>
);

export default Committees;
