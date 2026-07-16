const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'src');

function getAllFiles(dirPath, arrayOfFiles) {
  const files = fs.readdirSync(dirPath);

  arrayOfFiles = arrayOfFiles || [];

  files.forEach(function(file) {
    if (fs.statSync(dirPath + "/" + file).isDirectory()) {
      arrayOfFiles = getAllFiles(dirPath + "/" + file, arrayOfFiles);
    } else {
      if (file.endsWith('.tsx') || file.endsWith('.ts')) {
        arrayOfFiles.push(path.join(dirPath, "/", file));
      }
    }
  });

  return arrayOfFiles;
}

const files = getAllFiles(srcDir);

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  let originalContent = content;

  // Replace component paths to user components
  content = content.replace(/@\/components\/home/g, '@/components/user/home');
  content = content.replace(/@\/components\/about/g, '@/components/user/about');
  content = content.replace(/@\/components\/contact/g, '@/components/user/contact');
  content = content.replace(/@\/components\/layout/g, '@/components/user/layout');
  content = content.replace(/@\/components\/destination/g, '@/components/user/destination');

  if (content !== originalContent) {
    fs.writeFileSync(file, content, 'utf8');
    console.log(`Updated imports in: ${file}`);
  }
});
console.log('Finished updating imports.');
