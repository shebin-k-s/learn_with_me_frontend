interface FooterColumnProps {
  title: string;
  links: { label: string; href: string }[];
}

const FooterColumn = ({ title, links }: FooterColumnProps) => (
  <div>
    <h4 className="font-bold text-lg mb-4">{title}</h4>
    <ul className="space-y-2">
      {links.map((link) => (
        <li key={link.label}>
          <a
            href={link.href}
            className="text-primary-foreground/60 hover:text-accent transition-colors text-sm"
          >
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  </div>
);

export default FooterColumn;
