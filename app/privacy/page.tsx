import type { Metadata } from "next";
import TextPage from "../components/TextPage";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <TextPage
      title="Privacy Policy"
      text="What the site saves, and where."
      sections={[
        {
          title: "What is saved",
          text: "The name and email you write, the courses in your cart, the courses you joined and the lessons you finished.",
        },
        {
          title: "Where it is saved",
          text: "Only in your own browser. LearnHub has no database and does not receive this information.",
        },
        { title: "Passwords", text: "The password you write is not saved anywhere." },
        {
          title: "How to delete it",
          text: "Clear the data of this site from your browser settings, and everything is gone.",
        },
      ]}
    />
  );
}
