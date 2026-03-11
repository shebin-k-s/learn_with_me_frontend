interface LicenseRadioProps {
  value: string;
  onChange: (val: string) => void;
}

const LicenseRadio = ({ value, onChange }: LicenseRadioProps) => (
  <div className="flex gap-4 mt-2">
    {["yes", "no"].map((val) => (
      <label key={val} className="flex items-center gap-2 cursor-pointer">
        <input
          type="radio"
          name="license"
          value={val}
          checked={value === val}
          onChange={() => onChange(val)}
          className="w-4 h-4 accent-emerald"
        />
        <span className="font-semibold text-card-foreground capitalize">{val}</span>
      </label>
    ))}
  </div>
);

export default LicenseRadio;
