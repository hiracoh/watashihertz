import ShareLink from '@/components/ShareLink';

export default function ItemLink({ id, title }: { id: string; title: string }) {
  return <ShareLink href={`#${id}`} title={title} label="項目リンクをコピー" />;
}
