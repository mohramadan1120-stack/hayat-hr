import { useTranslation } from "react-i18next";

function Settings() {
  const { t } = useTranslation();
  return <h1>{t("settings")}</h1>;
}

export default Settings;
