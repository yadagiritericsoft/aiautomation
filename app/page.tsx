'use client';

import { useState, useEffect, useCallback } from 'react';
import TestInputForm from '@/components/TestInputForm';
import TestCaseTable, { TestCase } from '@/components/TestCaseTable';
import RunSummary from '@/components/RunSummary';

export default function Home() {
  const [testCases, setTestCases] = useState<TestCase[]>([]);
  const [executing, setExecuting] = useState(false);
  const [clearing, setClearing] = useState(false);

  const fetchTestCases = useCallback(async () => {
    const res = await fetch('/api/test-cases');
    if (res.ok) {
      const data = await res.json();
      setTestCases(data);
    }
  }, []);

  useEffect(() => {
    fetchTestCases();
  }, [fetchTestCases]);

  async function handleStatusChange(id: number, status: 'pass' | 'fail' | 'blocked') {
    await fetch(`/api/test-cases/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    await fetchTestCases();
  }

  async function handleExecuteAll() {
    setExecuting(true);
    try {
      await fetch('/api/test-cases/run', { method: 'POST' });
      await fetchTestCases();
    } finally {
      setExecuting(false);
    }
  }

  async function handleClearAll() {
    if (!confirm('Clear all test cases? This cannot be undone.')) return;
    setClearing(true);
    try {
      await fetch('/api/test-cases', { method: 'DELETE' });
      await fetchTestCases();
    } finally {
      setClearing(false);
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-lg font-bold text-gray-900 tracking-tight">QA Test Case Manager</h1>
            <p className="text-xs text-gray-400 mt-0.5">aiautomation — no external API required</p>
          </div>
          <div className="flex gap-2">
            {testCases.length > 0 && (
              <>
                <button
                  onClick={handleExecuteAll}
                  disabled={executing}
                  className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-md hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {executing ? 'Executing…' : 'Execute All'}
                </button>
                <button
                  onClick={handleClearAll}
                  disabled={clearing}
                  className="px-4 py-2 bg-white text-gray-600 text-sm font-medium rounded-md border border-gray-200 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {clearing ? 'Clearing…' : 'Clear All'}
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8 space-y-6">
        <TestInputForm onParsed={fetchTestCases} />

        {testCases.length > 0 && (
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
              Test Cases
              <span className="ml-2 text-gray-400 font-normal normal-case">({testCases.length})</span>
            </h2>
          </div>
        )}

        <TestCaseTable testCases={testCases} onStatusChange={handleStatusChange} />

        <RunSummary testCases={testCases} />
      </main>
    </div>
  );
}
