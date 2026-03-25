import { Cpu, Mail, Phone, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="bg-foreground text-background/80">
    <div className="section-container py-12">
      <div className="grid md:grid-cols-3 gap-8">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Cpu className="w-6 h-6 text-accent" />
            <span className="font-display font-bold text-lg text-background">ICICDT 2026</span>
          </div>
          <p className="text-sm text-background/60 leading-relaxed">
            International Conference on Intelligent Cyber and Data Technologies
          </p>
          <p className="text-sm text-background/60 mt-2">
            PERI Institute of Technology, Chennai, India
          </p>
        </div>
        <div>
          <h4 className="font-display font-semibold text-background mb-4">Quick Links</h4>
          <div className="flex flex-col gap-2 text-sm">
            <Link to="/call-for-papers" className="text-background/60 hover:text-accent transition-colors">Call for Papers</Link>
            <Link to="/submission" className="text-background/60 hover:text-accent transition-colors">Submission</Link>
            <Link to="/important-dates" className="text-background/60 hover:text-accent transition-colors">Important Dates</Link>
            <Link to="/committees" className="text-background/60 hover:text-accent transition-colors">Committees</Link>
          </div>
        </div>
        <div>
          <h4 className="font-display font-semibold text-background mb-4">Contact</h4>
          <div className="flex flex-col gap-3 text-sm">
            <div className="flex items-center gap-2 text-background/60">
              <Mail className="w-4 h-4 text-accent" />
              perisconference@gmail.com
            </div>
            <div className="flex items-center gap-2 text-background/60">
              <Phone className="w-4 h-4 text-accent" />
              +91 44 3505 5400
            </div>
            <div className="flex items-start gap-2 text-background/60">
              <MapPin className="w-4 h-4 text-accent mt-0.5" />
              Mannivakkam, Chennai – 600048, Tamil Nadu, India
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-background/10 mt-8 pt-6 text-center text-sm text-background/40">
        © 2026 ICICDT – International Conference on Intelligent Cyber and Data Technologies. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
