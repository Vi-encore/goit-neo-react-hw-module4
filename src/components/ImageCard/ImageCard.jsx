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
