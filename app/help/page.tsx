import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "../components/PageHeader";

export const metadata: Metadata = { title: "Help Center" };

const questions = [
  {
    q: "How do I enroll in a course?",
    a: "Open the course and press Enroll Now. Sign in, then press Complete Enrollment in the cart. The course moves to My Courses.",
  },
  {
    q: "Do I pay anything?",
    a: "No. LearnHub is a demo project, so the prices are examples and no payment is taken.",
  },
  {
    q: "How does my progress work?",
    a: "Open a course you joined and press each lesson when you finish it. The bar shows how much is done.",
  },
  {
    q: "Why did my courses disappear?",
    a: "Your courses are saved in this browser. They will not appear on another device, or after you clear the browser data.",
  },
  {
    q: "Can I remove a course from the cart?",
    a: "Yes. Open the cart and press the bin next to the course.",
  },
];

export default function HelpPage() {
  return (
    <>
      <PageHeader title="Help Center" text="Answers to the questions we get most." />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-4">
          {questions.map((item) => (
            <details key={item.q} className="rounded-xl border border-gray-200 bg-white shadow-sm">
              <summary className="cursor-pointer p-5 font-semibold">{item.q}</summary>
              <p className="px-5 pb-5 text-gray-700">{item.a}</p>
            </details>
          ))}
          <p className="pt-4 text-gray-600">
            Still need help?{" "}
            <Link href="/contact" className="font-medium text-blue-600 hover:underline">
              Contact us
            </Link>
          </p>
        </div>
      </div>
    </>
  );
}
