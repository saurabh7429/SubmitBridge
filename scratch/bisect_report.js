const docx = require('docx');
const fs = require('fs');
const path = require('path');
const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, BorderStyle, ShadingType, ImageRun, Header, Footer, PageNumber, AlignmentType, HeadingLevel } = docx;

// Let's test half of the document at a time to find the exact line/element causing the error.
// We can import or require parts.
