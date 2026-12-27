import type { Question } from "./type";

export default function QuestionItem({ question }: { question: Question }) {
  return (
    <div className="rounded-lg border p-4">
      <p className="font-medium">
        {question.label}
        {question.required && <span className="text-red-500"> *</span>}
      </p>
      <p className="text-sm text-gray-500">{question.type}</p>

      {question.options && (
        <ul className="mt-2 list-disc pl-5">
          {question.options.map((option) => (
            <li key={option}>{option}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
