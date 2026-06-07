'use client';

import StatusBadge from './StatusBadge';

type Status = 'pending' | 'pass' | 'fail' | 'blocked';

export interface TestCase {
  id: number;
  title: string;
  steps: string;
  expected_result: string;
  status: Status;
  reason: string | null;
  created_at: string;
}

interface Props {
  testCases: TestCase[];
  onStatusChange: (id: number, status: Status) => void;
}

export default function TestCaseTable({ testCases, onStatusChange }: Props) {
  if (testCases.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg p-10 text-center text-gray-400 dark:text-gray-600 text-sm transition-colors duration-200">
        No test cases yet. Paste some above and click Parse &amp; Save.
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg overflow-hidden transition-colors duration-200">
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
            <tr>
              <th className="px-4 py-3 font-semibold text-gray-600 dark:text-gray-400 w-6">#</th>
              <th className="px-4 py-3 font-semibold text-gray-600 dark:text-gray-400 w-48">Title</th>
              <th className="px-4 py-3 font-semibold text-gray-600 dark:text-gray-400">Steps</th>
              <th className="px-4 py-3 font-semibold text-gray-600 dark:text-gray-400 w-48">Expected Result</th>
              <th className="px-4 py-3 font-semibold text-gray-600 dark:text-gray-400 w-28">Status</th>
              <th className="px-4 py-3 font-semibold text-gray-600 dark:text-gray-400">Reason</th>
              <th className="px-4 py-3 font-semibold text-gray-600 dark:text-gray-400 w-44">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
            {testCases.map((tc, idx) => (
              <tr key={tc.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                <td className="px-4 py-3 text-gray-400 dark:text-gray-600">{idx + 1}</td>
                <td className="px-4 py-3 font-medium text-gray-800 dark:text-gray-200">{tc.title}</td>
                <td className="px-4 py-3 text-gray-600 dark:text-gray-400 whitespace-pre-wrap">{tc.steps}</td>
                <td className="px-4 py-3 text-gray-600 dark:text-gray-400">{tc.expected_result}</td>
                <td className="px-4 py-3">
                  <StatusBadge status={tc.status} />
                </td>
                <td className="px-4 py-3 text-gray-500 dark:text-gray-500 italic text-xs">
                  {tc.reason || '—'}
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-1">
                    <button
                      onClick={() => onStatusChange(tc.id, 'pass')}
                      className={`px-2 py-1 text-xs rounded font-medium transition-colors ${
                        tc.status === 'pass'
                          ? 'bg-green-600 text-white'
                          : 'bg-green-50 dark:bg-green-950 text-green-700 dark:text-green-400 hover:bg-green-100 dark:hover:bg-green-900 border border-green-200 dark:border-green-800'
                      }`}
                    >
                      Pass
                    </button>
                    <button
                      onClick={() => onStatusChange(tc.id, 'fail')}
                      className={`px-2 py-1 text-xs rounded font-medium transition-colors ${
                        tc.status === 'fail'
                          ? 'bg-red-600 text-white'
                          : 'bg-red-50 dark:bg-red-950 text-red-700 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900 border border-red-200 dark:border-red-800'
                      }`}
                    >
                      Fail
                    </button>
                    <button
                      onClick={() => onStatusChange(tc.id, 'blocked')}
                      className={`px-2 py-1 text-xs rounded font-medium transition-colors ${
                        tc.status === 'blocked'
                          ? 'bg-yellow-500 text-white'
                          : 'bg-yellow-50 dark:bg-yellow-950 text-yellow-700 dark:text-yellow-400 hover:bg-yellow-100 dark:hover:bg-yellow-900 border border-yellow-200 dark:border-yellow-800'
                      }`}
                    >
                      Blocked
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
