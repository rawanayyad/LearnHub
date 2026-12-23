"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";
import EmptyState from "../components/EmptyState";
import PageHeader from "../components/PageHeader";
import { useStore } from "../components/StoreContext";
import { formatPrice } from "../data";

export default function CartPage() {
  const router = useRouter();
  const { cartCourses, total, loaded, user, removeFromCart, checkout } = useStore();

  return (
    <>
      <PageHeader title="Your Cart" />
      <div className="mx-auto min-h-96 max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {!loaded ? null : cartCourses.length === 0 ? (
          <EmptyState title="Your cart is empty" text="Find a course you like and add it here." />
        ) : (
          <div className="grid items-start gap-8 lg:grid-cols-3">
            <ul className="space-y-4 lg:col-span-2">
              {cartCourses.map((course) => (
                <li
                  key={course.id}
                  className="flex items-center gap-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm"
                >
                  <Image
                    src={course.img}
                    alt=""
                    width={160}
                    height={100}
                    className="hidden h-24 w-36 rounded-lg object-cover sm:block"
                  />
                  <div className="min-w-0 flex-1">
                    <Link href={`/courses/${course.id}`} className="font-semibold hover:text-blue-600">
                      {course.title}
                    </Link>
                    <p className="mt-1 text-sm text-gray-600">{course.instructor}</p>
                    <p className="mt-2 font-bold">{formatPrice(course.price)}</p>
                  </div>
                  <button
                    onClick={() => removeFromCart(course.id)}
                    aria-label={`Remove ${course.title}`}
                    className="cursor-pointer rounded-lg p-3 text-gray-600 hover:bg-red-50 hover:text-red-700"
                  >
                    <Trash2 className="size-5" />
                  </button>
                </li>
              ))}
            </ul>

            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-semibold">Summary</h2>
              <p className="mt-4 flex justify-between text-xl font-bold">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </p>
              {user ? (
                <button
                  onClick={() => {
                    checkout();
                    router.push("/my-courses");
                  }}
                  className="mt-6 w-full cursor-pointer rounded-lg bg-blue-600 py-3 font-medium text-white hover:bg-blue-700"
                >
                  Complete Enrollment
                </button>
              ) : (
                <Link
                  href="/login?next=cart"
                  className="mt-6 block rounded-lg bg-blue-600 py-3 text-center font-medium text-white hover:bg-blue-700"
                >
                  Sign In to Enroll
                </Link>
              )}
              <p className="mt-4 text-sm text-gray-600">This is a demo project. No payment is taken.</p>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
