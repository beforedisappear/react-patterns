import { FC } from "react";
import { Link } from "react-router-dom";
import { cn } from "@/shared/lib/css";

type HeaderProps = {
  navigationItems: {
    route: string;
    label: string;
    isActive: boolean;
  }[];
};

const GreenBookLogo = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 64 64"
    xmlns="http://www.w3.org/2000/svg"
    xmlnsXlink="http://www.w3.org/1999/xlink"
    aria-hidden="true"
    role="img"
    className={className}
    preserveAspectRatio="xMidYMid meet"
    fill="#000000"
    width={48}
    height={48}
  >
    <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
    <g
      id="SVGRepo_tracerCarrier"
      stroke-linecap="round"
      stroke-linejoin="round"
    ></g>
    <g id="SVGRepo_iconCarrier">
      <path
        d="M55 35.1l7.5 7.4l-33.3 15.9s-4.4 2-6.5-1.2C14.5 44.4 55 35.1 55 35.1z"
        fill="#547725"
      ></path>
      <path
        d="M28.4 49.1s-6.4 2.2-5.2 6.5c1.2 4.4 6.3 1.7 6.3 1.7l31.6-14.7s-1.8-4.7 1.4-7.8L28.4 49.1"
        fill="#d9e3e8"
      ></path>
      <path fill="#83bf4f" d="M33.7 5L64 34.5l-35.8 14l-23-35.8z"></path>
      <path fill="#ffffff" d="M34.6 11.7l5.8 6.2l-21.7 7.8l-5.1-7.9z"></path>
      <g fill="#94989b">
        <path d="M61 38l-21.1 8.6l20.8-9.5z"></path>
        <path d="M60.7 40.6l-22.5 9.3l22.1-10.3z"></path>
        <path d="M60.9 42L32.2 54.5l28.3-13.4z"></path>
      </g>
      <path
        d="M22.7 57.2c-3.5-7.3 5.5-8.6 5.5-8.6l-23-35.9S0 12.6 0 18c0 2.2 1 3.9 1 3.9l21.7 35.3"
        fill="#699635"
      ></path>
    </g>
  </svg>
);

export const Header: FC<HeaderProps> = ({ navigationItems }) => {
  return (
    <header className="sticky top-0 z-[1000] bg-white shadow">
      <div className="max-w-[1200px] mx-auto px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-5">
          <GreenBookLogo className="w-10 h-10" />
          <h1 className="text-2xl text-gray-700">50+ React Patterns</h1>
        </div>
        <nav className="flex gap-6">
          {navigationItems.map(({ route, label, isActive }) => (
            <Link
              key={route}
              to={route}
              className={cn(
                "relative py-2 text-gray-500 hover:text-blue-500 transition-colors",
                "after:opacity-0 after:absolute after:h-[2px] after:right-0 after:left-0 after:bottom-0 after:bg-blue-500",
                isActive && "text-blue-500 after:opacity-1",
              )}
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
};
