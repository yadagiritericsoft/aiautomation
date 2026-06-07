'use client';

import { useState, useEffect, useCallback } from 'react';
import TestInputForm from '@/components/TestInputForm';
import TestCaseTable, { TestCase } from '@/components/TestCaseTable';
import RunSummary from '@/components/RunSummary';
import DarkModeToggle from '@/components/DarkModeToggle';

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
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors duration-200">
      <header className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-lg font-bold text-gray-900 dark:text-white tracking-tight">QA Test Case Manager</h1>
            <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">aiautomation — no external API required</p>
          </div>
          <div className="flex items-center gap-3">
            <DarkModeToggle />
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
                  className="px-4 py-2 bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 text-sm font-medium rounded-md border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {clearing ? 'Clearing…' : 'Clear All'}
                </button>
              </>
            )}
            <button className="px-4 py-2 bg-violet-600 text-white text-sm font-medium rounded-md hover:bg-violet-700 transition-colors flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
              AI Analysis
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8 space-y-6">
        <TestInputForm onParsed={fetchTestCases} />

        {testCases.length > 0 && (
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wide">
              Test Cases
              <span className="ml-2 text-gray-400 dark:text-gray-500 font-normal normal-case">({testCases.length})</span>
            </h2>
          </div>
        )}

        <TestCaseTable testCases={testCases} onStatusChange={handleStatusChange} />

        <RunSummary testCases={testCases} />
      </main>
    </div>
  );
}
