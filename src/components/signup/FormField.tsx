import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface FormFieldProps {
  label: string;
  bgClass: string;
  children: React.ReactNode;
}

const FormField = ({ label, bgClass, children }: FormFieldProps) => (
  <div className={`${bgClass} rounded-xl p-4`}>
    <Label className="text-sm font-bold text-card-foreground">{label}</Label>
    <div className="mt-1">{children}</div>
  </div>
);

export default FormField;
