const docx = require('docx');
const fs = require('fs');
const path = require('path');
const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, BorderStyle, ShadingType, ImageRun } = docx;

async function testParts() {
  // Test A: Table with shading
  const table1 = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      new TableRow({
        children: [
          new TableCell({
            shading: { type: ShadingType.CLEAR, fill: "1E3A8A" },
            children: [new Paragraph("Header 1")]
          }),
          new TableCell({
            shading: { type: ShadingType.CLEAR, fill: "1E3A8A" },
            children: [new Paragraph("Header 2")]
          })
        ]
      }),
      new TableRow({
        children: [
          new TableCell({
            shading: { type: ShadingType.CLEAR, fill: "F3F4F6" },
            children: [new Paragraph("Cell 1")]
          }),
          new TableCell({
            children: [new Paragraph("Cell 2")]
          })
        ]
      })
    ]
  });

  const docTable = new Document({
    sections: [{ children: [new Paragraph("Table Test"), table1] }]
  });
  fs.writeFileSync(path.join(__dirname, 'test_table.docx'), await Packer.toBuffer(docTable));

  // Test B: Image
  const imgPath = path.join(__dirname, '..', 'SubmitBridge_Documentation_Data', '15_Screenshots', '01_Register.png');
  const imgData = fs.readFileSync(imgPath);
  const docImg = new Document({
    sections: [{
      children: [
        new Paragraph("Image Test"),
        new Paragraph({
          children: [
            new ImageRun({
              data: imgData,
              transformation: { width: 520, height: 300 }
            })
          ]
        })
      ]
    }]
  });
  fs.writeFileSync(path.join(__dirname, 'test_img.docx'), await Packer.toBuffer(docImg));
}

testParts().then(() => console.log("Generated test_table.docx and test_img.docx"));
