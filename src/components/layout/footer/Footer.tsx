import logo from "@/assets/inlane-logo.svg";
import FooterColumn from "./FooterColumn";
import FooterContact from "./FooterContact";
import { companyLinks, locations } from "./FooterData";

const Footer = () => (
  <footer className="bg-road text-primary-foreground py-16 px-6">
    <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
      <div>
        <img src={logo} alt="InLane Logo" className="h-10 mb-4 brightness-200" />
        <p className="text-primary-foreground/60 text-sm">
          We do cool things here! Learn to drive confidently with InLane.
        </p>
      </div>

      <FooterColumn title="Company" links={companyLinks} />
      <FooterColumn
        title="Driving School In"
        links={locations.map((loc) => ({ label: loc, href: "#" }))}
      />
      <FooterContact />
    </div>

    <div className="max-w-6xl mx-auto mt-12 pt-8 border-t border-primary-foreground/10 text-center">
      <p className="text-primary-foreground/40 text-sm">
        Inlane Technologies Private Limited © {new Date().getFullYear()}
      </p>
    </div>
  </footer>
);

export default Footer;
