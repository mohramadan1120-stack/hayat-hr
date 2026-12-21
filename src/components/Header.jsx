import useTheme from "../hooks/useTheme";
import useLanguage from "../hooks/useLanguage";
import { useTranslation } from "react-i18next";

// Header: the top bar with the brand name, the theme, and the language Arabic and English.
function Header({ onMenuClick }) {
  const { theme, setTheme } = useTheme();
  const { language, setLanguage } = useLanguage();
  const { t } = useTranslation();
  return (
    <>
      <header className="bg-paper h-17 px-4 md:px-12 flex items-center border-b border-line justify-between">
        {/* Left side: the menu button (only on phones) and the brand name */}
        <div className="flex items-center gap-3">
          {/* The three-line button opens the phone menu. md:hidden hides it on bigger screens. */}
          <button onClick={onMenuClick} className="md:hidden size-9.5 border-line border rounded-md flex items-center justify-center cursor-pointer bg-content text-ink">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <span className="text-primary font-bold text-2xl ">{t("hayat-hr")}</span>
        </div>
        <div className="flex items-center gap-3 md:gap-5">
          {/* The button of the dark and light mode, it switches the page between light mode and dark mode, and shows a moon or a sun.  */}
          <button
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            className="size-9.5 border-line
           border rounded-md p-1 flex items-center justify-center cursor-pointer hover:bg-paper bg-content 
           text-ink"
          >
            {theme === "light" ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
              </svg>
            )}
          </button>
          {/* The language button, it shows the active language is bold for English and Arabic , underline effect, and page direction */}
          <div className="text-soft text-sm flex gap-1">
            <button onClick={() => setLanguage("en")} className={language === "en" ? "font-bold text-ink cursor-pointer border-b border-b-transparent hover:border-b-clay" : "cursor-pointer border-b border-b-transparent hover:border-b-clay"}>
              English
            </button>
            /
            <button onClick={() => setLanguage("ar")} className={language === "ar" ? "font-bold text-ink cursor-pointer border-b border-b-transparent hover:border-b-clay" : "cursor-pointer border-b border-b-transparent hover:border-b-clay"}>
              العربية
            </button>
          </div>
        </div>
      </header>
    </>
  );
}

export default Header;
