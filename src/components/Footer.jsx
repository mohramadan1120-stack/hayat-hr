import { useTranslation } from "react-i18next";
function Footer() {
  const { t } = useTranslation();
  return (
    <>
      <footer
        className="flex justify-center items-center bg-paper 
      border-t border-line h-14 text-sm text-soft"
      >
        {t("footer")}
      </footer>
    </>
  );
}

export default Footer;
