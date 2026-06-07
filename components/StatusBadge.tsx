type Status = 'pending' | 'pass' | 'fail' | 'blocked';

const styles: Record<Status, string> = {
  pending: 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400',
  pass: 'bg-green-100 dark:bg-green-950 text-green-700 dark:text-green-400',
  fail: 'bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-400',
  blocked: 'bg-yellow-100 dark:bg-yellow-950 text-yellow-700 dark:text-yellow-400',
};

export default function StatusBadge({ status }: { status: Status }) {
  return (
    <span className={`inline-block px-2 py-0.5 rounded text-xs font-semibold uppercase tracking-wide ${styles[status]}`}>
      {status}
    </span>
  );
}
