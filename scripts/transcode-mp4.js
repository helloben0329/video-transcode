import { execSync } from "child_process";
import fs from "fs";
import path from "path";

const inputDir = "videos/input";
const outputDir = "videos/output";

fs.mkdirSync(outputDir, { recursive: true });

/**
 * 取得影片长度（秒）
 */
function getDuration(file) {
  const cmd = `
    ffprobe -v error \
    -show_entries format=duration \
    -of default=noprint_wrappers=1:nokey=1 \
    "${file}"
  `;
  return parseFloat(execSync(cmd).toString().trim());
}

/**
 * 根据影片长度决定 CRF
 */
function getCRF(duration) {
  if (duration <= 30) return 21;
  if (duration <= 120) return 23;
  if (duration <= 300) return 25;
  return 27;
}

const files = fs.readdirSync(inputDir).filter(f => f.endsWith(".mp4"));

for (const file of files) {
  const input = path.join(inputDir, file);
  const output = path.join(
    outputDir,
    file.replace(".mp4", "_web.mp4")
  );

  const duration = getDuration(input);
  const crf = getCRF(duration);

  console.log(
    `▶ ${file} | 长度 ${Math.round(duration)}s | CRF ${crf}`
  );

  const cmd = `
    ffmpeg -y -i "${input}" \
    -vf "scale='min(1920,iw)':-2" \
    -c:v libx264 \
    -preset slow \
    -crf ${crf} \
    -profile:v main \
    -level 4.0 \
    -pix_fmt yuv420p \
    -movflags +faststart \
    -c:a aac \
    -b:a 128k \
    "${output}"
  `;

  execSync(cmd, { stdio: "inherit" });

  console.log("✔ 完成\n");
}

console.log("🎉 全部影片已依长度自动压缩完成");
