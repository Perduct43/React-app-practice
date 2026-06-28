import { ChevronDown, Clipboard, Search, User } from "lucide-react";

const Navbar = () => {
  return (
    <>
      <div className="container">
        <div className="Navbar">
          <h1>indigo</h1>
          <ul className="Navlist">
            <li>HOME</li>
            <li>PAGES</li>
            <li>THE MODULES</li>
            <li>PORTFOLIO</li>
            <li>BLOG</li>
            <li>SHOP</li>
          </ul>
          <div className="navlogo">
            <Search />
            <Clipboard />
            <User /> <h4>Artisan Themes</h4>
            <ChevronDown />
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
