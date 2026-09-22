const docx = require('docx');
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const { docChildren } = require('./generate_college_report.js');
console.log(`Loaded ${docChildren.length} elements in docChildren.`);

async function testCount(n) {
  const { Document, Packer } = docx;
  const doc = new Document({
    sections: [{
      children: docChildren.slice(0, n)
    }]
  });
  const buf = await Packer.toBuffer(doc);
  const testFile = path.join(__dirname, 'temp_test.docx');
  fs.writeFileSync(testFile, buf);
  
  try {
    const res = execSync(`powershell -ExecutionPolicy Bypass -File scratch/verify_any.ps1 "scratch/temp_test.docx"`).toString();
    if (res.includes("SUCCESS")) {
      return true;
    } else {
      return false;
    }
  } catch (e) {
    return false;
  }
}

async function binarySearch() {
  console.log("Testing 1 element...");
  if (!await testCount(1)) {
    console.log("Failed on first element!");
    return;
  }
  
  let low = 1;
  let high = docChildren.length;
  let lastGood = 1;

  while (low <= high) {
    let mid = Math.floor((low + high) / 2);
    console.log(`Testing slice [0, ${mid}]...`);
    const ok = await testCount(mid);
    if (ok) {
      lastGood = mid;
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }
  console.log(`\nLast working count: ${lastGood} of ${docChildren.length}`);
  console.log(`First failing index is ${lastGood}`);
  console.log("Culprit element:", docChildren[lastGood]);
}

binarySearch();
