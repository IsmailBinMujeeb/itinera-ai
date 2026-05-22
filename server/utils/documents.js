import fs from 'fs';
import { PDFParse } from 'pdf-parse';
import Tesseract from 'tesseract.js';
import cloudinary from './cloudinary.js';
import sharp from 'sharp';

export async function processdocument(file) {
    console.log(file.mimetype);
    if (file.mimetype === 'application/pdf') {
        const url = await cloudinary(file.path, { folder: 'pdfs' });

        return { details: (await processPdf(url)).text, docs_type: 'pdf', url };
    }

    if (file.mimetype.startsWith('image/')) {
        const url = await cloudinary(file.path, { folder: 'images' });
        return {
            details: (await processImage(file.path)).text,
            docs_type: file.mimetype.replace('image/', ''),
            url,
        };
    }

    throw new Error('Unsupported file type');
}

export async function processPdf(url) {
    const parser = new PDFParse({ url });

    const data = await parser.getText();

    return {
        text: data.text,
        pages: data.numpages,
        info: data.info,
    };
}

export async function processImage(filePath) {
    const buffer = fs.readFileSync(filePath);
    const processed = await sharp(buffer)
        .resize({ width: 2000 })
        .grayscale()
        .normalize()
        .sharpen()
        .threshold(160)
        .png()
        .toBuffer();

    const result = await Tesseract.recognize(processed, 'eng', {
        tessedit_pageseg_mode: 6,
    });
    return {
        text: result.data.text,
        confidence: result.data.confidence,
    };
}
