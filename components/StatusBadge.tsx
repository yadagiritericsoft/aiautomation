type Status = 'pending' | 'pass' | 'fail' | 'blocked';

const styles: Record<Status, string> = {
  pending: 'bg-gray-100 text-gray-600',
  pass: 'bg-green-100 text-green-700',
  fail: 'bg-red-100 text-red-700',
  blocked: 'bg-yellow-100 text-yellow-700',
};

export default function StatusBadge({ status }: { status: Status }) {
  return (
    <span className={`inline-block px-2 py-0.5 rounded text-xs font-semibold uppercase tracking-wide ${styles[status]}`}>
      {status}
    </span>
  );
}
