const Navbar = () => {
  return (
    <nav className="fixed w-full bg-[#0a192f] flex justify-center gap-8 py-4 z-50">
      {["about", "projects", "skills", "services", "contact"].map((item) => (
        <a
          key={item}
          href={`#${item}`}
          className="text-gray-300 hover:text-blue-500 capitalize"
        >
          {item}
        </a>
      ))}
    </nav>
  );
};

export default Navbar;