import { BookOpen, IndianRupee, Users } from "lucide-react";
import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";

const journals = [
  "International Journal of Recent Development in Engineering and Technology",
  "International Journal of Advanced Research in Science, Engineering & Technology",
  "International Journal of Innovative Research in Computer and Communication Engineering",
  "Journal of Information Security and Cybercrimes Research (JISCR)",
];

const Publications = () => (
  <Layout>
    <PageHeader title="Research Publications" subtitle="Publication opportunities for accepted papers" icon={BookOpen} />
    <section className="section-padding bg-background pt-10">
      <div className="section-container">
        <div className="mx-auto mb-12 grid max-w-2xl gap-6 md:grid-cols-2">
          <div className="cyber-card text-center">
            <IndianRupee className="mx-auto mb-3 h-8 w-8 text-primary" />
            <p className="text-sm text-muted-foreground">Registration Fee</p>
            <p className="font-display text-2xl font-bold text-foreground">Rs. 1,000</p>
            <p className="mt-1 text-sm text-muted-foreground">per paper</p>
          </div>
          <div className="cyber-card text-center">
            <Users className="mx-auto mb-3 h-8 w-8 text-primary" />
            <p className="text-sm text-muted-foreground">Open To</p>
            <p className="font-display text-base font-bold text-foreground sm:text-lg">Students, Researchers, Faculty & Industry</p>
          </div>
        </div>

        <h3 className="mb-6 font-display text-2xl font-bold text-foreground">Selected Papers Published In</h3>
        <div className="space-y-4">
          {journals.map((j, i) => (
            <div key={i} className="cyber-card flex items-start gap-4 p-5 sm:items-center sm:p-6">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <BookOpen className="h-5 w-5" />
              </div>
              <p className="text-base font-medium text-foreground sm:text-lg">{j}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default Publications;