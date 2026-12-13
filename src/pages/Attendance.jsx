import { useTranslation } from "react-i18next";

function Attendance() {
  const { t } = useTranslation();
  return <h1>{t("attendance")}</h1>;
}

export default Attendance;
