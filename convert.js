const puppeteer = require('puppeteer-core');
const path = require('path');
const fs = require('fs');

const inputDir = path.join(__dirname, 'Input');
const outputDir = path.join(__dirname, 'Output');

if (!fs.existsSync(inputDir)){
    fs.mkdirSync(inputDir);
}
if (!fs.existsSync(outputDir)){
    fs.mkdirSync(outputDir);
}

const allFiles = fs.readdirSync(inputDir);
const files = allFiles.filter(f => f.toLowerCase().endsWith('.html') || f.toLowerCase().endsWith('.htm'));

if (files.length === 0) {
    console.log("No HTML files found in the 'Input' folder.");
    console.log("Please copy your .html files into the 'Input' folder and run this script again.");
    return;
}

(async () => {
    console.log(`Found ${files.length} HTML files in the Input folder. Starting converter...`);
    let browser;
    try {
        browser = await puppeteer.launch({ 
            executablePath: "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
            headless: 'new' 
        });
        
        const page = await browser.newPage();
        
        for (const file of files) {
            const filePath = path.join(inputDir, file);
            const fileUrl = `file:///${filePath.replace(/\\/g, '/')}`;
            const pdfName = file.replace(/\.html?$/i, '.pdf');
            const pdfPath = path.join(outputDir, pdfName);
            
            console.log(`Converting ${file} to ${pdfName}...`);
            await page.goto(fileUrl, { waitUntil: 'networkidle0', timeout: 60000 });
            await page.emulateMediaType('screen');
            await page.pdf({
                path: pdfPath,
                format: 'A4',
                printBackground: true,
                margin: { top: '0px', right: '0px', bottom: '0px', left: '0px' }
            });
            console.log(`Success: saved to Output folder -> ${pdfName}`);
        }
    } catch (err) {
        console.error(`Error: ${err.message}`);
    } finally {
        if (browser) await browser.close();
    }
    
    console.log("\nAll done! Check the 'Output' folder next to this script.");
})();
