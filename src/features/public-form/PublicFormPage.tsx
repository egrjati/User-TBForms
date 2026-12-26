import { useParams } from "react-router";

export default function PublicFormPage() {
  const { slug } = useParams();

  return <h1 className="p-8 text-2xl font-bold">Form: {slug}</h1>;
}
