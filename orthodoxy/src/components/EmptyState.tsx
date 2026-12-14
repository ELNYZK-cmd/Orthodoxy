import { useLang } from '../hooks/useLang';

interface Props {
  title?: string;
  text?: string;
}

/** حالة فارغة صريحة: لا نعرض بيانات وهمية على أنها حقائق. */
export default function EmptyState({ title, text }: Props) {
  const { t } = useLang();
  return (
    <div className="empty" role="status">
      <strong>{title ?? t.emptyTitle}</strong>
      {text ?? t.emptyText}
    </div>
  );
}
