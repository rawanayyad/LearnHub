import Link from "next/link";
import { ArrowRight, Award, BookOpen, Star, TrendingUp, Users } from "lucide-react";
import CourseCard from "./components/CourseCard";
import { courses, formatNumber, stats } from "./data";

const numbers = [
  { icon: Users, value: formatNumber(stats.students), label: "Active Students" },
  { icon: Award, value: stats.instructors, label: "Expert Instructors" },
  { icon: BookOpen, value: stats.courses, label: "Online Courses" },
  { icon: Star, value: stats.rating.toFixed(1), label: "Average Rating" },
];

const reasons = [
  {
    icon: Award,
    title: "Expert Instructors",
    text: "Learn from industry professionals with years of real-world experience",
  },
  {
    icon: TrendingUp,
    title: "Lifetime Access",
    text: "Learn at your own pace with unlimited access to all course materials",
  },
  {
    icon: Users,
    title: "Community Support",
    text: "Join a community of learners and get help when you need it",
  },
];

export default function Home() {
  const featured = [...courses].sort((a, b) => b.students - a.students).slice(0, 3);

  return (
    <>
      <section className="bg-linear-to-br from-blue-600 via-blue-700 to-indigo-800 text-white">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-32">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold sm:text-5xl lg:text-6xl">Learn Without Limits</h1>
            <p className="mt-6 text-xl text-blue-100 lg:text-2xl">
              Discover courses from expert instructors. Build skills that matter for your career and life.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/courses"
                className="flex items-center gap-2 rounded-lg bg-white px-8 py-4 font-medium text-blue-600 hover:bg-gray-100"
              >
                Explore Courses <ArrowRight className="size-5" />
              </Link>
              <Link
                href="/register"
                className="rounded-lg border border-blue-400 bg-blue-500 px-8 py-4 font-medium hover:bg-blue-600"
              >
                Create an Account
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="LearnHub in numbers" className="border-b border-gray-200 bg-white">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 py-12 text-center sm:px-6 lg:grid-cols-4 lg:px-8">
          {numbers.map(({ icon: Icon, value, label }) => (
            <div key={label} className="flex flex-col-reverse">
              <dt className="mt-1 text-sm text-gray-600">{label}</dt>
              <dd className="text-3xl font-bold">
                <Icon aria-hidden className="mx-auto mb-2 size-8 text-blue-600" />
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold lg:text-4xl">Featured Courses</h2>
            <p className="mt-2 text-gray-600">Start learning with our most popular courses</p>
          </div>
          <Link href="/courses" className="flex items-center gap-2 font-medium text-blue-600 hover:text-blue-700">
            View All <ArrowRight className="size-5" />
          </Link>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-bold lg:text-4xl">Why Choose LearnHub?</h2>
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {reasons.map(({ icon: Icon, title, text }) => (
              <div key={title} className="text-center">
                <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                  <Icon className="size-8" />
                </span>
                <h3 className="mt-5 text-xl font-semibold">{title}</h3>
                <p className="mx-auto mt-2 max-w-sm text-gray-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-linear-to-r from-blue-600 to-indigo-700 text-white">
        <div className="mx-auto max-w-3xl px-4 py-16 text-center">
          <h2 className="text-3xl font-bold lg:text-4xl">Ready to Start Learning?</h2>
          <p className="mt-4 text-xl text-blue-100">
            Pick a course, follow the lessons and watch your progress grow. Start your journey today.
          </p>
          <Link
            href="/register"
            className="mt-8 inline-block rounded-lg bg-white px-8 py-4 text-lg font-medium text-blue-600 hover:bg-gray-100"
          >
            Get Started Now
          </Link>
        </div>
      </section>
    </>
  );
}
