export interface ParsedTestCase {
  title: string;
  steps: string;
  expected_result: string;
}

export function parseTestCases(input: string): ParsedTestCase[] {
  const results: ParsedTestCase[] = [];

  // Split on blank lines or on "Test:" that appears after content
  const blocks = input.split(/\n\s*\n/);

  for (const block of blocks) {
    if (!block.trim()) continue;

    const titleMatch = block.match(/Test:\s*(.+)/i);
    const stepsMatch = block.match(/Steps:\s*([\s\S]+?)(?=Expected Result:|$)/i);
    const expectedMatch = block.match(/Expected Result:\s*([\s\S]+?)(?=Test:|$)/i);

    const title = titleMatch ? titleMatch[1].trim() : '';
    const steps = stepsMatch ? stepsMatch[1].trim() : '';
    const expected_result = expectedMatch ? expectedMatch[1].trim() : '';

    if (title && steps && expected_result) {
      results.push({ title, steps, expected_result });
    }
  }

  // Fallback: try single-block with all three keywords
  if (results.length === 0) {
    const segments = input.split(/(?=Test:\s)/i).filter((s) => s.trim());
    for (const seg of segments) {
      const titleMatch = seg.match(/Test:\s*(.+)/i);
      const stepsMatch = seg.match(/Steps:\s*([\s\S]+?)(?=Expected Result:|$)/i);
      const expectedMatch = seg.match(/Expected Result:\s*([\s\S]+)/i);

      const title = titleMatch ? titleMatch[1].trim() : '';
      const steps = stepsMatch ? stepsMatch[1].trim() : '';
      const expected_result = expectedMatch ? expectedMatch[1].trim() : '';

      if (title && steps && expected_result) {
        results.push({ title, steps, expected_result });
      }
    }
  }

  return results;
}
