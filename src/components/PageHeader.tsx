import { LucideIcon } from "lucide-react";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  icon?: LucideIcon;
}

const PageHeader = ({ title, subtitle, icon: Icon }: PageHeaderProps) => (
  <div className="bg-primary text-primary-foreground">
    <div className="section-container py-10 md:py-12">
      <div className="animate-fade-up">
        {Icon && <Icon className="mb-4 h-10 w-10 text-primary-foreground/80" />}
        <h1 className="mb-3 font-display text-2xl font-bold sm:text-3xl md:text-4xl">{title}</h1>
        {subtitle && <p className="max-w-2xl text-sm leading-6 text-primary-foreground/70 sm:text-lg">{subtitle}</p>}
      </div>
    </div>
  </div>
);

export default PageHeader;