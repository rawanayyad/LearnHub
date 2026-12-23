import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="text-3xl font-bold">This page does not exist</h1>
      <p className="mt-3 text-gray-600">The link may be old, or the address has a mistake in it.</p>
      <Link
        href="/courses"
        className="mt-8 inline-block rounded-lg bg-blue-600 px-6 py-3 font-medium text-white hover:bg-blue-700"
      >
        Explore Courses
      </Link>
    </div>
  );
}
