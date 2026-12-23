"use client";

import { useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { categories, courses } from "@/app/data";
import CourseCard from "./CourseCard";

export default function CourseBrowser() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("popular");

  // Step 1: keep the courses that match the search and the category.
  const word = search.trim().toLowerCase();
  const found = courses.filter((course) => {
    const text = `${course.title} ${course.description} ${course.instructor} ${course.category}`.toLowerCase();
    return text.includes(word) && (category === "All" || course.category === category);
  });

  // Step 2: put them in the chosen order.
  found.sort((a, b) => {
    if (sort === "rating") return b.rating - a.rating;
    if (sort === "low") return a.price - b.price;
    if (sort === "high") return b.price - a.price;
    return b.students - a.students;
  });

  const reset = () => {
    setSearch("");
    setCategory("All");
  };

  return (
    <div className="mx-auto grid max-w-7xl items-start gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[16rem_1fr] lg:px-8">
      <aside className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm lg:sticky lg:top-24">
        <h2 className="flex items-center gap-2 text-lg font-semibold">
          <SlidersHorizontal aria-hidden className="size-5" /> Filters
        </h2>
        <label htmlFor="search" className="mt-4 block text-sm font-medium">
          Search
        </label>
        <div className="relative mt-2">
          <Search aria-hidden className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-gray-400" />
          <input
            id="search"
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search courses..."
            className="w-full scroll-mt-40 rounded-lg border border-gray-300 py-2.5 pl-10 pr-3 placeholder:text-gray-500"
          />
        </div>
        <h3 className="mt-6 text-sm font-medium">Categories</h3>
        <div className="mt-2 flex flex-wrap gap-2 lg:flex-col lg:gap-1">
          {categories.map((name) => (
            <button
              key={name}
              onClick={() => setCategory(name)}
              aria-pressed={category === name}
              className={`cursor-pointer rounded-lg border px-3 py-2 text-left text-sm font-medium lg:border-transparent lg:px-4 lg:text-base ${
                category === name
                  ? "border-blue-200 bg-blue-50 text-blue-600"
                  : "border-gray-200 hover:bg-gray-100"
              }`}
            >
              {name}
            </button>
          ))}
        </div>
      </aside>

      <div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p aria-live="polite" className="text-gray-600">
            {found.length} {found.length === 1 ? "course" : "courses"} found
          </p>
          <select
            aria-label="Sort courses"
            value={sort}
            onChange={(event) => setSort(event.target.value)}
            className="cursor-pointer rounded-lg border border-gray-300 bg-white px-4 py-2"
          >
            <option value="popular">Most Popular</option>
            <option value="rating">Highest Rated</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
          </select>
        </div>

        {found.length > 0 ? (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {found.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        ) : (
          <div className="mt-6 rounded-xl border border-gray-200 bg-white px-6 py-16 text-center">
            <p className="text-lg font-semibold">No courses match your search</p>
            <p className="mt-2 text-gray-600">Try another word, or look in all the categories.</p>
            <button
              onClick={reset}
              className="mt-6 cursor-pointer rounded-lg bg-blue-600 px-6 py-3 font-medium text-white hover:bg-blue-700"
            >
              Show all courses
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
