import { useTranslation } from "react-i18next";

function Settlement() {
  const { t } = useTranslation();
  return <h1>{t("settlements")}</h1>;
}

export default Settlement;
