// Tuỳ chọn: tải thư viện AI và mô hình về thư mục app (~122 MB)
// để app chạy hoàn toàn độc lập, kể cả khi CDN/Hugging Face không còn.
// Chạy: node tai-offline.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const TJS = 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1/dist/';
const HF = 'https://huggingface.co/Xenova/clip-vit-base-patch32/resolve/main/';
const M = 'models/Xenova/clip-vit-base-patch32/';
const TS = 'https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/', TC = 'https://cdn.jsdelivr.net/npm/tesseract.js-core@5.1.1/';
const TL = 'https://cdn.jsdelivr.net/npm/@tesseract.js-data/', PDF = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/';
const files = [
  [TJS + 'transformers.min.js', 'vendor/transformers.min.js'],
  [TJS + 'ort-wasm-simd-threaded.jsep.mjs', 'vendor/ort-wasm-simd-threaded.jsep.mjs'],
  [TJS + 'ort-wasm-simd-threaded.jsep.wasm', 'vendor/ort-wasm-simd-threaded.jsep.wasm'],
  [HF + 'config.json', M + 'config.json'],
  [HF + 'preprocessor_config.json', M + 'preprocessor_config.json'],
  [HF + 'onnx/vision_model_quantized.onnx', M + 'onnx/vision_model_quantized.onnx'],
  // Chế độ Sản phẩm: đọc chữ bao bì (OCR tiếng Việt + Anh) và đọc PDF
  [TS + 'tesseract.min.js', 'vendor/tess/tesseract.min.js'],
  [TS + 'worker.min.js', 'vendor/tess/worker.min.js'],
  [TC + 'tesseract-core-simd-lstm.wasm.js', 'vendor/tess/core/tesseract-core-simd-lstm.wasm.js'],
  [TC + 'tesseract-core-lstm.wasm.js', 'vendor/tess/core/tesseract-core-lstm.wasm.js'],
  [TL + 'vie/4.0.0_best_int/vie.traineddata.gz', 'vendor/tess/lang/vie.traineddata.gz'],
  [TL + 'eng/4.0.0_best_int/eng.traineddata.gz', 'vendor/tess/lang/eng.traineddata.gz'],
  [PDF + 'pdf.min.mjs', 'vendor/pdf/pdf.min.mjs'],
  [PDF + 'pdf.worker.min.mjs', 'vendor/pdf/pdf.worker.min.mjs'],
];
for (const [url, rel] of files) {
  const dest = path.join(ROOT, rel);
  if (fs.existsSync(dest) && fs.statSync(dest).size > 0) { console.log('✓ đã có', rel); continue; }
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  process.stdout.write('↓ ' + rel + ' … ');
  const r = await fetch(url);
  if (!r.ok) throw new Error(`${url}: HTTP ${r.status}`);
  fs.writeFileSync(dest + '.part', Buffer.from(await r.arrayBuffer()));
  fs.renameSync(dest + '.part', dest);
  console.log((fs.statSync(dest).size / 1048576).toFixed(1) + ' MB');
}
console.log('\nXong. App giờ chạy offline hoàn toàn từ thư mục này.');
