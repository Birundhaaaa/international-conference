import { LucideIcon } from "lucide-react";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  icon?: LucideIcon;
}

const PageHeader = ({ title, subtitle, icon: Icon }: PageHeaderProps) => (
  <div className="bg-gradient-to-br from-foreground via-foreground/95 to-primary/20 text-primary-foreground">
    <div className="section-container py-16 md:py-20">
      <div className="animate-fade-up">
        {Icon && <Icon className="w-10 h-10 text-accent mb-4" />}
        <h1 className="font-display text-3xl md:text-4xl font-bold mb-3">{title}</h1>
        {subtitle && <p className="text-primary-foreground/70 text-lg max-w-2xl">{subtitle}</p>}
      </div>
    </div>
  </div>
);

export default PageHeader;
