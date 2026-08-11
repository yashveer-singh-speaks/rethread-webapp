const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'public_html');
const destDir = path.join(__dirname, 'public');

function copyRecursiveSync(src, dest) {
    const exists = fs.existsSync(src);
    const stats = exists && fs.statSync(src);
    const isDirectory = exists && stats.isDirectory();
    
    if (isDirectory) {
        if (!fs.existsSync(dest)) {
            fs.mkdirSync(dest, { recursive: true });
        }
        fs.readdirSync(src).forEach(function(childItemName) {
            copyRecursiveSync(path.join(src, childItemName), path.join(dest, childItemName));
        });
    } else {
        fs.copyFileSync(src, dest);
    }
}

console.log('Building for Vercel: Copying public_html to public...');
try {
    copyRecursiveSync(srcDir, destDir);
    console.log('Build successful!');
} catch (err) {
    console.error('Build failed:', err);
    process.exit(1);
}
