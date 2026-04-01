import { Users, Crown, Star, UserCheck, MapPin, Mail, Phone } from "lucide-react";
import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";

interface CommitteeSection {
  title: string;
  icon: typeof Users;
  members: string[];
}

const splitMember = (member: string) => {
  const parts = member.split(/\s+-\s+/);

  if (parts.length < 2) {
    return { name: member.trim(), designation: "" };
  }

  return {
    name: parts[0].trim(),
    designation: parts.slice(1).join(" - ").trim(),
  };
};

const committees: CommitteeSection[] = [
  {
    title: "Chief Patrons",
    icon: Crown,
    members: [
      "Shri. Saravanan Periasamy - Chairman, PERI Education",
      "Shri. K. Periasamy - Managing Director, PERI Education",
      "Shri. Sasikumar Veerarajan - COO, PERI Education",
    ],
  },
  {
    title: "Patrons",
    icon: Star,
    members: [
      "Dr. R. Palson Kennedy - Principal",
      "Dr. B. Magesh - Vice Principal",
    ],
  },
  {
    title: "Convenors",
    icon: UserCheck,
    members: [
      "Dr. D. Manohari - HoD / CSE",
      "Prof. A. Vijayanarayanan - HoD / CT",
    ],
  },
  {
    title: "Coordinators",
    icon: Users,
    members: [
      "Dr. S. Ramamoorthy, Professor/CSE",
      "Ms.Dr. Vasu Piniti, Professor/CSE",
      "Dr. S. Naveen Kumar, Associate Professor/CSE",
      "Dr. S. Dr. S.Sunitha, Associate Professor/CSE",
      "Dr. K. Kotteswari, Associate Professor/CSE",
      "Mr.V.Dharma Prakash, Assistant Professor/CSE",
      "Ms.N.Premavathy, Assistant Professor/CSE",
      "Mr.S.Athirayan, Assistant Professor/CT",
    ],
  },
  {
    title: "Organizing Committee",
    icon: Users,
    members: [
      "Dr.R.Thamizharasan, Associate Professor/CSE",
      "Dr. R Babu, Associate Professor/CSE",
      "Mr. S. Duarimurugan, Associate Professor/CSE",
      "Ms. M.Janaki, Assistant Professor/CSE",
      "Ms. B. K. Banupriya, Assistant Professor/CSE",
      "Mr. K. Maniraj, Assistant Professor/CSE",
      "Mr. J. Kennedy, Assistant Professor/CSE",
      "Ms. M. Divya, Assistant Professor/CSE",
      "Ms. R.Nivedha, Assistant Professor/CSE",
      "Ms. S.Maheswari, Assistant Professor/CT",
      "Ms.S. Samyuktha, Assistant Professor/CT",
    ],
  },
  {
    title: "International Advisory & Technical Committee",
    icon: Users,
    members: [
      "Dr. Muviyath Mohamed, Professor, University of Maldives",
      "Dr. Noushathshaffi, AP& Principal Investigator (TRC), CAS, Oman",
      "Dr. Lochandaka Ranathunga, Professor, University of Moratuwa, Srilanka",
      "Dr. M.H. Rahmani Doust, University of Neyshabur, IRAN",
      "Dr.Saaveethya Sivakumar, Curtin University, Malaysia",
      "Dr. Sasi Kumar Sridharan, Professor, King Khalid University,Saudi Arabia",
      "Dr .Paul Rotridge, Professor, King Khalid University, Saudi Arabia",
      "Dr.Yaasir Salehedin Khalil Osman, University of Technology and Applied Sciences, Shinas, Oman",
      "Dr. Christos Tjortjis, Full Professor of Knowledge Discovery and Software Engineering SystemsInternational Hellenic University, Thessaloniki, Greece",
    ],
  },
  {
    title: "National Advisory & Technical Committee",
    icon: Users,
    members: [
      "Dr.Dejey, Professor, Central University of TamilNadu, Tiruvarur",
      "Dr. M. Ezhilarasan, Professor, Pondicherry Technological University, Pondicherry",
      "Dr. B. Rajesh Kanna, Dean Academics, Rajiv Gandhi National Institute for Youth Development, Chennai",
      "Dr.E.Govindaraj, Professor,MES College of Engg, Kerala",
      "Dr. Cyril Raj, Professor, MGR University, Chennai",
      "Dr.Vijay Singh Rathore, Professor, Jaipur Engineering College, Rajasthan",
      "Dr.M.N.Giriprasad, Professor, JNTU College of Engineering, Anathapur",
      "Dr. B. Chellapraba, Professor, Department of IT, Karpagam Institute of Technology, Coimbatore",
      "Dr. K. Vijayalakshmi, Associate Professor, Department of Computational Intelligence, SRMIST, Kattankulathur, Chennai",
      "Dr.B.Surendiran, Associate Professor, NIT,Pudhucherry",
      "Dr. S.Tamilarasi, Professor, Department of Information Technology, St.Peter's Institute of Higher Education and Research, Chennai",
      "Dr.N.Kanya, Professor, Department of Information Technology, Dr MGR Educational & Research Institute, Chennai",
      "Dr. S.Geetha, Professor, Department of Computer Science and Engineering, Dr MGR Educational & Research Institute, Chennai",
      "Dr.A.Menaka Pushpa, Associate Professor, School of Computer Science and Engineering, VIT, Chennai ",
      "Dr.L.Nalini Joseph, Professor, Dept of CSE, Bharath University, Chennai",
      "Dr.T.V.Gopal, Adjunct Professor, Mahindra University ,Hyderabad",
    ],
  },
];

const Committees = () => (
  <Layout>
    <PageHeader title="Organizing Committee & Advisory Board" subtitle="Meet the people behind ICICDT 2026" icon={Users} />
    <section className="section-padding bg-background pt-10">
      <div className="section-container">
        <div className="space-y-10">
          {committees.map((c, i) => (
            <div key={i}>
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <c.icon className="h-5 w-5" />
                </div>
                <h2 className="font-display text-xl font-bold text-foreground">{c.title}</h2>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {c.members.map((m, j) => {
                  const { name, designation } = splitMember(m);

                  return (
                    <div key={j} className="cyber-card px-5 py-4">
                      <p className="text-sm font-medium text-foreground">{name}</p>
                      {designation && <p className="mt-1 text-sm text-muted-foreground">{designation}</p>}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 cyber-card neon-border">
          <h3 className="mb-4 flex items-center gap-2 font-display text-xl font-bold text-foreground">
            <MapPin className="h-5 w-5 text-accent" /> Address for Correspondence
          </h3>
          <div className="space-y-2 text-sm text-muted-foreground">
            <p className="font-semibold text-foreground">PERI Institute of Technology</p>
            <p>PERI Knowledge Park, Mannivakkam, Chennai - 600048, Tamil Nadu, India</p>
            <p className="flex items-start gap-2"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> <span className="break-all sm:break-normal">pericseconference@gmail.com</span></p>
            <p className="flex items-start gap-2"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> <span>+91 44 3505 5400</span></p>
            <p className="flex items-start gap-2"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> <span>98845 33103 / 98401 29260</span></p>
          </div>
        </div>
      </div>
    </section>
  </Layout>
);

export default Committees;