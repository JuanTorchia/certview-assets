const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const expected = {
  "preview-ca-certificate.png": { width: 1264, height: 945, sha256: "154afce5ed8c8a322282128b837d2e242807c98523cef0bc1d1cc3c83c16ac33" },
  "preview-cert-details.png": { width: 1262, height: 942, sha256: "fda7c6fe23ba6a173c72ced68a2700d145a474cf3e220160dd8b71bfb280a1a9" },
  "preview-chain-bundle.png": { width: 1279, height: 980, sha256: "281c0c7c03cd67555cc416a2296e0c9bc541c7b0f7a9575da6329186ab96631a" },
  "preview-crl-viewer.png": { width: 1263, height: 312, sha256: "53c8005eb88f91b99e94fdbcb0a828c3e3433fe77e931d46a375999db49e79d2" },
  "preview-expiry-warning.png": { width: 1284, height: 967, sha256: "b25a6c2d6551432edb31ca4226b7e968776b4199a3f384068a9b84856a9f7341" },
};
const failures = [];
const actualFiles = fs.readdirSync(root).filter(file => file.endsWith(".png")).sort();
const expectedFiles = Object.keys(expected).sort();
if (JSON.stringify(actualFiles) !== JSON.stringify(expectedFiles)) {
  failures.push(`PNG inventory differs. Expected ${expectedFiles.join(", ")}; found ${actualFiles.join(", ")}.`);
}
const readme = fs.readFileSync(path.join(root, "README.md"), "utf8");
for (const [file, metadata] of Object.entries(expected)) {
  const filePath = path.join(root, file);
  if (!fs.existsSync(filePath)) continue;
  const bytes = fs.readFileSync(filePath);
  if (!bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))) {
    failures.push(`${file} is not a PNG.`);
    continue;
  }
  const width = bytes.readUInt32BE(16);
  const height = bytes.readUInt32BE(20);
  const sha256 = crypto.createHash("sha256").update(bytes).digest("hex");
  if (width !== metadata.width || height !== metadata.height) failures.push(`${file} is ${width}x${height}; expected ${metadata.width}x${metadata.height}.`);
  if (sha256 !== metadata.sha256) failures.push(`${file} checksum changed; review the pixels and update the documented provenance intentionally.`);
  if (bytes.length > 500 * 1024) failures.push(`${file} exceeds 500 KiB.`);
  if (!readme.includes(`](${file})`)) failures.push(`${file} is missing from the README gallery or catalog.`);
}
if (failures.length) {
  console.error("Asset verification failed:");
  failures.forEach(failure => console.error(`- ${failure}`));
  process.exit(1);
}
console.log(`Verified ${expectedFiles.length} real PNG captures, dimensions, checksums, size, inventory, and README coverage.`);
