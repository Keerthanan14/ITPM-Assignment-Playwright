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
const positiveResults = [];

// Positive Functional Test Cases 
const positiveTestCases = [
  { id: 'Pos_Fun_0001', input: 'naan veetukku pokavila', expertOutput: 'நான் வீட்டுக்கு போகவில்லை' },
  { id: 'Pos_Fun_0002', input: 'avanukku sapadu vendum', expertOutput: 'அவனுக்கு சாப்பாடு வேண்டும்' },
  { id: 'Pos_Fun_0003', input: 'naan veetukku pokavila ennenil mazhai peikirathu', expertOutput: 'நான் வீட்டுக்கு போகவில்லை ஏன்னெனில் மழை பெய்கிறது' },
  { id: 'Pos_Fun_0004', input: 'avan vanthal naan varuven', expertOutput: 'அவன் வந்தால் நான் வருவேன்' },
  { id: 'Pos_Fun_0005', input: 'appa eppdi irukirar?', expertOutput: 'அப்பா எப்படி இருக்கிறார்?' },
  { id: 'Pos_Fun_0006', input: 'ankei nillu', expertOutput: 'அங்கேய் நில்லு' },
  { id: 'Pos_Fun_0007', input: 'maran thann athai seithaan', expertOutput: 'மாறன் தான் அதை செய்தான்' },
  { id: 'Pos_Fun_0008', input: 'keerthi ithai seivan', expertOutput: 'கீர்த்தி இதை செய்வான்' },
  { id: 'Pos_Fun_0009', input: 'konjam uthavi seyvirgalaa?', expertOutput: 'கொஞ்சம் உதவி செய்வீர்களா?' },
  { id: 'Pos_Fun_0010', input: 'naan niththira kollappogiren', expertOutput: 'நான் நித்திரை கொள்ளப்போகிறேன்' },
  { id: 'Pos_Fun_0011', input: 'methuvaka vaa', expertOutput: 'மெதுவாக வா' },
  { id: 'Pos_Fun_0012', input: 'naan nalakku poven', expertOutput: 'நான் நாளைக்கு போவேன்' },
  { id: 'Pos_Fun_0013', input: 'naangal pokamadom', expertOutput: 'நாங்கள் போகமாடோம்' },
  { id: 'Pos_Fun_0014', input: 'romba romba sandhoshama naan iruken', expertOutput: 'ரொம்ப ரொம்ப சந்தோஷமா நான் இருக்கேன்' },
  { id: 'Pos_Fun_0015', input: 'purinjuthu naan paaththukolluren', expertOutput: 'புரிஞ்சுது நான் பாத்துகொள்ளுறேன்' },
  { id: 'Pos_Fun_0016', input: 'vanakkam    en   peyar kumar', expertOutput: 'வணக்கம்    என்   பெயர் குமார்' },
  { id: 'Pos_Fun_0017', input: 'naan padam paarka nalaikku pokiren yarum vaaringala?', expertOutput: 'நான் படம் பார்க்க நாளைக்கு போகிறேன் யாரும் வாரீங்களா?' },
  { id: 'Pos_Fun_0018', input: 'naanum unnoda nadanthu vara virumbukiren nee pora idathukku', expertOutput: 'நானும் உன்னோட நடந்து வர விரும்புகிறேன் நீ போற இடத்துக்கு' },
  { id: 'Pos_Fun_0019', input: 'Eppadi Sugam? romba naal aachu paathu', expertOutput: 'எப்படி சுகம்? ரொம்ப நாள் ஆச்சு பாத்து' },
  { id: 'Pos_Fun_0020', input: 'Kaalai vanakkam, nallaa thoongineengala?', expertOutput: 'காலை வணக்கம், நல்லா தூங்கினீங்களா?' },
  { id: 'Pos_Fun_0021', input: 'suriyan kilakl uthikkum merkil maraindhu pogum', expertOutput: 'சூரியன் கிழக்கில் உதிக்கும் மேற்கில் மறைந்து போகும்' },
  { id: 'Pos_Fun_0022', input: 'viduda machan ellam pathukalam', expertOutput: 'விடுடா மச்சான் எல்லாம் பாத்துக்கலாம்' },
  { id: 'Pos_Fun_0023', input: 'bayapadaadha, naan irukken unkku', expertOutput: 'பயப்படாத, நான் இருக்கேன் உனக்கு' },
  {
  id: 'Pos_Fun_0024',
  input: 'naan romba naalaaga indha vishayatha patri yosichchitu irundhen\nenna seiyanumunu  epdi nadakkanumunu pala vishayam manasukkulla odittu irundhuchu\n\novvoru naalum ithai patriye ninaichchitu irundhen aana sariyana mudivu edukka mudiyala\n\nkadaisila romba yosichchu porumaiyaa sindhichchu oru thelivaana mudivukku vandhen appo manasu romba nimmadhi adainjuthu',
  expertOutput: 'நான் ரொம்ப நாளாக இந்த விஷயத்தை பற்றி யோசிச்சிட்டு இருந்தேன்\nஎன்ன செய்யனுமுனு  எப்படி நடக்கனுமுனு பல விஷயம் மனசுக்குள்ள ஓடிட்டு இருந்துச்சு\n\nஒவ்வொரு நாளும் இதை பற்றியே நினைச்சிட்டு இருந்தேன் ஆனா சரியான முடிவு எடுக்க முடியல\n\nகடைசில ரொம்ப யோசிச்சு பொறுமையா சிந்திச்சு ஒரு தெளிவான முடிவுக்கு வந்தேன் அப்போ மனசு ரொம்ப நிம்மதி அடைஞ்சுது'
  },
];

// Single test that runs all positive test cases
test.describe.serial('Positive Tests', () => {
  let sharedPage;
  let inputField;

  test.beforeAll(async ({ browser }) => {
    // Clear testReport.md file
    const outputFile = path.join(__dirname, '..', 'testReport.md');
    fs.writeFileSync(outputFile, '# Test Execution Report\n\n## Positive Functional Tests\n\n', 'utf8');
    
    // Create one page and reuse it for all tests
    sharedPage = await browser.newPage();
    await sharedPage.goto('https://tamil.changathi.com/', { waitUntil: 'load', timeout: 60000 });
    inputField = sharedPage.locator('textarea').first();
    await inputField.waitFor({ state: 'visible', timeout: 15000 });
    
    process.stdout.write('\n========================================\n');
    process.stdout.write('   POSITIVE FUNCTIONAL TESTS\n');
    process.stdout.write('========================================\n\n');
  });

  positiveTestCases.forEach((testCase) => {
    test(`${testCase.id}: ${testCase.input}`, async () => {
      let actualOutput = '';
      let result = 'FAIL';
      
      try {
        // Clear the textarea
        await inputField.clear();
        await sharedPage.waitForTimeout(50);
        
        // Type the input with delay to trigger real-time conversion
        await inputField.type(testCase.input, { delay: 20 });
        
        // Press space to trigger conversion of the last word
        await inputField.press('Space');
        
        // Wait for conversion to complete (longer for Pos_Fun_0024 with multi-line input)
        const waitTime = testCase.id === 'Pos_Fun_0024' ? 2000 : 500;
        await sharedPage.waitForTimeout(waitTime);
        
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
      
      // WRITE TO FILE IMMEDIATELY - before any assertions
      appendToOutputReport(
        testCase.id,
        testCase.input,
        testCase.expertOutput,
        actualOutput,
        result
      );
      
      // Store result for summary
      positiveResults.push({ id: testCase.id, result });
      
      // Show clean output
      process.stdout.write(`${testCase.id.padEnd(15)} ${result}\n`);
    });
  });
  
  test.afterAll(async () => {
    process.stdout.write('\n========================================\n');
    const passCount = positiveResults.filter(r => r.result === 'PASS').length;
    const failCount = positiveResults.filter(r => r.result === 'FAIL').length;
    process.stdout.write(`Total: ${positiveResults.length} | Pass: ${passCount} | Fail: ${failCount}\n`);
    process.stdout.write('========================================\n\n');
  });
});
