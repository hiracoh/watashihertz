import styles from './page.module.css';

export default function ItemLink({ id, title }: { id: string; title: string }) {
  return (
    <a href={`#${id}`} className={styles.itemLink} aria-label={`「${title}」へのリンク`}>
      項目リンク
    </a>
  );
}
