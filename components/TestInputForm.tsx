'use client';

import { useState } from 'react';

interface Props {
  onParsed: () => void;
}

const PLACEHOLDER = `Test: Login with valid credentials
Steps: 1. Open login page 2. Enter valid username and password 3. Click Login
Expected Result: User is redirected to the dashboard

Test: Login with invalid password
Steps: 1. Open login page 2. Enter valid username but wrong password 3. Click Login
Expected Result: Error message is displayed`;

export default function TestInputForm({ onParsed }: Props) {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit() {
    if (!text.trim()) return;
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/test-cases', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rawText: text }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Failed to parse test cases.');
      } else {
        setText('');
        onParsed();
      }
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg p-6 transition-colors duration-200">
      <h2 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 uppercase tracking-wide">
        Paste Test Cases
      </h2>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder={PLACEHOLDER}
        rows={8}
        className="w-full text-sm font-mono border border-gray-200 dark:border-gray-700 rounded-md p-3 resize-y focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800 dark:text-gray-200 bg-gray-50 dark:bg-gray-800 placeholder-gray-400 dark:placeholder-gray-600 transition-colors duration-200"
      />
      {error && <p className="mt-2 text-sm text-red-600 dark:text-red-400">{error}</p>}
      <div className="mt-3 flex items-center gap-3">
        <button
          onClick={handleSubmit}
          disabled={loading || !text.trim()}
          className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {loading ? 'Parsing…' : 'Parse & Save'}
        </button>
        <p className="text-xs text-gray-400 dark:text-gray-500">
          Use <code className="bg-gray-100 dark:bg-gray-800 dark:text-gray-300 px-1 rounded">Test:</code>,{' '}
          <code className="bg-gray-100 dark:bg-gray-800 dark:text-gray-300 px-1 rounded">Steps:</code>,{' '}
          <code className="bg-gray-100 dark:bg-gray-800 dark:text-gray-300 px-1 rounded">Expected Result:</code> keywords
        </p>
      </div>
    </div>
  );
}
