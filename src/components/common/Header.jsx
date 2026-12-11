import { ChevronDown, Mail, Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { company, navigation } from "../../content/site";
import BrandLogo from "./BrandLogo";
import ButtonLink from "./ButtonLink";
import Container from "./Container";

export default function Header() {
  const { pathname, hash, search } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState({});

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname, hash, search]);
  const topPhones = company.phone.slice(0, 2);
  const topEmail = Array.isArray(company.email) ? company.email[0] : company.email;

  const toggleMobileSubmenu = (label) => {
    setMobileExpanded((prev) => ({ ...prev, [label]: !prev[label] }));
  };

  const linkClass = ({ isActive }) =>
    `relative inline-flex items-center gap-1 py-2 text-sm font-bold transition ${
      isActive ? "text-orange-600 font-black" : "text-slate-700 hover:text-orange-600"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur-xl shadow-sm">
      {/* FIXED TOP CONTACT DETAILS BAR */}
      <div className="bg-[#04264c] text-blue-100 border-b border-white/10">
        <Container className="flex flex-wrap items-center justify-between gap-x-4 gap-y-0.5 py-1 text-[10.5px] sm:text-[11px] font-semibold">
          <div className="hidden md:flex items-center gap-2 text-blue-200">
            <span className="h-1.5 w-1.5 rounded-full bg-orange-400 shadow-[0_0_0_3px_rgba(251,146,60,0.2)]" />
            <span>{company.hours} • Direct Engineering &amp; Sales Desk</span>
          </div>

          <div className="flex w-full md:w-auto flex-wrap items-center justify-center md:justify-end gap-x-3.5 gap-y-0.5">
            {topPhones.map((phone) => (
              <a
                key={phone}
                href={`tel:${phone.replace(/\s/g, "")}`}
                className="inline-flex items-center gap-1.5 text-white hover:text-orange-400 transition whitespace-nowrap"
              >
                <Phone size={11} className="text-orange-400 shrink-0" />
                <span>{phone}</span>
              </a>
            ))}

            <span className="hidden sm:inline text-white/25" aria-hidden="true">|</span>

            <a
              href={`mailto:${topEmail}`}
              className="inline-flex items-center gap-1.5 text-white hover:text-orange-400 transition whitespace-nowrap"
            >
              <Mail size={11} className="text-orange-400 shrink-0" />
              <span>{topEmail}</span>
            </a>
          </div>
        </Container>
      </div>

      <Container className="flex h-14 xl:h-16 items-center justify-between gap-4 xl:gap-6">
        <BrandLogo />

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden items-center gap-4 lg:flex xl:gap-7">
          {navigation.map((item) => {
            const hasChildren = item.children && item.children.length > 0;

            if (!hasChildren) {
              return (
                <NavLink
                  key={item.label}
                  to={item.to}
                  className={({ isActive }) =>
                    `${linkClass({ isActive })} py-1.5 text-[13px] xl:text-sm whitespace-nowrap`
                  }
                >
                  {item.label}
                  <span className="absolute inset-x-0 -bottom-1.5 h-0.5 scale-x-0 bg-orange-600 transition-transform [[aria-current=page]_&]:scale-x-100" />
                </NavLink>
              );
            }

            return (
              <div key={item.label} className="group relative py-2.5">
                <Link
                  to={item.to}
                  className="inline-flex items-center gap-1 text-[13px] xl:text-sm font-bold text-slate-700 hover:text-orange-600 transition whitespace-nowrap"
                >
                  <span>{item.label}</span>
                  <ChevronDown size={14} className="text-slate-400 transition-transform group-hover:rotate-180 group-hover:text-orange-600 shrink-0" />
                </Link>

                {/* Dropdown Submenu Flyout */}
                <div className="absolute top-full left-1/2 -translate-x-1/2 opacity-0 invisible translate-y-2 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-200 w-80 rounded-2xl border border-slate-200 bg-white p-3 shadow-2xl ring-1 ring-slate-900/5 z-50">
                  <div className="space-y-1">
                    {item.children.map((sub) => (
                      <Link
                        key={sub.label}
                        to={sub.to}
                        className="group/item flex flex-col rounded-xl p-2.5 transition hover:bg-orange-50/80"
                      >
                        <span className="text-xs font-black text-slate-900 group-hover/item:text-orange-600 transition">
                          {sub.label}
                        </span>
                        {sub.desc && (
                          <span className="mt-0.5 text-[11px] text-slate-500 font-normal leading-tight">
                            {sub.desc}
                          </span>
                        )}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </nav>

        {/* CTA BUTTON */}
        <div className="hidden lg:block shrink-0">
          <ButtonLink to="/contact" variant="orange" className="px-4 py-2 text-xs xl:px-5 xl:py-2.5 xl:text-sm whitespace-nowrap">
            Book Demo
          </ButtonLink>
        </div>

        {/* MOBILE MENU TOGGLE BUTTON */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="rounded-lg border border-slate-200 p-2 text-slate-700 lg:hidden hover:bg-slate-50"
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </Container>

      {/* MOBILE DRAWER */}
      {mobileOpen && (
        <div className="border-t border-slate-100 bg-white lg:hidden">
          <Container className="flex flex-col py-4 space-y-1">
            {navigation.map((item) => {
              const hasChildren = item.children && item.children.length > 0;
              const isExpanded = mobileExpanded[item.label];

              if (!hasChildren) {
                return (
                  <NavLink
                    key={item.label}
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className="py-2.5 text-sm font-bold text-slate-800 border-b border-slate-100"
                  >
                    {item.label}
                  </NavLink>
                );
              }

              return (
                <div key={item.label} className="border-b border-slate-100 py-1">
                  <div className="flex items-center justify-between py-2">
                    <Link
                      to={item.to}
                      onClick={() => setMobileOpen(false)}
                      className="text-sm font-black text-slate-900"
                    >
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      onClick={() => toggleMobileSubmenu(item.label)}
                      aria-label={`Toggle ${item.label} submenu`}
                      aria-expanded={Boolean(isExpanded)}
                      className="p-1 text-slate-500 hover:text-orange-600"
                    >
                      <ChevronDown
                        size={16}
                        className={`transition-transform ${isExpanded ? "rotate-180 text-orange-600" : ""}`}
                      />
                    </button>
                  </div>

                  {isExpanded && (
                    <div className="pl-3 pb-2 space-y-1 bg-slate-50 rounded-xl p-2 my-1">
                      {item.children.map((sub) => (
                        <Link
                          key={sub.label}
                          to={sub.to}
                          onClick={() => setMobileOpen(false)}
                          className="block py-1.5 text-xs font-bold text-slate-700 hover:text-orange-600"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            <div className="pt-3">
              <ButtonLink to="/contact" variant="orange" className="w-full justify-center">
                Book Demo
              </ButtonLink>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
