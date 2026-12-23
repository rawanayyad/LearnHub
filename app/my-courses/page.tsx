"use client";

import Image from "next/image";
import Link from "next/link";
import EmptyState from "../components/EmptyState";
import PageHeader from "../components/PageHeader";
import Progress from "../components/Progress";
import { useStore } from "../components/StoreContext";
import { courses } from "../data";

export default function MyCoursesPage() {
  const { enrolled, done, user, loaded } = useStore();
  const mine = courses.filter((course) => enrolled.includes(course.id));

  return (
    <>
      <PageHeader title="My Courses" text={user ? `Welcome, ${user.name}` : undefined} />
      <div className="mx-auto min-h-96 max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {!loaded ? null : mine.length === 0 ? (
          <EmptyState title="No courses yet" text="The courses you enroll in will appear here with your progress." />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {mine.map((course) => {
              const finished = done[course.id]?.length ?? 0;
              return (
                <div
                  key={course.id}
                  className="flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm"
                >
                  <div className="relative h-40">
                    <Image src={course.img} alt="" fill sizes="(min-width: 640px) 400px, 100vw" className="object-cover" />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h2 className="text-lg font-semibold leading-snug">{course.title}</h2>
                    <p className="mb-4 mt-1 text-sm text-gray-600">{course.instructor}</p>
                    <div className="mt-auto">
                      <Progress done={finished} all={course.lessons.length} />
                      <Link
                        href={`/courses/${course.id}#lessons`}
                        className="mt-5 block rounded-lg bg-blue-600 py-2.5 text-center font-medium text-white hover:bg-blue-700"
                      >
                        {finished === 0
                          ? "Start Learning"
                          : finished === course.lessons.length
                            ? "Review Course"
                            : "Continue Learning"}
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}
