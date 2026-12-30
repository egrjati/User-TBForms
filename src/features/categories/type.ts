export type Category = {
  id: string;
  name: string;
  weightMode: "EVEN" | "CUSTOM";
  questions: {
    id: string;
    label: string;
    required: boolean;
    weight: number;
  }[];
};
