export interface SimulationResult {
  status: 'pass' | 'fail';
  reason: string;
}

export function simulateExecution(testCase: {
  title: string;
  steps: string;
  expected_result: string;
}): SimulationResult {
  const text = `${testCase.title} ${testCase.steps} ${testCase.expected_result}`.toLowerCase();

  if (text.includes('invalid') || text.includes('wrong') || text.includes('incorrect')) {
    return { status: 'fail', reason: 'Test involves invalid input — failure path detected in keywords.' };
  }
  if (text.includes('exception') || text.includes('crash') || text.includes('500')) {
    return { status: 'fail', reason: 'Test expects a system error or crash — simulated as failing.' };
  }
  if (text.includes('empty') || text.includes('null') || text.includes('missing')) {
    return { status: 'fail', reason: 'Test involves empty or missing data — edge case flagged as failing.' };
  }
  if (text.includes('error message') || text.includes('should fail') || text.includes('not allowed')) {
    return { status: 'fail', reason: 'Test expects an error message or restricted action — failure simulated.' };
  }
  if (text.includes('unauthorized') || text.includes('forbidden') || text.includes('denied')) {
    return { status: 'fail', reason: 'Test involves an authorization failure — access denied scenario detected.' };
  }
  if (text.includes('timeout') || text.includes('slow') || text.includes('not respond')) {
    return { status: 'fail', reason: 'Test involves a timeout or unresponsive system — performance failure simulated.' };
  }
  if (text.includes('valid') || text.includes('success') || text.includes('correct')) {
    return { status: 'pass', reason: 'Test follows the happy path with valid data — expected to pass.' };
  }
  if (text.includes('login') || text.includes('submit') || text.includes('save') || text.includes('click')) {
    return { status: 'pass', reason: 'Standard UI interaction — passes under normal conditions.' };
  }
  if (text.includes('redirect') || text.includes('navigate') || text.includes('dashboard')) {
    return { status: 'pass', reason: 'Navigation flow detected — expected to complete successfully.' };
  }
  if (text.includes('display') || text.includes('show') || text.includes('visible') || text.includes('render')) {
    return { status: 'pass', reason: 'UI rendering test — element expected to be visible and pass.' };
  }

  return { status: 'pass', reason: 'No failure indicators detected — assumed to pass under default conditions.' };
}
