import type { Metadata } from "next";
import TextPage from "../components/TextPage";

export const metadata: Metadata = { title: "Terms of Service" };

export default function TermsPage() {
  return (
    <TextPage
      title="Terms of Service"
      text="LearnHub is a demo project made to show front-end work."
      sections={[
        {
          title: "What this site is",
          text: "The courses, instructors, prices, ratings and student numbers are examples. They do not describe real people or real products.",
        },
        {
          title: "Enrolling",
          text: "Enrolling is free and only shows how the site works. It does not create a purchase or a contract.",
        },
        {
          title: "Photos",
          text: "The course photos come from Unsplash and are used under the Unsplash License.",
        },
      ]}
    />
  );
}
