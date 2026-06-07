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
      <div className="bg-white border border-gray-200 rounded-lg p-10 text-center text-gray-400 text-sm">
        No test cases yet. Paste some above and click Parse &amp; Save.
      </div>
    );
  }

  return (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-4 py-3 font-semibold text-gray-600 w-6">#</th>
              <th className="px-4 py-3 font-semibold text-gray-600 w-48">Title</th>
              <th className="px-4 py-3 font-semibold text-gray-600">Steps</th>
              <th className="px-4 py-3 font-semibold text-gray-600 w-48">Expected Result</th>
              <th className="px-4 py-3 font-semibold text-gray-600 w-28">Status</th>
              <th className="px-4 py-3 font-semibold text-gray-600">Reason</th>
              <th className="px-4 py-3 font-semibold text-gray-600 w-44">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {testCases.map((tc, idx) => (
              <tr key={tc.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3 text-gray-400">{idx + 1}</td>
                <td className="px-4 py-3 font-medium text-gray-800">{tc.title}</td>
                <td className="px-4 py-3 text-gray-600 whitespace-pre-wrap">{tc.steps}</td>
                <td className="px-4 py-3 text-gray-600">{tc.expected_result}</td>
                <td className="px-4 py-3">
                  <StatusBadge status={tc.status} />
                </td>
                <td className="px-4 py-3 text-gray-500 italic text-xs">
                  {tc.reason || '—'}
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-1">
                    <button
                      onClick={() => onStatusChange(tc.id, 'pass')}
                      className={`px-2 py-1 text-xs rounded font-medium transition-colors ${
                        tc.status === 'pass'
                          ? 'bg-green-600 text-white'
                          : 'bg-green-50 text-green-700 hover:bg-green-100 border border-green-200'
                      }`}
                    >
                      Pass
                    </button>
                    <button
                      onClick={() => onStatusChange(tc.id, 'fail')}
                      className={`px-2 py-1 text-xs rounded font-medium transition-colors ${
                        tc.status === 'fail'
                          ? 'bg-red-600 text-white'
                          : 'bg-red-50 text-red-700 hover:bg-red-100 border border-red-200'
                      }`}
                    >
                      Fail
                    </button>
                    <button
                      onClick={() => onStatusChange(tc.id, 'blocked')}
                      className={`px-2 py-1 text-xs rounded font-medium transition-colors ${
                        tc.status === 'blocked'
                          ? 'bg-yellow-500 text-white'
                          : 'bg-yellow-50 text-yellow-700 hover:bg-yellow-100 border border-yellow-200'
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
