import css from './ImageCard.module.css'

export default function ImageCard({
  photo: {
    id,
    alt_description,
    description,
    urls: { regular, small },
  },
}) {
  return (
    <div className={css['img-wrap']}>
      <img src={small} alt={alt_description} />
    </div>
  );
}
