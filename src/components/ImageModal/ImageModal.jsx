import Modal from "react-modal";
import PropTypes from "prop-types";
import css from "./ImageModal.module.css";

const customStyles = {
  overlay: {
    backgroundColor: "rgba(0, 0, 0, 0.8)",
  },
  content: {
    overflow: "hidden",
    padding: 0,
    border: "none",
    backgroundColor: "transparent",
    width: "fit-content",
    height: "fit-content",
    left: "50%",
    top: "50%",
    transform: "translate(-50%, -50%)",
  },
};

export default function ImageModal({ info, isOpen, onClose }) {
  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onClose}
      shouldCloseOnEsc={true}
      shouldCloseOnOverlayClick={true}
      style={customStyles}
    >
      {info && (
        <div className={css["modal-wrap"]}>
          <div className={css["modal-img-wrap"]}>
            <img
              src={info.regular}
              alt={info.alt_description}
              className={css["modal-img"]}
            />
          </div>
          {info.description && (
            <p className={css["modal-descr"]}>{info.description}</p>
          )}
        </div>
      )}
    </Modal>
  );
}

ImageModal.propTypes = {
  info: PropTypes.shape({
    regular: PropTypes.string.isRequired,
    alt_description: PropTypes.string.isRequired,
    description: PropTypes.oneOfType([PropTypes.string, PropTypes.object]),
  }), 
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired, 
};