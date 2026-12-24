import { useTranslation } from "react-i18next";
import useLanguage from "../hooks/useLanguage";
import useTheme from "../hooks/useTheme";

// optionClass: the look of one choice card. The chosen card gets a green border and a light green background.
const optionClass = (chosen) => `flex items-center gap-3 rounded-md border p-4 cursor-pointer ${chosen ? "border-primary bg-primary/5" : "border-line bg-paper"}`;

// languageOptions: the two language cards. code is the value we give to setLanguage. nameKey and hintKey are translation keys.
const languageOptions = [
  { code: "en", nameKey: "settingsPage.english", hintKey: "settingsPage.ltr" },
  { code: "ar", nameKey: "settingsPage.arabic", hintKey: "settingsPage.rtl" },
];

// themeOptions: the appearance cards. value is what we give to setTheme. System will be added later.
// themeOptions: the appearance cards. value is what we give to setTheme. hintKey is an optional small line under the name.
const themeOptions = [
  { value: "light", nameKey: "settingsPage.light" },
  { value: "dark", nameKey: "settingsPage.dark" },
  { value: "system", nameKey: "settingsPage.system", hintKey: "settingsPage.systemHint" },
];

// Settings: the page where the user chooses the language and the look of the app.
function Settings() {
  const { t } = useTranslation();
  // language and setLanguage: the same hook the Header uses, so both always agree.
  const { language, setLanguage } = useLanguage();
  // theme and setTheme: the same hook the Header uses for the sun and moon button.
  const { theme, setTheme } = useTheme();
  return (
    <div>
      <h1 className="font-bold text-2xl">{t("settings")}</h1>
      <p className="text-soft text-sm mt-1">{t("settingsPage.subtitle")}</p>

      {/* Language section: one card for each language. */}
      <section className="mt-6 border-t border-line pt-6">
        <h2 className="font-bold text-xl">{t("settingsPage.language")}</h2>
        <p className="text-soft text-sm mt-1 max-w-120">{t("settingsPage.languageHint")}</p>

        <div className="mt-4 grid grid-cols-2 gap-3 max-w-120">
          {languageOptions.map((option) => (
            <label key={option.code} className={optionClass(language === option.code)}>
              {/* The radio circle is filled when this language is the active one. Choosing it calls setLanguage. */}
              <input type="radio" name="language" checked={language === option.code} onChange={() => setLanguage(option.code)} className="accent-primary" />
              <span>
                <span className="block font-semibold text-sm">{t(option.nameKey)}</span>
                <span className="block text-soft text-xs">{t(option.hintKey)}</span>
              </span>
            </label>
          ))}
        </div>
      </section>

      {/* Appearance section: one card for each look. */}
      <section className="mt-8 border-t border-line pt-6">
        <h2 className="font-bold text-xl">{t("settingsPage.appearance")}</h2>
        <p className="text-soft text-sm mt-1 max-w-120">{t("settingsPage.appearanceHint")}</p>

        <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-3 max-w-120">
          {themeOptions.map((option) => (
            <label key={option.value} className={optionClass(theme === option.value)}>
              {/* The same idea as the language cards, but it uses theme and setTheme. */}
              <input type="radio" name="theme" checked={theme === option.value} onChange={() => setTheme(option.value)} className="accent-primary" />
              <span>
                <span className="block font-semibold text-sm">{t(option.nameKey)}</span>
                {/* The small hint line shows only for the cards that have a hintKey (System). */}
                {option.hintKey && <span className="block text-soft text-xs">{t(option.hintKey)}</span>}
              </span>
            </label>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Settings;