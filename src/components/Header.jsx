import useTheme from "../hooks/useTheme";

function Header() {
  const { theme, setTheme } = useTheme();
  return (
    <>
      <header className="bg-paper h-17 px-12 flex items-center border-b border-line justify-between">
        <span className="text-primary font-bold text-2xl ">Hayat HR</span>
        <div className="flex items-center gap-5">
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
          <div className="text-soft text-sm flex gap-1">
            <button className="font-bold text-ink cursor-pointer">English</button>/<button className="cursor-pointer ">العربية</button>
          </div>
        </div>
      </header>
    </>
  );
}

export default Header;
