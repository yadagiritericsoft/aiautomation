import { TestCase } from './TestCaseTable';

interface Props {
  testCases: TestCase[];
}

export default function RunSummary({ testCases }: Props) {
  const total = testCases.length;
  const passed = testCases.filter((t) => t.status === 'pass').length;
  const failed = testCases.filter((t) => t.status === 'fail').length;
  const blocked = testCases.filter((t) => t.status === 'blocked').length;
  const pending = testCases.filter((t) => t.status === 'pending').length;

  if (total === 0) return null;

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg p-5 transition-colors duration-200">
      <h2 className="text-sm font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wide mb-4">Run Summary</h2>
      <div className="flex gap-6 flex-wrap">
        <Stat label="Total" value={total} color="text-gray-800 dark:text-gray-200" />
        <Stat label="Passed" value={passed} color="text-green-600 dark:text-green-400" />
        <Stat label="Failed" value={failed} color="text-red-600 dark:text-red-400" />
        <Stat label="Blocked" value={blocked} color="text-yellow-600 dark:text-yellow-400" />
        <Stat label="Pending" value={pending} color="text-gray-400 dark:text-gray-600" />
      </div>
      {total > 0 && (
        <div className="mt-4 h-2 rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden flex">
          {passed > 0 && (
            <div className="bg-green-500 h-full" style={{ width: `${(passed / total) * 100}%` }} />
          )}
          {failed > 0 && (
            <div className="bg-red-500 h-full" style={{ width: `${(failed / total) * 100}%` }} />
          )}
          {blocked > 0 && (
            <div className="bg-yellow-400 h-full" style={{ width: `${(blocked / total) * 100}%` }} />
          )}
          {pending > 0 && (
            <div className="bg-gray-200 dark:bg-gray-700 h-full" style={{ width: `${(pending / total) * 100}%` }} />
          )}
        </div>
      )}
    </div>
  );
}

function Stat({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className="flex flex-col items-center min-w-[60px]">
      <span className={`text-2xl font-bold ${color}`}>{value}</span>
      <span className="text-xs text-gray-500 dark:text-gray-500 mt-0.5">{label}</span>
    </div>
  );
}
