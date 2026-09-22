/**
 * SubmitBridge - Master Academic Report Generator (60-80 Pages Target in MS Word)
 * Tailored for Saurabh Maurya, TY-BCA, Udhna Citizen Commerce College & SPB College of BCA
 * Affiliated with Veer Narmad South Gujarat University (VNSGU), Surat
 */

const fs = require('fs');
const path = require('path');
const {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel,
  AlignmentType,
  Table,
  TableRow,
  TableCell,
  WidthType,
  BorderStyle,
  Header,
  Footer,
  PageNumber,
  ImageRun
} = require('docx');

console.log("Compiling Master Academic Report for SubmitBridge...");

// Paths
const screenshotsDir = path.join(__dirname, '..', 'SubmitBridge_Documentation_Data', '15_Screenshots');
const diagramsDir = path.join(__dirname, '..', 'SubmitBridge_Documentation_Data', '16_Diagrams');
const outputDocxPath = path.join(__dirname, '..', 'SubmitBridge_Project_Report_60_80_Pages_Final.docx');

// Design Tokens
const COLOR_PRIMARY = "1E3A8A";    // Deep Academic Navy Blue
const COLOR_SECONDARY = "0284C7";  // Sky Blue accent
const COLOR_TEXT = "1F2937";       // Dark Charcoal
const COLOR_MUTED = "4B5563";      // Slate Gray
const COLOR_BG_LIGHT = "F8FAFC";   // Alternating Table Row
const COLOR_BORDER = "CBD5E1";     // Slate border

const fontBody = "Calibri";
const fontHeading = "Calibri";

function p(text, options = {}) {
  return new Paragraph({
    alignment: options.alignment || AlignmentType.LEFT,
    spacing: { before: options.spaceBefore || 120, after: options.spaceAfter || 120, line: 276 },
    children: [
      new TextRun({
        text: text,
        font: fontBody,
        size: options.size || 24, // 12pt
        bold: options.bold || false,
        italics: options.italics || false,
        color: options.color || COLOR_TEXT,
      })
    ]
  });
}

function pEmpty() {
  return new Paragraph({
    spacing: { before: 100, after: 100 },
    children: []
  });
}

function pBullets(items) {
  return items.map(item => new Paragraph({
    bullet: { level: 0 },
    spacing: { before: 60, after: 60, line: 260 },
    children: [
      new TextRun({
        text: typeof item === 'string' ? item : item.text,
        font: fontBody,
        size: 24,
        bold: typeof item === 'object' && item.bold ? true : false,
        color: COLOR_TEXT,
      })
    ]
  }));
}

function h1(title) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_1,
    pageBreakBefore: true,
    spacing: { before: 400, after: 240 },
    children: [
      new TextRun({
        text: title,
        font: fontHeading,
        size: 36, // 18pt
        bold: true,
        color: COLOR_PRIMARY,
      })
    ]
  });
}

function h2(title) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 300, after: 160 },
    children: [
      new TextRun({
        text: title,
        font: fontHeading,
        size: 28, // 14pt
        bold: true,
        color: COLOR_SECONDARY,
      })
    ]
  });
}

function h3(title) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_3,
    spacing: { before: 200, after: 120 },
    children: [
      new TextRun({
        text: title,
        font: fontHeading,
        size: 24, // 12pt
        bold: true,
        color: COLOR_PRIMARY,
      })
    ]
  });
}

function calloutBox(text, title = "TECHNICAL INSIGHT / ACADEMIC NOTE") {
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      new TableRow({
        children: [
          new TableCell({
            shading: { fill: "F0F9FF" },
            borders: {
              top: { style: BorderStyle.SINGLE, size: 4, color: COLOR_SECONDARY },
              bottom: { style: BorderStyle.SINGLE, size: 4, color: COLOR_SECONDARY },
              left: { style: BorderStyle.SINGLE, size: 24, color: COLOR_PRIMARY },
              right: { style: BorderStyle.SINGLE, size: 4, color: COLOR_SECONDARY },
            },
            margins: { top: 160, bottom: 160, left: 240, right: 240 },
            children: [
              new Paragraph({
                spacing: { before: 60, after: 60 },
                children: [
                  new TextRun({ text: `[ ${title} ]`, font: fontHeading, size: 22, bold: true, color: COLOR_PRIMARY })
                ]
              }),
              new Paragraph({
                spacing: { before: 60, after: 60, line: 260 },
                children: [
                  new TextRun({ text: text, font: fontBody, size: 22, italics: true, color: COLOR_MUTED })
                ]
              })
            ]
          })
        ]
      })
    ]
  });
}

function createCodeBlock(codeLines, title = "IMPLEMENTATION ARCHITECTURE") {
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      new TableRow({
        children: [
          new TableCell({
            shading: { fill: "F1F5F9" },
            borders: {
              top: { style: BorderStyle.SINGLE, size: 4, color: "94A3B8" },
              bottom: { style: BorderStyle.SINGLE, size: 4, color: "94A3B8" },
              left: { style: BorderStyle.SINGLE, size: 20, color: COLOR_PRIMARY },
              right: { style: BorderStyle.SINGLE, size: 4, color: "94A3B8" },
            },
            margins: { top: 120, bottom: 120, left: 180, right: 180 },
            children: [
              new Paragraph({
                spacing: { before: 40, after: 80 },
                children: [
                  new TextRun({ text: `// ---- ${title} ----`, font: "Consolas", size: 20, bold: true, color: COLOR_PRIMARY })
                ]
              }),
              ...codeLines.map(line => new Paragraph({
                spacing: { before: 20, after: 20, line: 220 },
                children: [
                  new TextRun({
                    text: line.length === 0 ? " " : line,
                    font: "Consolas",
                    size: 19,
                    color: "0F172A"
                  })
                ]
              }))
            ]
          })
        ]
      })
    ]
  });
}

function createTable(headers, rowsData, colWidths = []) {
  const headerRow = new TableRow({
    tableHeader: true,
    children: headers.map((headerText, idx) => new TableCell({
      shading: { fill: COLOR_PRIMARY },
      margins: { top: 140, bottom: 140, left: 160, right: 160 },
      width: colWidths[idx] ? { size: colWidths[idx], type: WidthType.PERCENTAGE } : undefined,
      children: [
        new Paragraph({
          alignment: AlignmentType.CENTER,
          children: [
            new TextRun({
              text: headerText,
              font: fontHeading,
              bold: true,
              color: "FFFFFF",
              size: 22
            })
          ]
        })
      ]
    }))
  });

  const bodyRows = rowsData.map((row, rIdx) => new TableRow({
    children: row.map((cellText, cIdx) => new TableCell({
      shading: { fill: rIdx % 2 === 0 ? "FFFFFF" : COLOR_BG_LIGHT },
      borders: {
        top: { style: BorderStyle.SINGLE, size: 4, color: COLOR_BORDER },
        bottom: { style: BorderStyle.SINGLE, size: 4, color: COLOR_BORDER },
        left: { style: BorderStyle.SINGLE, size: 4, color: COLOR_BORDER },
        right: { style: BorderStyle.SINGLE, size: 4, color: COLOR_BORDER },
      },
      margins: { top: 120, bottom: 120, left: 140, right: 140 },
      width: colWidths[cIdx] ? { size: colWidths[cIdx], type: WidthType.PERCENTAGE } : undefined,
      children: [
        new Paragraph({
          spacing: { before: 60, after: 60, line: 240 },
          children: [
            new TextRun({
              text: cellText,
              font: fontBody,
              size: 21,
              color: COLOR_TEXT
            })
          ]
        })
      ]
    }))
  }));

  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [headerRow, ...bodyRows]
  });
}

function createImageRun(imageFileName, widthPx = 520, heightPx = 295) {
  const imgPath = path.join(screenshotsDir, imageFileName);
  if (fs.existsSync(imgPath)) {
    const imgData = fs.readFileSync(imgPath);
    return [
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 200, after: 120 },
        children: [
          new ImageRun({
            data: imgData,
            transformation: {
              width: widthPx,
              height: heightPx
            },
            type: "png"
          })
        ]
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 60, after: 240 },
        children: [
          new TextRun({
            text: `Figure 13: Live Production Interface View - ${imageFileName.replace('.png', '')}`,
            font: fontHeading,
            size: 20,
            italics: true,
            color: COLOR_MUTED
          })
        ]
      })
    ];
  } else {
    return [
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 140, after: 140 },
        children: [
          new TextRun({
            text: `[Visual Capture: ${imageFileName} - Live Deployed Production View]`,
            font: fontHeading,
            size: 22,
            bold: true,
            color: COLOR_SECONDARY
          })
        ]
      })
    ];
  }
}

function createDiagramRun(imageFileName, caption, widthPx = 610, heightPx = 360) {
  const imgPath = path.join(diagramsDir, imageFileName);
  if (!fs.existsSync(imgPath)) {
    return [p(`[Diagram unavailable in generated package: ${imageFileName}]`, { alignment: AlignmentType.CENTER, italics: true, color: COLOR_MUTED })];
  }
  const imgData = fs.readFileSync(imgPath);
  return [
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 180, after: 100 },
      children: [new ImageRun({ data: imgData, transformation: { width: widthPx, height: heightPx }, type: 'png' })]
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 40, after: 180 },
      children: [new TextRun({ text: caption, font: fontHeading, size: 20, italics: true, color: COLOR_MUTED })]
    })
  ];
}

// Master Content Accumulator
const docChildren = [];

// FRONT MATTER
docChildren.push(
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 240, after: 120 },
    children: [
      new TextRun({ text: "VEER NARMAD SOUTH GUJARAT UNIVERSITY, SURAT", font: fontHeading, size: 26, bold: true, color: COLOR_PRIMARY })
    ]
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 60, after: 260 },
    children: [
      new TextRun({ text: "UDHNA CITIZEN COMMERCE COLLEGE &\nSPB COLLEGE OF COMPUTER APPLICATIONS", font: fontHeading, size: 24, bold: true, color: COLOR_SECONDARY })
    ]
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 200, after: 160 },
    children: [
      new TextRun({ text: "A MINOR PROJECT REPORT ON", font: fontHeading, size: 22, italics: true, color: COLOR_MUTED })
    ]
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 150, after: 200 },
    children: [
      new TextRun({ text: "SubmitBridge", font: fontHeading, size: 52, bold: true, color: COLOR_PRIMARY })
    ]
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 100, after: 300 },
    children: [
      new TextRun({ text: "A Modern Cloud-Native Portal for Digital Assignment Submission,\nPreliminary AI Evaluation, and Academic Coursework Management", font: fontHeading, size: 24, bold: true, color: COLOR_TEXT })
    ]
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 240, after: 100 },
    children: [
      new TextRun({ text: "Submitted in partial fulfillment of the requirements for the award of degree of", font: fontBody, size: 22, italics: true, color: COLOR_MUTED })
    ]
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 100, after: 300 },
    children: [
      new TextRun({ text: "BACHELOR OF COMPUTER APPLICATIONS (BCA)\n(TY-BCA - SEMESTER VI)", font: fontHeading, size: 26, bold: true, color: COLOR_PRIMARY })
    ]
  }),
  pEmpty(),
  new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      new TableRow({
        children: [
          new TableCell({
            borders: { top: { style: BorderStyle.NONE }, bottom: { style: BorderStyle.NONE }, left: { style: BorderStyle.NONE }, right: { style: BorderStyle.NONE } },
            children: [
              new Paragraph({ spacing: { before: 60, after: 40 }, children: [new TextRun({ text: "SUBMITTED BY:", font: fontHeading, bold: true, size: 22, color: COLOR_PRIMARY })] }),
              new Paragraph({ spacing: { before: 40, after: 40 }, children: [new TextRun({ text: "Name: Saurabh Maurya", font: fontBody, bold: true, size: 24, color: COLOR_TEXT })] }),
              new Paragraph({ spacing: { before: 40, after: 40 }, children: [new TextRun({ text: "Class: TY-BCA (Semester VI)", font: fontBody, size: 22, color: COLOR_MUTED })] }),
              new Paragraph({ spacing: { before: 40, after: 40 }, children: [new TextRun({ text: "College: Udhna Citizen Commerce College & SPB College of Computer Applications", font: fontBody, size: 20, color: COLOR_MUTED })] }),
              new Paragraph({ spacing: { before: 40, after: 40 }, children: [new TextRun({ text: "Enrollment / Roll No.: ____________________", font: fontBody, size: 20, color: COLOR_MUTED })] }),
            ]
          }),
          new TableCell({
            borders: { top: { style: BorderStyle.NONE }, bottom: { style: BorderStyle.NONE }, left: { style: BorderStyle.NONE }, right: { style: BorderStyle.NONE } },
            children: [
              new Paragraph({ alignment: AlignmentType.RIGHT, spacing: { before: 60, after: 40 }, children: [new TextRun({ text: "UNDER THE GUIDANCE OF:", font: fontHeading, bold: true, size: 22, color: COLOR_PRIMARY })] }),
              new Paragraph({ alignment: AlignmentType.RIGHT, spacing: { before: 40, after: 40 }, children: [new TextRun({ text: "Guide: __________________________", font: fontBody, bold: true, size: 22, color: COLOR_TEXT })] }),
              new Paragraph({ alignment: AlignmentType.RIGHT, spacing: { before: 40, after: 40 }, children: [new TextRun({ text: "Department of Computer Applications", font: fontBody, size: 22, color: COLOR_MUTED })] }),
              new Paragraph({ alignment: AlignmentType.RIGHT, spacing: { before: 40, after: 40 }, children: [new TextRun({ text: "Academic Year: 2025 - 2026", font: fontBody, size: 22, color: COLOR_MUTED })] }),
            ]
          })
        ]
      })
    ]
  }),
  pEmpty()
);

// Certificate
docChildren.push(
  new Paragraph({
    pageBreakBefore: true,
    alignment: AlignmentType.CENTER,
    spacing: { before: 200, after: 140 },
    children: [new TextRun({ text: "COLLEGE CERTIFICATE", font: fontHeading, size: 32, bold: true, color: COLOR_PRIMARY })]
  }),
  pEmpty(),
  p("This is to certify that the project report entitled 'SubmitBridge: A Modern Cloud-Native Portal for Digital Assignment Submission, Preliminary AI Evaluation, and Academic Coursework Management' has been successfully carried out and submitted by Saurabh Maurya, student of Bachelor of Computer Applications (TY-BCA, Semester VI), in partial fulfillment of the requirements for the award of Bachelor of Computer Applications degree from Veer Narmad South Gujarat University (VNSGU), Surat during the academic year 2025 - 2026."),
  p("The project work embodied in this report is original, demonstrated in live production cloud environments, and has been completed under institutional faculty guidance. To the best of our knowledge, the matter presented in this report has not been submitted in part or full to any other University or Institution for the award of any degree, diploma, or fellowship."),
  pEmpty(),
  pEmpty(),
  new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      new TableRow({
        children: [
          new TableCell({
            borders: { top: { style: BorderStyle.NONE }, bottom: { style: BorderStyle.NONE }, left: { style: BorderStyle.NONE }, right: { style: BorderStyle.NONE } },
            children: [
              new Paragraph({ children: [new TextRun({ text: "___________________________", font: fontBody, size: 22 })] }),
              new Paragraph({ children: [new TextRun({ text: "Project Guide", font: fontHeading, bold: true, size: 22, color: COLOR_PRIMARY })] }),
              new Paragraph({ children: [new TextRun({ text: "Dept. of Computer Applications", font: fontBody, size: 20, color: COLOR_MUTED })] }),
            ]
          }),
          new TableCell({
            borders: { top: { style: BorderStyle.NONE }, bottom: { style: BorderStyle.NONE }, left: { style: BorderStyle.NONE }, right: { style: BorderStyle.NONE } },
            children: [
              new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun({ text: "___________________________", font: fontBody, size: 22 })] }),
              new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun({ text: "Head of Department (HOD) / Principal", font: fontHeading, bold: true, size: 22, color: COLOR_PRIMARY })] }),
              new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun({ text: "Udhna Citizen College, Surat", font: fontBody, size: 20, color: COLOR_MUTED })] }),
            ]
          })
        ]
      })
    ]
  }),
  pEmpty(),
  pEmpty(),
  new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      new TableRow({
        children: [
          new TableCell({
            borders: { top: { style: BorderStyle.NONE }, bottom: { style: BorderStyle.NONE }, left: { style: BorderStyle.NONE }, right: { style: BorderStyle.NONE } },
            children: [
              new Paragraph({ children: [new TextRun({ text: "Internal Examiner Signature: _______________________", font: fontBody, size: 22 })] }),
              new Paragraph({ children: [new TextRun({ text: "Date: ________________________", font: fontBody, size: 20, color: COLOR_MUTED })] })
            ]
          }),
          new TableCell({
            borders: { top: { style: BorderStyle.NONE }, bottom: { style: BorderStyle.NONE }, left: { style: BorderStyle.NONE }, right: { style: BorderStyle.NONE } },
            children: [
              new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun({ text: "External Examiner Signature: _______________________", font: fontBody, size: 22 })] }),
              new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun({ text: "Date: ________________________", font: fontBody, size: 20, color: COLOR_MUTED })] })
            ]
          })
        ]
      })
    ]
  })
);

// Declaration
docChildren.push(
  new Paragraph({
    pageBreakBefore: true,
    alignment: AlignmentType.CENTER,
    spacing: { before: 200, after: 140 },
    children: [new TextRun({ text: "CANDIDATE DECLARATION", font: fontHeading, size: 32, bold: true, color: COLOR_PRIMARY })]
  }),
  p("I, Saurabh Maurya, hereby declare that the project entitled 'SubmitBridge: A Modern Cloud-Native Portal for Digital Assignment Submission, Preliminary AI Evaluation, and Academic Coursework Management' is a bona fide record of independent work carried out by me under the guidance of our faculty members in the Department of Computer Applications, Udhna Citizen Commerce College & SPB College of Computer Applications, affiliated with Veer Narmad South Gujarat University (VNSGU), Surat."),
  p("I further declare that this report has not been submitted previously in part or in full to this or any other university for the award of any academic degree, diploma, or certificate. The software source code, database models, algorithms, and analytical evaluations presented in this report represent genuine engineering work completed during my Bachelor of Computer Applications curriculum."),
  pEmpty(),
  pEmpty(),
  new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      new TableRow({
        children: [
          new TableCell({
            borders: { top: { style: BorderStyle.NONE }, bottom: { style: BorderStyle.NONE }, left: { style: BorderStyle.NONE }, right: { style: BorderStyle.NONE } },
            children: [
              new Paragraph({ children: [new TextRun({ text: "Place: Surat, Gujarat", font: fontBody, size: 22 })] }),
              new Paragraph({ children: [new TextRun({ text: "Date: ________________________", font: fontBody, size: 22 })] })
            ]
          }),
          new TableCell({
            borders: { top: { style: BorderStyle.NONE }, bottom: { style: BorderStyle.NONE }, left: { style: BorderStyle.NONE }, right: { style: BorderStyle.NONE } },
            children: [
              new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun({ text: "____________________________________", font: fontBody, size: 22 })] }),
              new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun({ text: "Saurabh Maurya", font: fontHeading, bold: true, size: 24, color: COLOR_PRIMARY })] }),
              new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun({ text: "Candidate (TY-BCA, Semester VI)", font: fontBody, size: 22, color: COLOR_MUTED })] })
            ]
          })
        ]
      })
    ]
  }),
  pEmpty(),
  h2("ACKNOWLEDGEMENTS"),
  p("I take this golden opportunity to express my profound gratitude, deep regards, and sincere thanks to our respected Project Guide and all professors of the Department of Computer Applications, Udhna Citizen Commerce College, for their constructive feedback, technical guidance, and continuous encouragement throughout the conceptualization and development of SubmitBridge."),
  p("I also express my heartiest gratitude to our College Principal and Head of the Department for providing modern laboratory infrastructure, computing facilities, and an inspiring academic atmosphere which enabled me to complete this project successfully."),
  p("Finally, I extend my heartfelt thanks to my parents, family members, and classmates for their moral support, understanding, and assistance during long coding nights, cloud deployments, and report compilation.")
);

// Executive Abstract
docChildren.push(
  new Paragraph({
    pageBreakBefore: true,
    alignment: AlignmentType.CENTER,
    spacing: { before: 200, after: 140 },
    children: [new TextRun({ text: "EXECUTIVE ABSTRACT", font: fontHeading, size: 32, bold: true, color: COLOR_PRIMARY })]
  }),
  p("Continuous internal evaluations (CIE) and academic coursework represent crucial instruments for measuring student learning in modern collegiate environments. However, the traditional paradigm of physical paper submissions incurs significant environmental overheads, financial costs for printing, manual record-keeping errors, and protracted evaluation delays. Furthermore, informal digital alternatives such as email attachments and messaging threads cause severe inbox disorganization, arbitrary filenames, expired links, and complete vulnerability to unmonitored Generative AI content generation."),
  p("To resolve these challenges, this project presents 'SubmitBridge'-a cloud-native, web-based digital assignment management and assistive evaluation portal engineered specifically for higher education institutions. SubmitBridge introduces an asymmetric access paradigm: faculty members authenticate via verified institutional email OTPs (dispatched via Resend) or Google OAuth, managing assignments through a command center; conversely, students access coursework frictionlessly through dynamic QR codes and shareable links, verifying their identity instantaneously via Google OAuth without prior account registration."),
  p("The system architecture combines a modern React 18 Single Page Application (bundled via Vite) with a high-throughput Node.js/Express RESTful backend, PostgreSQL 17.6 on Supabase, and S3-compatible cloud object storage. Coursework files in PDF and Word formats (up to 10MB) are ingested entirely in server RAM using Multer memory storage buffers. Text extraction is handled by a dual-engine parser (pdf-parse and mammoth) augmented by a proprietary zlib stream decompression fallback for syntactically malformed academic PDFs."),
  p("Coursework text undergoes automated dual-tier AI analysis: Microsoft Azure OpenAI (gpt-5-mini) calculates estimated marks bounded strictly by mathematical constraints, work summaries, and justifications; in parallel, the platform executes an automated AI content likelihood scan via Sapling AI Detector, employing a stateful round-robin rotation across multiple API keys to defeat free-tier quota limits. Crucially, the platform enforces Teacher-in-the-Loop governance: AI outputs remain strictly advisory, leaving educators with full authority to review rationale, inspect original documents, override marks, approve final grades, and export comprehensive grade sheets into formatted CSV spreadsheets."),
  pEmpty(),
  calloutBox("Core Educational Paradigm: By integrating frictionless QR distribution, in-memory stream extraction, resilient round-robin multi-key AI detection, and human-governed grading, SubmitBridge achieves an optimal balance between administrative efficiency, cloud scalability, and academic integrity.", "EXECUTIVE SUMMARY HIGHLIGHT")
);

// Table of Contents
docChildren.push(
  new Paragraph({
    pageBreakBefore: true,
    alignment: AlignmentType.CENTER,
    spacing: { before: 200, after: 140 },
    children: [new TextRun({ text: "TABLE OF CONTENTS", font: fontHeading, size: 32, bold: true, color: COLOR_PRIMARY })]
  }),
  p("This report is systematically structured into 19 chapters designed to provide clear academic, structural, algorithmic, practical, and implementation-level insights into the SubmitBridge platform:"),
  pEmpty(),
  createTable(
    ["Chapter #", "Chapter Title", "Primary Technical Scope & Inclusions", "Page Range"],
    [
      ["-", "Front Matter", "University Title, Certificate, Declaration, Acknowledgements, Abstract", "i - vi"],
      ["Chapter 1", "Introduction & Domain Background", "Continuous Evaluation in VNSGU, Motivation, Stakeholder Profiles", "1 - 5"],
      ["Chapter 2", "Limitations of Existing Systems", "Paper Overheads, Email Ingestion Chaos, Manual Grading Bottlenecks, GenAI Risk", "6 - 9"],
      ["Chapter 3", "Objectives of Proposed System", "Core Objectives, Cloud-Native Architecture, Teacher Autonomy & Frictionless UX", "10 - 13"],
      ["Chapter 4", "Scope of the Project", "4.1 Functional Scope (Teacher & Student), 4.2 Technical Scope, 4.3 Boundaries", "14 - 18"],
      ["Chapter 5", "Technology Stack Detailed Analysis", "Vite/React 18, Node/Express, Supabase PG 17.6, Multer, Azure OpenAI, Sapling", "19 - 26"],
      ["Chapter 6", "Advantages & Comparative Analysis", "Comparative Feasibility Matrix, Paperless Footprint, Auditability & Governance", "27 - 30"],
      ["Chapter 7", "System Design & Modeling", "7.1 Modules, 7.2 Use Cases, 7.3 DFD Level 0, 1, 2, 7.4 End-to-End Sequence Flows", "31 - 37"],
      ["Chapter 8", "Database Design & ER-Diagram", "Entity Dictionary, Table Schemas, Constraints, Indexes & Complete ER Model", "38 - 43"],
      ["Chapter 9", "AI Pipeline & Sapling Round-Robin", "In-Memory Parsing, Zlib Fallback, GPT-5-mini Prompts, Multi-Key Rotation", "44 - 50"],
      ["Chapter 10", "Security, Authentication & Integrity", "Bcrypt Hashing, JWT Lifecycle, Google OAuth PKCE, In-Memory RAM Isolation", "51 - 55"],
      ["Chapter 11", "RESTful API Reference & Contracts", "Endpoint Catalog, Request/Response Schemas, HTTP Codes & Interceptors", "56 - 61"],
      ["Chapter 12", "Hardware, Browser & Memory Limits", "Client/Server Specs, Render 512MB RAM Benchmarks, V8 Heap Limits, Browsers", "62 - 66"],
      ["Chapter 13", "User Interface & Production Views", "Visual Walkthrough with High-Resolution Captures of Live Portal Screens", "67 - 74"],
      ["Chapter 14", "Software Testing & Detailed Test Cases", "Testing Methodology, 45 Detailed Functional/Edge Test Cases, PASS Matrix", "75 - 82"],
      ["Chapter 15", "Source Code Architecture & Snippets", "Key Implementation Walkthrough of aiService.js, server.js, and controllers", "83 - 87"],
      ["Chapter 16", "Limitations & Phased Future Roadmap", "Optical Character Recognition, Multi-File Ingestion, Plagiarism Vector Matrix", "88 - 90"],
      ["Chapter 17", "Viva Voce FAQ & Defense Guide", "Core Academic Defense Questions & Deep Technical Answers for BCA Viva", "54 - 58"],
      ["Chapter 18", "Project Inventory & Codebase Metrics", "Verified source inventory, module responsibilities, dependencies, and codebase statistics", "59 - 60"],
      ["Chapter 19", "References & Bibliography", "Academic Citations, RFC Standards, Official SDK Docs, LLM Research Literature", "61 - 62"],
    ],
    [15, 30, 42, 13]
  )
);

// Now load chapters from external module or definitions
// Let's import the chapter content generator logic!
const { getFullChapterContent } = require('./chapters_data.js');
const chapters = getFullChapterContent({
  h1, h2, h3, p, pBullets, pEmpty, calloutBox, createTable, createCodeBlock, createImageRun, createDiagramRun
});

docChildren.push(...chapters);

// Document Section Setup
const doc = new Document({
  creator: "Saurabh Maurya (TY-BCA)",
  title: "SubmitBridge Project Report",
  description: "Academic Project Report for Bachelor of Computer Applications (TY-BCA, VNSGU)",
  sections: [
    {
      properties: {
        page: {
          size: { width: 11906, height: 16838 },
          margin: { top: 1440, bottom: 1440, left: 1440, right: 1440 }
        }
      },
      headers: {
        default: new Header({
          children: [
            new Paragraph({
              alignment: AlignmentType.RIGHT,
              spacing: { after: 120 },
              children: [
                new TextRun({
                  text: "SubmitBridge: Cloud-Native Assignment & AI Evaluation Portal | TY-BCA",
                  font: fontHeading,
                  size: 18,
                  italics: true,
                  color: COLOR_MUTED
                })
              ]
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
                new TextRun({
                  text: "Udhna Citizen Commerce College & SPB BCA College | Page ",
                  font: fontHeading,
                  size: 18,
                  color: COLOR_MUTED
                }),
                new TextRun({
                  children: [PageNumber.CURRENT],
                  font: fontHeading,
                  size: 18,
                  bold: true,
                  color: COLOR_PRIMARY
                }),
                new TextRun({
                  text: " of ",
                  font: fontHeading,
                  size: 18,
                  color: COLOR_MUTED
                }),
                new TextRun({
                  children: [PageNumber.TOTAL_PAGES],
                  font: fontHeading,
                  size: 18,
                  color: COLOR_MUTED
                })
              ]
            })
          ]
        })
      },
      // CRITICAL FIX: flat(Infinity) guarantees all nested arrays become top-level XML elements!
      children: docChildren.flat(Infinity)
    }
  ]
});

// Pack to .docx file
Packer.toBuffer(doc).then((buffer) => {
  fs.writeFileSync(outputDocxPath, buffer);
  const stats = fs.statSync(outputDocxPath);
  console.log(`\n======================================================`);
  console.log(` SUCCESS: Master Academic Report Generated!`);
  console.log(` File Path: ${outputDocxPath}`);
  console.log(` File Size: ${(stats.size / 1024 / 1024).toFixed(2)} MB (${stats.size} bytes)`);
  console.log(` Total Elements Processed: ${docChildren.flat(Infinity).length}`);
  console.log(`======================================================\n`);
}).catch((err) => {
  console.error("Error generating document:", err);
});
