import PageHeader from "./PageHeader";

type Props = { title: string; text: string; sections: { title: string; text: string }[] };

// Simple page with headings and paragraphs: Terms and Privacy.
export default function TextPage({ title, text, sections }: Props) {
  return (
    <>
      <PageHeader title={title} text={text} />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-8 rounded-xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="text-xl font-semibold">{section.title}</h2>
              <p className="mt-2 text-gray-700">{section.text}</p>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
