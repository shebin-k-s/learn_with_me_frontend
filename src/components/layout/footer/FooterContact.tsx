import { Phone, Mail, MapPin } from "lucide-react";

const contactItems = [
  { icon: Phone, text: "+91 73380 98798" },
  { icon: Mail, text: "team@inlane.in" },
  { icon: MapPin, text: "3rd floor, Akruti Chambers, Indiranagar, Bengaluru" },
];

const FooterContact = () => (
  <div>
    <h4 className="font-bold text-lg mb-4">Contact Us</h4>
    <ul className="space-y-3">
      {contactItems.map((item) => (
        <li key={item.text} className="flex items-start gap-2 text-primary-foreground/60 text-sm">
          <item.icon className="w-4 h-4 text-accent mt-0.5 shrink-0" />
          {item.text}
        </li>
      ))}
    </ul>
  </div>
);

export default FooterContact;
