import { TailSpin } from "react-loader-spinner";
import css from "./Loader.module.css";

export default function Loader() {
  return (
    <div className={css.wrap} role="status" aria-label="Loading">
      <TailSpin height={36} width={36} />
    </div>
  );
}
