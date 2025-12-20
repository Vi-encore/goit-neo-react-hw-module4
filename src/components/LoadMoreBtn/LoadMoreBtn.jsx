import css from './LoadMoreBtn.module.css'

export default function ShowMoreBtn({ onShowMore }) {
  return <button className={css['show-more-btn']} onClick={onShowMore}>Load more</button>;
}
