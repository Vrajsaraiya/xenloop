
import Link from "next/link";

const footerGroups = [
  {
    title: "Explore",
    links: [
      { label: "Home", href: "/" },
      { label: "About", href: "/#about" },
      { label: "Features", href: "/#features" },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "Sign in", href: "/login" },
      { label: "Create account", href: "/signup" },
    ],
  },
];

export default function Footer() {
  return (
    <footer
      id="contact"
      className="border-t border-slate-200 bg-white"
    >
      <div className="mx-auto max-w-7xl px-5 pb-7 pt-16 sm:px-8 lg:px-10">
        <div className="grid gap-12 md:grid-cols-[1.6fr_1fr_1fr]">
          {/* Brand section */}
          <div className="max-w-sm">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5"
              aria-label="XenLoop home"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-950 text-lg font-bold text-white">
                X
              </span>

              <span className="text-[21px] font-bold tracking-tight text-slate-950">
                Xen<span className="text-indigo-600">Loop</span>
              </span>
            </Link>

            <p className="mt-5 text-sm leading-7 text-slate-500">
              A simpler way to stay organized, connected and in control.
              Discover a more streamlined digital experience with XenLoop.
            </p>
          </div>

          {/* Navigation groups */}
          {footerGroups.map((group) => (
            <div key={group.title}>
              <h3 className="text-sm font-bold text-slate-950">
                {group.title}
              </h3>

              <ul className="mt-5 space-y-4">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-slate-500 transition-colors hover:text-indigo-600"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom section */}
        <div className="mt-14 flex flex-col gap-4 border-t border-slate-200 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} XenLoop. All rights reserved.
          </p>

          <Link
            href="/"
            className="text-xs font-medium text-slate-500 transition-colors hover:text-indigo-600"
          >
            Back to top ↑
          </Link>
        </div>
      </div>
    </footer>
  );
}
