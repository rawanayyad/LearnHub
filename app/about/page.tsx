import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, Target, Users } from "lucide-react";
import PageHeader from "../components/PageHeader";
import { courses } from "../data";

export const metadata: Metadata = { title: "About" };

const values = [
  { icon: Target, title: "Clear goals", text: "Every course says what you will be able to do at the end." },
  { icon: BookOpen, title: "Small steps", text: "Lessons are short and ordered, so you always know what comes next." },
  { icon: Users, title: "Open to everyone", text: "Many courses start from zero. You only need time and curiosity." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader title="About LearnHub" text="A place to learn practical skills, one lesson at a time." />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-4 text-lg text-gray-700">
          <h2 className="text-3xl font-bold text-gray-950">Why we started</h2>
          <p>
            It is easy to find information online and hard to know where to begin. LearnHub puts the lessons in
            order, so you can spend your time learning and not searching.
          </p>
          <p>Choose a course, go through its lessons, and see how far you have come.</p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {values.map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <span className="flex size-12 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                <Icon className="size-6" />
              </span>
              <h3 className="mt-4 text-xl font-semibold">{title}</h3>
              <p className="mt-2 text-gray-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-gray-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold">Our instructors</h2>
          <ul className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {courses.map((course) => (
              <li key={course.id} className="flex items-center gap-4">
                <span
                  aria-hidden
                  className="flex size-14 shrink-0 items-center justify-center rounded-full bg-blue-600 text-lg font-semibold text-white"
                >
                  {course.instructor.replace("Dr. ", "").split(" ").map((word) => word[0]).join("")}
                </span>
                <div>
                  <p className="font-semibold">{course.instructor}</p>
                  <Link href={`/courses/${course.id}`} className="text-sm text-blue-600 hover:underline">
                    {course.title}
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
