import { useTranslation } from "react-i18next";
function OfferLetter() {
  const { t } = useTranslation();
  return <h1>{t("offerLetters")}</h1>;
}

export default OfferLetter;
