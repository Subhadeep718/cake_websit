import logo from "@/assets/img/logo.png";
import { Link } from "@tanstack/react-router";
import { IoMdSearch } from "react-icons/io";
import { IoFastFood } from "react-icons/io5";
export default function Nav() {
  const links = [
    { name: "Home", href: "/", isLogo: false, isIcon: false, icon: undefined },
    {
      name: "About us",
      href: "/about",
      isLogo: false,
      isIcon: false,
      icon: undefined,
    },
    {
      name: "Portfolio",
      href: "/portfolio",
      isLogo: false,
      isIcon: false,
      icon: undefined,
    },
    { name: "logo", href: "/", isLogo: true, isIcon: false, icon: undefined },
    {
      name: "Cake Shop",
      href: "/cake-shop",
      isLogo: false,
      isIcon: false,
      icon: undefined,
    },
    {
      name: "Contact",
      href: "/contact",
      isLogo: false,
      isIcon: false,
      icon: undefined,
    },
    // {
    //   name: "Search",
    //   href: "",
    //   isLogo: false,
    //   isIcon: true,
    //   icon: <IoMdSearch />,
    // },
    // {
    //   name: "Cart",
    //   href: "/cart",
    //   isLogo: false,
    //   isIcon: true,
    //   icon: <IoFastFood />,
    // },
  ];

  return (
    <header className="fixed top-0 left-0 w-full h-auto z-1">
      <nav className="px-4">
        <ul className="flex gap-2.5 flex-3/4 justify-between items-center">
          {links.map((link) => (
            <NavLink key={link.name} link={link} />
          ))}
          <div className="flex gap-5">
            <IoMdSearch className="text-white text-2xl font-semibold" />
            <IoFastFood className="text-white text-2xl font-semibold" />
          </div>
        </ul>
      </nav>
    </header>
  );
}

function NavLink({
  link,
}: {
  link: {
    name: string;
    href: string;
    isLogo: boolean;
    isIcon: boolean;
    icon?: React.ReactNode;
  };
}) {
  // if (link.isIcon && link.icon) {
  //   return (
  //     <Link to={link.href}>
  //       <li className="text-white text-2xl">{link.icon}</li>
  //     </Link>
  //   );
  // }
  return (
    <Link to={link.href}>
      <li>
        {link.isLogo ? (
          <div className="w-25 h-25">
            <img className="w-full h-full" src={logo} alt="logo" />
          </div>
        ) : (
          <span className="text-white text-base font-light">{link.name}</span>
        )}
      </li>
    </Link>
  );
}
