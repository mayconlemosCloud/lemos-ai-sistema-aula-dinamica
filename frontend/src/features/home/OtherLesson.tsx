import { Link } from "react-router";
import { paths } from "../../lib";

export const OtherLesson = () => (
  <Link className="escolhe" to={paths.lessons}>
    Escolher outra aula
  </Link>
);
