'use client'
import dynamic from "next/dynamic";

/**
 * PdfViewerClient
 *
 * Required to load PDFs without SSR.
 */
const PdfViewer = dynamic(() => import("./PdfViewer"), { ssr: false });
export default PdfViewer;
