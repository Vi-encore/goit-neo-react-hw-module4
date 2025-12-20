import Modal from "react-modal";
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
  if (!info) return;
  
  const { regular, description, alt_description } = info;
  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onClose}
      shouldCloseOnEsc={true}
      shouldCloseOnOverlayClick={true}
      // preventScroll={true}
      // className={css.modal}
      style={customStyles}
    >
      <div className={css["modal-wrap"]}>
        <div className={css["modal-img-wrap"]}>
          <img
            src={regular}
            alt={alt_description}
            className={css["modal-img"]}
          />
        </div>
        {description && <p className={css["modal-descr"]}>{description}</p>}
      </div>
    </Modal>
  );
}
