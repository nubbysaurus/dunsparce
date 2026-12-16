'use client';

// react.
import { useState } from "react";
// react-pdf.
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

// Import default worker.
pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url,
).toString();

/**
 * PdfViewer
 *  fileName  (string)  PDF name; files contained in '/assets/'.
 */
type PdfViewerProps = {
  fileName: string;
};

function PdfViewer({
  fileName
}: PdfViewerProps) {
  const path = "/assets/" + fileName;
  const [numPages, setNumPages] = useState(0);
  const [pageNumber, setPageNumber] = useState(1);
  
  return (
    <div>
      <Document
        file={path}
        onLoadSuccess={({ numPages }) => setNumPages(numPages)}
        onLoadError={console.error}
      >
        <Page pageNumber={pageNumber} />
        <p>Page {pageNumber} of {numPages}</p>
        <button disabled={pageNumber <= 1} onClick={() => setPageNumber(p => p - 1)}>Prev</button>
        <button disabled={pageNumber >= numPages} onClick={() => setPageNumber(p => p + 1)}>Next</button>
      </Document>
    </div>
  );
}

export default PdfViewer;
