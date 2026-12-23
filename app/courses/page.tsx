import type { Metadata } from "next";
import CourseBrowser from "../components/CourseBrowser";
import PageHeader from "../components/PageHeader";
import { courses } from "../data";

export const metadata: Metadata = { title: "Courses" };

export default function CoursesPage() {
  return (
    <>
      <PageHeader
        title="Explore Our Courses"
        text={`Choose from ${courses.length} online courses and learn at your own pace`}
      />
      <CourseBrowser />
    </>
  );
}
