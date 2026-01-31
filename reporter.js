class CustomReporter {
  onBegin(config, suite) {
    // Silent - no output
  }

  onStdOut(chunk, test, result) {
    // Pass through stdout from tests
    process.stdout.write(chunk);
  }

  onStdErr(chunk, test, result) {
    // Pass through stderr from tests
    process.stderr.write(chunk);
  }

  onTestBegin(test) {
    // Silent - no output
  }

  onTestEnd(test, result) {
    // Silent - no output
  }

  onEnd(result) {
    // Only show final summary
    const duration = (result.duration / 60000).toFixed(1);
    process.stdout.write(`\n  ✓ All tests completed (${duration}m)\n\n`);
  }
}

module.exports = CustomReporter;
