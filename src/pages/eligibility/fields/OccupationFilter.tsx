import { OptionPills } from "../fieldControls";

interface Props {
  value: string;
  options: readonly string[];
  onChange: (value: string) => void;
  label?: string;
}

/** Pill-style occupation selector shared by every eligibility product and the co-applicant block. */
const OccupationFilter = ({ value, options, onChange, label = "Occupation" }: Props) => {
  if (options.length === 0) return null;
  return (
    <OptionPills
      label={label}
      value={value}
      options={options.map((option) => ({ value: option, label: option }))}
      onChange={onChange}
    />
  );
};

export default OccupationFilter;
