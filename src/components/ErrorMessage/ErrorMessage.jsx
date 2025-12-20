import PropTypes from "prop-types";
import css from "./ErrorMessage.module.css";

export default function ErrorMessage({ error }) {
  return (
    <div className={css.error}>
      <p className={css["error-msg"]}>{error}</p>
    </div>
  );
}

ErrorMessage.propTypes = {
  error: PropTypes.string.isRequired,
};
