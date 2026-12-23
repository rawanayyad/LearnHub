import type { Metadata } from "next";
import Link from "next/link";
import { CircleQuestionMark, Mail } from "lucide-react";
import MessageForm from "../components/MessageForm";
import PageHeader from "../components/PageHeader";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <>
      <PageHeader title="Contact Us" text="Have a question about a course? Write to us." />
      <div className="mx-auto grid max-w-7xl items-start gap-8 px-4 py-12 sm:px-6 lg:grid-cols-3 lg:px-8">
        <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-2">
          <h2 className="mb-6 text-2xl font-bold">Send a message</h2>
          <MessageForm button="Send Message" messageLabel="Your message" />
        </section>
        <div className="space-y-6">
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <Mail aria-hidden className="size-6 text-blue-600" />
            <h2 className="mt-3 text-lg font-semibold">Email</h2>
            <p className="mt-1 text-gray-600">hello@learnhub.example</p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <CircleQuestionMark aria-hidden className="size-6 text-blue-600" />
            <h2 className="mt-3 text-lg font-semibold">Quick answers</h2>
            <p className="mt-1 text-gray-600">
              Most questions are answered in the{" "}
              <Link href="/help" className="font-medium text-blue-600 hover:underline">
                Help Center
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
