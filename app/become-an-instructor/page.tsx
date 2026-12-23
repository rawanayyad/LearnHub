import type { Metadata } from "next";
import MessageForm from "../components/MessageForm";
import PageHeader from "../components/PageHeader";

export const metadata: Metadata = { title: "Become an Instructor" };

const steps = [
  { title: "Tell us your idea", text: "Send the form with the subject you want to teach." },
  { title: "Plan the lessons", text: "Split the subject into short lessons in a clear order." },
  { title: "Publish your course", text: "Your course appears in the list and students can enroll." },
];

export default function BecomeInstructorPage() {
  return (
    <>
      <PageHeader title="Become an Instructor" text="Share what you know with people who want to learn it." />
      <div className="mx-auto grid max-w-7xl items-start gap-12 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:px-8">
        <section>
          <h2 className="text-2xl font-bold">How it works</h2>
          <ol className="mt-6 space-y-6">
            {steps.map((step, index) => (
              <li key={step.title} className="flex gap-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-blue-600 font-semibold text-white">
                  {index + 1}
                </span>
                <div>
                  <h3 className="text-lg font-semibold">{step.title}</h3>
                  <p className="mt-1 text-gray-600">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
        <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="mb-6 text-2xl font-bold">Apply to teach</h2>
          <MessageForm
            button="Send Application"
            messageLabel="What will students learn?"
            extra={{ label: "Subject", name: "subject" }}
          />
        </section>
      </div>
    </>
  );
}
