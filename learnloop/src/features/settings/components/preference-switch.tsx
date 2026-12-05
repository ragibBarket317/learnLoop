import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

type PreferenceSwitchProps = {
  id: string;
  label: string;
  description: string;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
};

export function PreferenceSwitch({ id, label, description, checked, onCheckedChange }: PreferenceSwitchProps) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-lg py-3">
      <div className="flex flex-col gap-1">
        <Label htmlFor={id}>{label}</Label>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
      <Switch id={id} checked={checked} onCheckedChange={onCheckedChange} />
    </div>
  );
}
