import Link from "next/link";

export default function EmptyState({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white px-6 py-16 text-center shadow-sm">
      <p className="text-xl font-semibold">{title}</p>
      <p className="mt-2 text-gray-600">{text}</p>
      <Link
        href="/courses"
        className="mt-6 inline-block rounded-lg bg-blue-600 px-6 py-3 font-medium text-white hover:bg-blue-700"
      >
        Explore Courses
      </Link>
    </div>
  );
}
