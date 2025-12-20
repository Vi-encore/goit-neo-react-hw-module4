import ImageCard from "../ImageCard/ImageCard";
import css from "./ImageGallery.module.css";

export default function ImageGallery({ photos, onOpenModal }) {
  return (
    <div className={css["gallery-wrap"]}>
      <ul className={css.gallery}>
        {photos.map((photo) => (
          <li key={photo.id} className={css["gallery-item"]}>
            <ImageCard photo={photo} onOpenModal={onOpenModal}/>
          </li>
        ))}
      </ul>
    </div>
  );
}
