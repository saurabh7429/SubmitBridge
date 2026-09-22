const docx = require('docx');
const fs = require('fs');
const path = require('path');
const { Document, Packer, Paragraph, TextRun, Header, Footer, PageNumber, AlignmentType } = docx;

// Test 1: Header / Footer with PageNumber
async function testHeaderFooter() {
  const doc = new Document({
    sections: [{
      headers: {
        default: new Header({
          children: [
            new Paragraph({
              text: "Header test"
            })
          ]
        })
      },
      footers: {
        default: new Footer({
          children: [
            new Paragraph({
              alignment: AlignmentType.RIGHT,
              children: [
                new TextRun({ text: "Page " }),
                new TextRun({ children: [PageNumber.CURRENT] }),
                new TextRun({ text: " of " }),
                new TextRun({ children: [PageNumber.TOTAL_PAGES] })
              ]
            })
          ]
        })
      },
      children: [new Paragraph("Test body")]
    }]
  });
  const buf = await Packer.toBuffer(doc);
  fs.writeFileSync(path.join(__dirname, 'test_hf.docx'), buf);
}

testHeaderFooter().then(() => console.log("Generated test_hf.docx"));
