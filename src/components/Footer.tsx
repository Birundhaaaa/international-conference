import { GraduationCap, Mail, Phone, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="bg-primary text-primary-foreground">
    <div className="section-container py-10 sm:py-12">
      <div className="grid gap-6 sm:gap-8 md:grid-cols-3">
        <div>
          <div className="mb-4 flex items-center gap-2">
            <GraduationCap className="h-6 w-6 text-primary-foreground" />
            <span className="font-display text-lg font-bold text-primary-foreground">ICICDT 2026</span>
          </div>
          <p className="text-sm leading-6 text-primary-foreground/70">
            International Conference on Intelligent Cyber and Data Technologies
          </p>
          <p className="mt-2 text-sm text-primary-foreground/70">
            PERI Institute of Technology, Chennai, India
          </p>
        </div>
        <div>
          <h4 className="mb-4 font-display font-semibold text-primary-foreground">Quick Links</h4>
          <div className="flex flex-col gap-2 text-sm">
            <Link to="/call-for-papers" className="text-primary-foreground/70 transition-colors hover:text-primary-foreground">Call for Papers</Link>
            <Link to="/submission" className="text-primary-foreground/70 transition-colors hover:text-primary-foreground">Submission</Link>
            <Link to="/important-dates" className="text-primary-foreground/70 transition-colors hover:text-primary-foreground">Important Dates</Link>
            <Link to="/committees" className="text-primary-foreground/70 transition-colors hover:text-primary-foreground">Committees</Link>
          </div>
        </div>
        <div>
          <h4 className="mb-4 font-display font-semibold text-primary-foreground">Contact</h4>
          <div className="flex flex-col gap-3 text-sm">
            <div className="flex items-start gap-2 text-primary-foreground/70">
              <Mail className="mt-0.5 h-4 w-4 shrink-0" />
              <span className="break-all sm:break-normal">pericseconference@gmail.com</span>
            </div>
            <div className="flex items-start gap-2 text-primary-foreground/70">
              <Phone className="mt-0.5 h-4 w-4 shrink-0" />
              <span>+91 44 3505 5400</span>
            </div>
            <div className="flex items-start gap-2 text-primary-foreground/70">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
              <span>Mannivakkam, Chennai - 600048, Tamil Nadu, India</span>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-6 border-t border-primary-foreground/20 pt-5 text-center text-xs text-primary-foreground/50 sm:mt-8 sm:pt-6 sm:text-sm">
        © 2026 ICICDT - International Conference on Intelligent Cyber and Data Technologies. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;