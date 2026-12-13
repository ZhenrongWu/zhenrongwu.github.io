import { Link } from "react-router-dom";
import Seo from "../components/Seo";
import { localePath } from "../data/locale";
import { NOT_FOUND_TITLES } from "../data/seo";
import { useLocale, useMessages } from "../hooks/useLocale";

const NotFound = () => {
  const locale = useLocale();
  const { notFound } = useMessages();

  return (
    <div className="text-center py-5">
      <Seo title={NOT_FOUND_TITLES[locale]} noIndex />
      <h1 className="display-1">404</h1>
      <p>{notFound.message}</p>
      <Link to={localePath(locale, "/")} className="btn btn-lavender">
        {notFound.backHome}
      </Link>
    </div>
  );
};

export default NotFound;
