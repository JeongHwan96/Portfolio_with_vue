const fs = require("fs");
const path = require("path");

const targetDir = "./src"; // .vue 파일들이 있는 경로

function shouldSkipImgTag(tag) {
  // src나 class에 'logo' 포함 시 제외
  const lowerTag = tag.toLowerCase();
  return (
    lowerTag.includes('class="logo') ||
    lowerTag.includes("class='logo") ||
    lowerTag.includes("logoimg") ||
    (lowerTag.includes('src="') && lowerTag.includes("logo"))
  );
}

function processVueFile(filePath) {
  let content = fs.readFileSync(filePath, "utf-8");

  const imgRegex = /<img(?![^>]*loading=)([^>]*)>/g;

  const newContent = content.replace(imgRegex, (match, attrs) => {
    if (shouldSkipImgTag(match)) {
      return match; // 로고 관련 img는 그대로 유지
    }
    return `<img loading="lazy"${attrs}>`;
  });

  if (newContent !== content) {
    fs.writeFileSync(filePath, newContent, "utf-8");
    console.log(`✅ Updated: ${filePath}`);
  }
}

function walkDir(dir) {
  fs.readdirSync(dir).forEach((file) => {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      walkDir(fullPath);
    } else if (file.endsWith(".vue")) {
      processVueFile(fullPath);
    }
  });
}

walkDir(targetDir);
