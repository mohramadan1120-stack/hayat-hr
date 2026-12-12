import { useTranslation } from "react-i18next";
function Footer() {
  const { t } = useTranslation();
  return (
    <>
      <footer
        className="flex justify-center items-center bg-paper 
      border-t border-line h-14 text-sm text-soft"
      >
        {t("© 2026 Hayat HR. All rights reserved.")}
      </footer>
    </>
  );
}

export default Footer;
