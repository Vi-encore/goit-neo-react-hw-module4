import ImageCard from "../ImageCard/ImageCard";
import css from "./ImageGallery.module.css";

export default function ImageGallery({ photos }) {
  return (
    <div className={css["gallery-wrap"]}>
      <ul className={css.gallery}>
        {photos.map((photo) => (
          <li
            key={photo.id}
            className={css["gallery-item"]}
            onClick={(e) => console.log(e.target)}
          >
            <ImageCard photo={photo} />
          </li>
        ))}
      </ul>
    </div>
  );
}
