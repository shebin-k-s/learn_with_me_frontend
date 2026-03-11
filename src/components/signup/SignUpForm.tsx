import { useState } from "react";
import { Input } from "@/components/ui/input";
import FormField from "./FormField";
import LicenseRadio from "./LicenseRadio";

const SignUpForm = () => {
  const [hasLicense, setHasLicense] = useState("no");

  return (
    <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
      <FormField label="Your Email ID" bgClass="bg-primary/10">
        <Input type="email" placeholder="Enter your email" className="border-0 bg-card" />
      </FormField>

      <FormField label="Your Name" bgClass="bg-lavender/30">
        <Input type="text" placeholder="Enter your name" className="border-0 bg-card" />
      </FormField>

      <FormField label="Your Phone Number" bgClass="bg-primary/10">
        <div className="flex gap-2">
          <div className="bg-accent text-accent-foreground font-bold px-3 py-2 rounded-lg text-sm flex items-center">
            +91
          </div>
          <Input type="tel" placeholder="Enter phone number" className="border-0 bg-card" />
        </div>
      </FormField>

      <FormField label="Do You Have A 4W Driver's License?" bgClass="bg-lavender/30">
        <LicenseRadio value={hasLicense} onChange={setHasLicense} />
      </FormField>

      <FormField label="Which Locality Are You Based Out Of?" bgClass="bg-accent/30">
        <Input type="text" placeholder="Search for your location" className="border-0 bg-card" />
        <div className="flex gap-2 mt-2">
          <Input placeholder="City" className="border-0 bg-card" />
          <Input placeholder="Area" className="border-0 bg-card" />
        </div>
      </FormField>

      <p className="text-xs text-muted-foreground text-center">
        By continuing, you agree to our{" "}
        <a href="#" className="text-primary font-semibold underline">Terms of Service</a>
        {" & "}
        <a href="#" className="text-primary font-semibold underline">Privacy Policy</a>
      </p>

      <button
        type="submit"
        className="w-full bg-primary text-primary-foreground font-bold py-4 rounded-xl text-lg hover:scale-[1.02] transition-transform"
      >
        Sign Up 🚀
      </button>
    </form>
  );
};

export default SignUpForm;
