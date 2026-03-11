import NavLogo from "./NavLogo";
import NavActions from "./NavActions";

const Navbar = () => (
  <nav className="w-full bg-primary py-3 px-6 flex items-center justify-between sticky top-0 z-50">
    <NavLogo />
    <NavActions />
  </nav>
);

export default Navbar;
