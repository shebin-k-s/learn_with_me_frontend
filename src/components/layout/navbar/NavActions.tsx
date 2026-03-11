const NavActions = () => (
  <div className="flex items-center gap-4">
    <a
      href="/course"
      className="text-primary-foreground font-bold text-sm hover:opacity-80 transition-opacity"
    >
      Course Map
    </a>
    <a
      href="#signup"
      className="bg-accent text-accent-foreground font-bold px-5 py-2 rounded-full text-sm hover:opacity-90 transition-opacity"
    >
      Sign Up
    </a>
  </div>
);

export default NavActions;
