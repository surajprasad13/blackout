export interface FormState {
  status: "idle" | "success" | "error";
  message: string;
  fieldErrors: Record<string, string>;
  values: Record<string, string>;
  /** Changes on every submission; forms use it as a key to re-mount with the returned values. */
  submittedAt: number;
}

export const initialFormState: FormState = { status: "idle", message: "", fieldErrors: {}, values: {}, submittedAt: 0 };

export const CONTACT_SUBJECTS = ["General", "Reservations", "Events & Press", "Lost & Found", "Careers"] as const;

export const BUDGET_RANGES = [
  "Under $650",
  "$650 – $1,500",
  "$1,500 – $3,000",
  "$3,000 – $7,500",
  "$7,500 – $15,000",
  "$15,000+",
] as const;
