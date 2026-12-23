import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Award, CircleCheck, Clock, Download, Star, Users } from "lucide-react";
import EnrollButtons from "@/app/components/EnrollButtons";
import LessonList from "@/app/components/LessonList";
import { courses, formatNumber, formatPrice, getCourse } from "@/app/data";

type Props = { params: Promise<{ id: string }> };

// Build one ready page for every course.
export function generateStaticParams() {
  return courses.map((course) => ({ id: String(course.id) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const course = getCourse(Number(id));
  return course ? { title: course.title, description: course.description } : {};
}

const included = [
  { icon: CircleCheck, text: "Lifetime access" },
  { icon: Award, text: "Certificate of completion" },
  { icon: Download, text: "Downloadable resources" },
  { icon: Users, text: "Community support" },
];

const box = "rounded-xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8";

export default async function CoursePage({ params }: Props) {
  const { id } = await params;
  const course = getCourse(Number(id));
  if (!course) notFound();

  const initials = course.instructor
    .replace("Dr. ", "")
    .split(" ")
    .map((word) => word[0])
    .join("");

  return (
    <>
      <section className="bg-linear-to-br from-gray-900 to-gray-800 text-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:pb-12">
          <Link href="/courses" className="inline-flex items-center gap-2 text-gray-300 hover:text-white">
            <ArrowLeft className="size-4" /> Back to Courses
          </Link>
          <div className="mt-6 grid items-start gap-8 lg:grid-cols-3 lg:gap-12">
            <div className="lg:col-span-2">
              <p className="flex flex-wrap gap-2 text-sm">
                <span className="rounded-full bg-blue-600 px-3 py-1">{course.category}</span>
                <span className="rounded-full border border-gray-600 px-3 py-1">{course.level}</span>
              </p>
              <h1 className="mt-4 text-3xl font-bold lg:text-4xl">{course.title}</h1>
              <p className="mt-4 max-w-3xl text-lg text-gray-300">{course.description}</p>
              <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
                <li className="flex items-center gap-2">
                  <Star aria-hidden className="size-5 fill-yellow-400 text-yellow-400" />
                  <b className="font-semibold">{course.rating}</b> <span className="text-gray-300">rating</span>
                </li>
                <li className="flex items-center gap-2">
                  <Users aria-hidden className="size-5" /> {formatNumber(course.students)} students
                </li>
                <li className="flex items-center gap-2">
                  <Clock aria-hidden className="size-5" /> {course.hours} hours
                </li>
              </ul>
              <div className="mt-6 flex items-center gap-3">
                <span
                  aria-hidden
                  className="flex size-12 items-center justify-center rounded-full bg-blue-600 font-semibold"
                >
                  {initials}
                </span>
                <p>
                  <span className="block text-sm text-gray-300">Instructor</span>
                  <span className="font-semibold">{course.instructor}</span>
                </p>
              </div>
            </div>

            <div className="overflow-hidden rounded-xl bg-white text-gray-950 shadow-xl">
              <div className="relative h-48">
                <Image
                  src={course.img}
                  alt=""
                  fill
                  priority
                  sizes="(min-width: 1024px) 400px, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <p className="text-3xl font-bold">{formatPrice(course.price)}</p>
                <EnrollButtons courseId={course.id} />
                <ul className="mt-6 space-y-3 border-t border-gray-200 pt-6 text-sm">
                  {included.map(({ icon: Icon, text }) => (
                    <li key={text} className="flex items-center gap-3">
                      <Icon aria-hidden className="size-5 text-green-600" /> {text}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="space-y-8 lg:w-2/3 lg:pr-4">
          <section className={box}>
            <h2 className="text-2xl font-bold">What you&apos;ll learn</h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {course.learn.map((item) => (
                <li key={item} className="flex gap-3">
                  <CircleCheck aria-hidden className="mt-0.5 size-5 shrink-0 text-green-600" /> {item}
                </li>
              ))}
            </ul>
          </section>

          <section id="lessons" className={`${box} scroll-mt-24`}>
            <h2 className="text-2xl font-bold">Course Content</h2>
            <LessonList courseId={course.id} lessons={course.lessons} />
          </section>

          <section className={box}>
            <h2 className="text-2xl font-bold">Requirements</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-gray-700">
              {course.requirements.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </>
  );
}
