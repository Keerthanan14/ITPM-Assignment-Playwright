const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

// Helper function to append test result to testReport.md
function appendToOutputReport(testId, input, expertOutput, actualOutput, result) {
  const outputFile = path.join(__dirname, '..', 'testReport.md');

  const testBlock = `
**Test ID:** ${testId}

**Input:** ${input}

**Expert Output:** ${expertOutput}

**Output:** ${actualOutput}

**Result:** ${result}

---

`;

  fs.appendFileSync(outputFile, testBlock, 'utf8');
}

// Store results for summary
const negativeResults = []

// Negative Functional Test Cases
const negativeTestCases = [
  { id: 'Neg_Fun_0001', input: 'ID irukkaa unnadaa? NIC number correct aa paaththiya?', expertOutput: 'ID இருக்கா உன்னடா? NIC number correct ஆ பாத்தியா?' },
  { id: 'Neg_Fun_0002', input: 'naan indru office poy velai mudichittu saayankaalam friends santhikaponan', expertOutput: 'நான் இன்று office போய் வேலை முடிச்சிட்டு சாயங்காலம் friends சந்திக்கபோனான்' },
  { id: 'Neg_Fun_0003', input: 'kajan enakku RS.5000 kadanaka thanthan', expertOutput: 'கஜன் எனக்கு RS.5000 கடனாக தந்தான்' },
  { id: 'Neg_Fun_0004', input: 'naan Colombo poka vendum', expertOutput: 'நான் Colombo போக வேண்டும்' },
  { id: 'Neg_Fun_0005', input: 'enaku 5 pensil venum', expertOutput: 'எனக்கு 5 பென்சில் வேணும் ' },
  { id: 'Neg_Fun_0006', input: 'naan indru kadakku poy thinks vendikondu vanthen', expertOutput: 'நான் இன்று கடைக்கு போய் thinks வேண்டிக்கொண்டு வந்தேன்' },
  { id: 'Neg_Fun_0007', input: 'nee kaalaiyil saapadu saapidaama seekiram velila kelambi ponaal udambu romba weak aagidum, athanaala konjam nerathil saapittu appuram pogalaam nu appa unku solla sonnar', expertOutput: 'நீ காலையில் சாப்பாடு சாப்பிடாம சீக்கிரம் வெளில கெளம்பி போனால்  உடம்பு ரொம்ப weak ஆகிடும், அதனால  கொஞ்சம்  நேரத்தில  சாப்பிட்டு  அப்புறம்  போகலாம் னு அப்பா உனக்கு சொல்ல சொன்னார்' },
  { id: 'Neg_Fun_0008', input: 'indru kaalai 10.00 mani mudhal 11.30 mani varai naan veettil irundhaal pothuma?, andha nerathula konjam uthavi seithaal sarithne', expertOutput: 'இன்று  காலை 10.00 மணி முதல் 11.30 மணி வரை  நான் வீட்டில் இருந்தால்  போதுமா?, அந்த நேரத்துல கொஞ்சம் உதவி செய்தால் சரிதனே' },
  { id: 'Neg_Fun_0009', input: 'nee innum 30 nimidathikul vandhaal naangal ellarum sernthu pokalam', expertOutput: 'நீ  இன்னும் 30 நிமிடத்திற்குள் வந்தால் நாங்கள் எல்லாரும் சேர்ந்து போகலாம்' },
  { id: 'Neg_Fun_0010', input: 'nee konjam seekiram reply pannuvaaya, romba mukkiyamana vishayam naan sollanum', expertOutput: 'நீ கொஞ்சம் சீக்கிரம் reply பண்ணுவாயா, ரொம்ப முக்கியமான விஷயம் நான் சொல்லனும்' },
]; 

// Single test that runs all negative test cases
test.describe.serial('Negative Tests', () => {
  let sharedPage;
  let inputField;

  test.beforeAll(async ({ browser }) => {
    // Append negative test section to testReport.md
    const outputFile = path.join(__dirname, '..', 'testReport.md');
    fs.appendFileSync(outputFile, '\n## Negative Functional Tests\n\n', 'utf8');
    
    // Reuse existing page from positive tests if available
    const existingContext = browser.contexts()[0];
    if (existingContext && existingContext.pages().length > 0) {
      sharedPage = existingContext.pages()[0];
      inputField = sharedPage.locator('textarea').first();
    } else {
      // Create new page only if no existing page found
      sharedPage = await browser.newPage();
      await sharedPage.goto('https://tamil.changathi.com/', { waitUntil: 'load', timeout: 60000 });
      inputField = sharedPage.locator('textarea').first();
      await inputField.waitFor({ state: 'visible', timeout: 15000 });
    }
    
    process.stdout.write('\n========================================\n');
    process.stdout.write('   NEGATIVE FUNCTIONAL TESTS\n');
    process.stdout.write('========================================\n\n');
  });

  test.afterAll(async () => {
    await sharedPage.close();
  });

  negativeTestCases.forEach((testCase) => {
    test(`${testCase.id}: ${testCase.input.substring(0, 50)}`, async () => {
      let actualOutput = '';
      let result = 'FAIL';
      
      try {
        // Clear the textarea
        await inputField.clear();
        await sharedPage.waitForTimeout(50);
        
        // Type the input with delay to trigger real-time conversion
        if (testCase.input.length > 0) {
          await inputField.type(testCase.input, { delay: 20 });
        }
        
        // Press space to trigger conversion of the last word
        await inputField.press('Space');
        
        // Wait for conversion to complete
        await sharedPage.waitForTimeout(500);
        
        // Remove the trailing space using backspace
        await inputField.press('Backspace');
        await sharedPage.waitForTimeout(100);
        
        // Capture the output
        actualOutput = await inputField.inputValue();
        
        // Compare with expert output
        result = actualOutput === testCase.expertOutput ? 'PASS' : 'FAIL';
        
      } catch (error) {
        // If test fails, record error
        actualOutput = `ERROR: ${error.message}`;
        result = 'FAIL';
      }
      
      // WRITE TO FILE IMMEDIATELY - before any logging
      appendToOutputReport(
        testCase.id,
        testCase.input,
        testCase.expertOutput,
        actualOutput,
        result
      );
      
      // Store result for summary
      negativeResults.push({ id: testCase.id, result });
      
      // Show clean output
      process.stdout.write(`${testCase.id.padEnd(15)} ${result}\n`);
    });
  });
  
  test.afterAll(async () => {
    process.stdout.write('\n========================================\n');
    const passCount = negativeResults.filter(r => r.result === 'PASS').length;
    const failCount = negativeResults.filter(r => r.result === 'FAIL').length;
    process.stdout.write(`Total: ${negativeResults.length} | Pass: ${passCount} | Fail: ${failCount}\n`);
    process.stdout.write('========================================\n\n');
  });
});
