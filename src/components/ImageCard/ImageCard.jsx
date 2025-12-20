import PropTypes from "prop-types";
import css from "./ImageCard.module.css";

export default function ImageCard({
  photo: {
    alt_description,
    description,
    urls: { regular, small },
  },
  onOpenModal,
}) {
  return (
    <div
      className={css["img-wrap"]}
      onClick={() => onOpenModal({ regular, description, alt_description })}
    >
      <img src={small} alt={alt_description} />
    </div>
  );
}

ImageCard.propTypes = {
  photo: PropTypes.shape({
    alt_description: PropTypes.string.isRequired,
    description: PropTypes.oneOfType([PropTypes.string, PropTypes.object]),
    urls: PropTypes.shape({
      regular: PropTypes.string.isRequired,
      small: PropTypes.string.isRequired,
    }),
  }),
  onOpenModal: PropTypes.func.isRequired,
};
