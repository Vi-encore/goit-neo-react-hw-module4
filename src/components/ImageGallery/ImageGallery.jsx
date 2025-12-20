import ImageCard from "../ImageCard/ImageCard";

export default function ImageGallery({ photos }) {
  console.log(photos);
  return (
    <ul>
      <li>
        {photos.map((photo) => (
          <ImageCard photo={photo} />
        ))}
      </li>
    </ul>
  );
}
