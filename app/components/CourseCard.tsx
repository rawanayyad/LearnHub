import Image from "next/image";
import Link from "next/link";
import { Clock, Star, Users } from "lucide-react";
import { formatNumber, formatPrice, type Course } from "@/app/data";

export default function CourseCard({ course }: { course: Course }) {
  return (
    <Link
      href={`/courses/${course.id}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-lg"
    >
      <div className="relative h-48 overflow-hidden">
        <Image
          src={course.img}
          alt=""
          fill
          sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <span className="absolute right-3 top-3 rounded-full bg-white px-3 py-1 text-xs font-medium">
          {course.level}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-medium text-blue-600">{course.category}</p>
        <h3 className="mt-2 text-lg font-semibold leading-snug group-hover:text-blue-600">{course.title}</h3>
        <p className="mt-2 line-clamp-2 text-sm text-gray-600">{course.description}</p>
        <p className="mt-3 text-sm text-gray-700">{course.instructor}</p>
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-gray-600">
          <span className="flex items-center gap-1">
            <Star aria-hidden className="size-4 fill-yellow-400 text-yellow-400" />
            <b className="font-semibold text-gray-900">{course.rating}</b>
            <span className="sr-only">rating</span>
          </span>
          <span className="flex items-center gap-1">
            <Users aria-hidden className="size-4" /> {formatNumber(course.students)}
            <span className="sr-only">students</span>
          </span>
          <span className="flex items-center gap-1">
            <Clock aria-hidden className="size-4" /> {course.hours} hours
          </span>
        </div>
        {/* mt-auto keeps the price on the same line in all the cards */}
        <div className="mt-auto pt-4">
          <div className="flex items-center justify-between border-t border-gray-200 pt-4">
            <span className="text-2xl font-bold">{formatPrice(course.price)}</span>
            <span className="text-sm text-gray-600">{course.lessons.length} lessons</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
