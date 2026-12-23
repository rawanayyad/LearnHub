import Link from "next/link";

const columns = [
  {
    title: "Company",
    links: [
      { name: "About Us", href: "/about" },
      { name: "Contact Us", href: "/contact" },
      { name: "Become an Instructor", href: "/become-an-instructor" },
    ],
  },
  {
    title: "Learning",
    links: [
      { name: "All Courses", href: "/courses" },
      { name: "My Courses", href: "/my-courses" },
      { name: "Cart", href: "/cart" },
    ],
  },
  {
    title: "Support",
    links: [
      { name: "Help Center", href: "/help" },
      { name: "Terms of Service", href: "/terms" },
      { name: "Privacy Policy", href: "/privacy" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-lg font-semibold text-white">LearnHub</p>
            <p className="mt-4 max-w-xs text-sm">
              Empowering learners worldwide with quality education and expert instruction.
            </p>
          </div>
          {columns.map((column) => (
            <div key={column.title}>
              <h2 className="font-semibold text-white">{column.title}</h2>
              <ul className="mt-3 text-sm">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="inline-block py-1.5 hover:text-white">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-8 border-t border-gray-800 pt-8 text-center text-sm">
          © 2026 LearnHub. A demo project built by Rawan Ayyad.
        </p>
      </div>
    </footer>
  );
}
