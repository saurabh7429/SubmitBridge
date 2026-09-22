const docx = require('docx');
const fs = require('fs');
const path = require('path');

const testPath = path.resolve(__dirname, 'test_output.docx');

// Let's re-run the generator into test_output.docx and test opening it with Word!
const { Document, Packer, Paragraph, TextRun } = docx;

const doc = new Document({
  sections: [{
    children: [
      new Paragraph({
        children: [
          new TextRun("Hello World! This is a test document.")
        ]
      })
    ]
  }]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync(testPath, buffer);
  console.log("Wrote test_output.docx to", testPath);
});
