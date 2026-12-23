// cleanup.js (optional local utility — not needed for Vercel P2P deploy)
const fs = require('fs');
const path = require('path');

const UPLOAD_DIR = path.join(__dirname, 'uploads');
const MAX_FILE_AGE_MS = 60 * 60 * 1000; // 1 hour

function cleanupLocalUploads(uploadDir = UPLOAD_DIR, maxAgeMs = MAX_FILE_AGE_MS) {
  if (!fs.existsSync(uploadDir)) {
    return;
  }

  const now = Date.now();
  const files = fs.readdirSync(uploadDir);

  for (const file of files) {
    const filePath = path.join(uploadDir, file);
    try {
      const stats = fs.statSync(filePath);
      if (stats.isFile() && now - stats.mtimeMs > maxAgeMs) {
        fs.unlinkSync(filePath);
        console.log(`[Cleanup] Deleted old file: ${file}`);
      }
    } catch (err) {
      console.error(`[Cleanup] Error handling ${file}:`, err.message);
    }
  }
}

module.exports = { cleanupLocalUploads };