import fs from 'fs';
import path from 'path';

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(function(file) {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) {
      results = results.concat(walk(file));
    } else {
      if (file.endsWith('.jsx')) results.push(file);
    }
  });
  return results;
}

const files = walk('./src');
files.forEach(f => {
  let content = fs.readFileSync(f, 'utf-8');

  // Gradients to solid colors
  content = content.replace(/bg-gradient-to-r from-rose-500 to-orange-500/g, 'bg-rose-500');
  content = content.replace(/hover:from-rose-600 hover:to-orange-600/g, 'hover:bg-rose-600');
  content = content.replace(/bg-gradient-to-br from-rose-500 to-orange-500/g, 'bg-rose-500');

  // Button transitions and transforms
  content = content.replace(/transition-all duration-\d+/g, '');
  content = content.replace(/transition duration-\d+/g, '');
  content = content.replace(/transition-none/g, '');
  content = content.replace(/hover:shadow-lg hover:shadow-rose-500\/25 hover:-translate-y-0.5/g, '');
  content = content.replace(/hover:scale-110/g, '');
  content = content.replace(/hover:gap-3/g, '');
  
  // Specific transition strings
  content = content.replace(/transition font-medium/g, 'font-medium');
  content = content.replace(/hover:text-white transition"/g, 'hover:text-white"');
  content = content.replace(/hover:text-white transition flex/g, 'hover:text-white flex');
  content = content.replace(/hover:border-gray-500 transition-all flex/g, 'hover:border-gray-500 flex');

  // Clean up double spaces if they are inside classNames (simple fallback)
  content = content.replace(/ className=" /g, ' className="');
  content = content.replace(/ \)/g, ')');

  fs.writeFileSync(f, content);
});

console.log('Successfully reverted button gradients and transitions!');
