import fs from 'fs';
import path from 'path';

const srcDir = 'c:\\Users\\teixe\\Desktop\\Meus Projetos\\Antigravity\\Elysian-Flow\\src';

function replaceInFile(filePath) {
  const code = fs.readFileSync(filePath, 'utf-8');
  let newCode = code
    .replace(/bg-white\/(5|10|20)/g, 'bg-black/$1')
    .replace(/border-white\/(5|10|20)/g, 'border-black/$1')
    .replace(/text-white\/(5|10|20)/g, 'text-black/$1');
  
  if (code !== newCode) {
    fs.writeFileSync(filePath, newCode, 'utf-8');
    console.log('Updated', filePath);
  }
}

function traverse(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      traverse(fullPath);
    } else if (fullPath.endsWith('.tsx') || fullPath.endsWith('.ts') || fullPath.endsWith('.css')) {
      replaceInFile(fullPath);
    }
  }
}

traverse(srcDir);
console.log('Replacement complete.');
