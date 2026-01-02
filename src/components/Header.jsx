import { useState } from "react";
import { headerStyles } from "../assets/dummyStyles";
import logo from "../assets/logo.png";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className={headerStyles.container}>
      <div className={headerStyles.innerContainer}>
        <div className={headerStyles.mainWrapper}>
          {/* Logo */}
          <div className={headerStyles.logoContainer}>
            <div className={headerStyles.logoImage}>
              <img src={logo} alt="Cricket Fever" className={headerStyles.logoImg} />
            </div>
            <div className={headerStyles.logoText}>
              <div className={headerStyles.logoTitle}>Cricket Fever</div>
            </div>
          </div>

          {/* Search */}
          <form className={headerStyles.searchForm}>
            <div className={`${headerStyles.searchWrapper} relative`}>
              <input
                placeholder="Search"
                className={headerStyles.searchInput}
              />
              <button className={headerStyles.searchButton}>Search</button>
            </div>
          </form>

          {/* Desktop Nav */}
          <div className={headerStyles.navContainer}>
            <button className={headerStyles.navButtons}>Live</button>
            <button className={headerStyles.navButtons}>Fixtures</button>
            <button className={headerStyles.navButtons}>Teams</button>
            <div className={headerStyles.authContainer}>
              <button className={headerStyles.loginButton}>Log in</button>
              <button className={headerStyles.signupButton}>Sign up</button>
            </div>
          </div>

          {/* Mobile */}
          <div className={headerStyles.mobileMenuButton}>
            <button
              onClick={() => setOpen(!open)}
              className={headerStyles.menuToggleButton}
            >
              ☰
            </button>
          </div>
        </div>

        {open && (
          <div className={headerStyles.mobileMenu}>
            <div className={headerStyles.mobileNav}>
              <button className={headerStyles.mobileNavButton}>Live</button>
              <button className={headerStyles.mobileNavButton}>Fixtures</button>
              <button className={headerStyles.mobileNavButton}>Teams</button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
