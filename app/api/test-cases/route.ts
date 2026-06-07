import { NextRequest, NextResponse } from 'next/server';
import { getDb, TestCase } from '@/lib/db';
import { parseTestCases } from '@/lib/parser';

export async function GET() {
  try {
    const db = getDb();
    const rows = db.prepare('SELECT * FROM test_cases ORDER BY created_at DESC').all() as TestCase[];
    return NextResponse.json(rows);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'Failed to fetch test cases' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const { rawText } = await req.json();
    if (!rawText || typeof rawText !== 'string') {
      return NextResponse.json({ error: 'rawText is required' }, { status: 400 });
    }

    const parsed = parseTestCases(rawText);
    if (parsed.length === 0) {
      return NextResponse.json({ error: 'No valid test cases found. Use Test:, Steps:, Expected Result: keywords.' }, { status: 400 });
    }

    const db = getDb();
    const insert = db.prepare(
      'INSERT INTO test_cases (title, steps, expected_result, status, reason) VALUES (?, ?, ?, ?, ?)'
    );
    const insertMany = db.transaction((cases: typeof parsed) => {
      for (const tc of cases) {
        insert.run(tc.title, tc.steps, tc.expected_result, 'pending', null);
      }
    });
    insertMany(parsed);

    return NextResponse.json({ inserted: parsed.length });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'Failed to save test cases' }, { status: 500 });
  }
}

export async function DELETE() {
  try {
    const db = getDb();
    db.prepare('DELETE FROM test_cases').run();
    return NextResponse.json({ deleted: true });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'Failed to delete test cases' }, { status: 500 });
  }
}
