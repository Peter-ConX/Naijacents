import Link from "next/link";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/posts", label: "Posts" },
  { href: "/about", label: "About" },
  { href: "/start-here", label: "Start Here" },
];

export default function Footer() {
  return (
    <footer className="bg-naija-charcoal text-naija-page">
      <div className="mx-auto max-w-6xl px-5 py-12 md:px-8">
        <div className="grid gap-10 md:grid-cols-3 md:gap-8">
          <div>
            <p className="text-lg font-medium text-naija-white">NaijaCents</p>
            <p className="mt-2 text-sm text-naija-page/80">
              Explaining money moves for the Lagos generation.
            </p>
          </div>

          <nav>
            <ul className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-center md:justify-center">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-naija-page/90 transition-colors hover:text-naija-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:text-right">
            <a
              href="https://instagram.com/naijacents"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-naija-page/90 transition-colors hover:text-naija-white"
            >
              @naijacents on Instagram
            </a>
          </div>
        </div>

        <div className="mt-10 border-t border-naija-page/15 pt-6 text-center text-xs text-naija-page/60">
          © 2026 NaijaCents. Not financial advice.
        </div>

        {/* TODO: Newsletter signup form goes here */}
      </div>
    </footer>
  );
}
