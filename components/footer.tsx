import Link from "next/link";

export function Footer() {
  return (
    <footer className="w-full pt-8 sm:pt-12">
      <div className="w-full rounded-t-[14px] border-x border-t border-[#0B1D1E]/10 bg-[#0B2224] px-5 py-12 text-white sm:rounded-t-[18px] sm:px-0 sm:py-14">
        <div className="mx-auto w-full max-w-[1400px] sm:pl-7 sm:pr-3 xl:pl-10 xl:pr-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
            {/* Brand */}
            <div className="lg:col-span-5">
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-[15px] font-semibold tracking-[-0.025em] text-white"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M12 2.5L20.5 7.4V16.6L12 21.5L3.5 16.6V7.4L12 2.5Z"
                    fill="#FFFFFF"
                  />
                  <path
                    d="M12 7.2L16.2 9.6V14.4L12 16.8L7.8 14.4V9.6L12 7.2Z"
                    fill="#0B2224"
                  />
                </svg>
                <span>Denta</span>
              </Link>
              <p className="mt-3 max-w-[38ch] text-xs font-normal leading-[1.5] text-[#9EBAB9]">
                All-in-one design house for dental studio architecture,
                construction, equipment, branding, and AI-powered websites.
              </p>
            </div>

            {/* Contact, Socials, Legal */}
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 lg:col-span-7">
              <div>
                <h2 className="text-xs font-medium tracking-[0.02em] text-white">
                  Contact
                </h2>
                <ul className="mt-3 flex flex-col gap-2 text-xs text-[#9EBAB9]">
                  <li>
                    <a
                      href="tel:+15550194820"
                      className="transition-colors duration-150 hover:text-white"
                    >
                      (555) 019-4820
                    </a>
                  </li>
                  <li>
                    <a
                      href="mailto:hello@dentastudio.example"
                      className="transition-colors duration-150 hover:text-white"
                    >
                      hello@dentastudio.example
                    </a>
                  </li>
                  <li>420 Meridian Ave, Suite 300</li>
                </ul>
              </div>

              <div>
                <h2 className="text-xs font-medium tracking-[0.02em] text-white">
                  Socials
                </h2>
                <ul className="mt-3 flex flex-col gap-2 text-xs text-[#9EBAB9]">
                  <li>
                    <a
                      href="https://instagram.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors duration-150 hover:text-white"
                    >
                      Instagram
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://linkedin.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors duration-150 hover:text-white"
                    >
                      LinkedIn
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://x.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors duration-150 hover:text-white"
                    >
                      X
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://behance.net"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors duration-150 hover:text-white"
                    >
                      Behance
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h2 className="text-xs font-medium tracking-[0.02em] text-white">
                  Legal
                </h2>
                <ul className="mt-3 flex flex-col gap-2 text-xs text-[#9EBAB9]">
                  <li>
                    <a
                      href="#privacy"
                      className="transition-colors duration-150 hover:text-white"
                    >
                      Privacy Policy
                    </a>
                  </li>
                  <li>
                    <a
                      href="#terms"
                      className="transition-colors duration-150 hover:text-white"
                    >
                      Terms of Service
                    </a>
                  </li>
                  <li>
                    <a
                      href="#cookies"
                      className="transition-colors duration-150 hover:text-white"
                    >
                      Cookie Notice
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col justify-between gap-2 border-t border-white/10 pt-6 text-[11px] text-[#9EBAB9]/80 sm:flex-row">
            <p>&copy; 2026 Denta Design House. All rights reserved.</p>
            <p>Architecture · Construction · Equipment · Branding · AI Web</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
