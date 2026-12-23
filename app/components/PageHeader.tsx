export default function PageHeader({ title, text }: { title: string; text?: string }) {
  return (
    <div className="border-b border-gray-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold lg:text-4xl">{title}</h1>
        {text && <p className="mt-3 max-w-3xl text-lg text-gray-600">{text}</p>}
      </div>
    </div>
  );
}
