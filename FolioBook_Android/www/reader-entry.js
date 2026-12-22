import ePub from 'epubjs';
import * as pdfjsLib from 'pdfjs-dist/legacy/build/pdf.mjs';
pdfjsLib.GlobalWorkerOptions.workerSrc='./pdf.worker.bundle.js';
window.ePub=ePub;
window.pdfjsLib=pdfjsLib;