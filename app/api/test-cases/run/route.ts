import { NextResponse } from 'next/server';
import { getDb, TestCase } from '@/lib/db';
import { simulateExecution } from '@/lib/simulator';

export async function POST() {
  try {
    const db = getDb();
    const rows = db.prepare('SELECT * FROM test_cases').all() as TestCase[];

    const update = db.prepare('UPDATE test_cases SET status = ?, reason = ? WHERE id = ?');
    const runAll = db.transaction((cases: TestCase[]) => {
      for (const tc of cases) {
        const result = simulateExecution({
          title: tc.title,
          steps: tc.steps,
          expected_result: tc.expected_result,
        });
        update.run(result.status, result.reason, tc.id);
      }
    });
    runAll(rows);

    return NextResponse.json({ executed: rows.length });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'Failed to execute tests' }, { status: 500 });
  }
}
