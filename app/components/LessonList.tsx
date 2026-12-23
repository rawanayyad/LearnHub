"use client";

import { Check } from "lucide-react";
import { formatMinutes, type Lesson } from "@/app/data";
import Progress from "./Progress";
import { useStore } from "./StoreContext";

export default function LessonList({ courseId, lessons }: { courseId: number; lessons: Lesson[] }) {
  const { enrolled, done, toggleLesson } = useStore();
  const isEnrolled = enrolled.includes(courseId);
  const finished = done[courseId] ?? [];

  return (
    <>
      {isEnrolled ? (
        <div className="mt-4">
          <Progress done={finished.length} all={lessons.length} />
          <p className="mt-3 text-sm text-gray-600">Press a lesson when you finish it.</p>
        </div>
      ) : (
        <p className="mt-2 text-gray-600">{lessons.length} lessons. Enroll to track your progress.</p>
      )}

      <ol className="mt-6 space-y-3">
        {lessons.map((lesson, index) => {
          const isDone = isEnrolled && finished.includes(index);
          const row = (
            <>
              <span
                className={`flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-medium ${
                  isDone ? "bg-green-600 text-white" : "bg-gray-100"
                }`}
              >
                {isDone ? <Check className="size-4" /> : index + 1}
              </span>
              <span className="flex-1 font-medium">{lesson.title}</span>
              <span className="shrink-0 text-sm text-gray-600">{formatMinutes(lesson.minutes)}</span>
            </>
          );
          const style = "flex w-full items-center gap-4 rounded-lg border border-gray-200 p-4 text-left";

          return (
            <li key={lesson.title}>
              {isEnrolled ? (
                <button
                  onClick={() => toggleLesson(courseId, index)}
                  aria-pressed={isDone}
                  className={`${style} cursor-pointer hover:border-blue-400 hover:bg-blue-50`}
                >
                  {row}
                </button>
              ) : (
                <div className={style}>{row}</div>
              )}
            </li>
          );
        })}
      </ol>
    </>
  );
}
