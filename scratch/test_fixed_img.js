const docx = require('docx');
const fs = require('fs');
const path = require('path');
const { Document, Packer, Paragraph, ImageRun } = docx;

async function testFixedImage() {
  const imgPath = path.join(__dirname, '..', 'SubmitBridge_Documentation_Data', '15_Screenshots', '01_Register.png');
  const imgData = fs.readFileSync(imgPath);
  const docImg = new Document({
    sections: [{
      children: [
        new Paragraph("Image Test with type: 'png'"),
        new Paragraph({
          children: [
            new ImageRun({
              data: imgData,
              transformation: { width: 520, height: 300 },
              type: "png"
            })
          ]
        })
      ]
    }]
  });
  fs.writeFileSync(path.join(__dirname, 'test_img_fixed.docx'), await Packer.toBuffer(docImg));
}

testFixedImage().then(() => console.log("Generated test_img_fixed.docx"));
