export type ToggleProperties = ToggleEventProperties & {
  checked?: boolean;
  text: string;
  hideLabel?: boolean;
  testId?: string;
  classes?: string;
};

export type ToggleEventProperties = {
  onclick?: (checked: boolean) => void;
};
