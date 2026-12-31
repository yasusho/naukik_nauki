const fs = require('fs');
const path = require('path');

function convertKanjiNumbers(text) {
  let res = text.replace(/十/g, 'Ⅹ');

  const kanjiMap = {
    '〇': '0', '零': '0',
    '一': '1',
    '二': '2',
    '三': '3',
    '四': '4',
    '五': '5',
    '六': '6',
    '七': '7',
    '八': '8',
    '九': '9'
  };

  res = res.replace(/[〇零一二三四五六七八九]/g, (match) => kanjiMap[match]);
  return res;
}

function removeHeadingSpaces(text) {
  // ## または ### で始まる見出し行内のスペース（マーカー直後の1文字スペースを除く）を消去
  return text.replace(/^(#{2,3}\s+)([^\r\n]+)$/gm, (match, prefix, title) => {
    return prefix + title.replace(/[\s\u3000]+/g, '');
  });
}

const targetFile = path.resolve(process.argv[2] || 'index.md');

if (!fs.existsSync(targetFile)) {
  console.error(`File not found: ${targetFile}`);
  process.exit(1);
}

const content = fs.readFileSync(targetFile, 'utf-8');
let converted = convertKanjiNumbers(content);
converted = removeHeadingSpaces(converted);
fs.writeFileSync(targetFile, converted, 'utf-8');
console.log(`Processed (converted numbers & removed heading spaces) in: ${targetFile}`);
