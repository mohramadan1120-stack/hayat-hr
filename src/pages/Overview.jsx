import { useTranslation } from "react-i18next";

function Overview() {
  const { t } = useTranslation();
  return <h1>{t("overview")}</h1>;
}

export default Overview;
