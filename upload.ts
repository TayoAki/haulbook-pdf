// One-off: copies the built HaulBook Docs / PDF files in ./files into the haulbook-editors Railway bucket.
// Credentials come from Railway variable references on this service; nothing secret is in this repo.
import { S3Client } from 'bun';
import { readdirSync, readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

const s3 = new S3Client({
  endpoint: Bun.env.S3_ENDPOINT, bucket: Bun.env.S3_BUCKET, region: Bun.env.S3_REGION || 'auto',
  accessKeyId: Bun.env.S3_ACCESS_KEY_ID, secretAccessKey: Bun.env.S3_SECRET_ACCESS_KEY, virtualHostedStyle: true,
});
const sums = Object.fromEntries(readFileSync('files/SHA256SUMS', 'utf8').trim().split('\n').map((l) => l.split(/\s+/).reverse()));
for (const name of readdirSync('files')) {
  const bytes = readFileSync(`files/${name}`);
  if (name !== 'SHA256SUMS') {
    const sum = createHash('sha256').update(bytes).digest('hex');
    if (sum !== sums[name]) throw new Error(`${name}: checksum mismatch before upload`);
  }
  await s3.write(`editors/${name}`, bytes);
  const back = Buffer.from(await s3.file(`editors/${name}`).arrayBuffer());
  const ok = createHash('sha256').update(back).digest('hex') === createHash('sha256').update(bytes).digest('hex');
  console.log(`[upload] editors/${name} ${(bytes.length / 1048576).toFixed(1)} MB ${ok ? 'verified' : 'MISMATCH'}`);
  if (!ok) process.exit(1);
}
console.log('[upload] all files uploaded and verified');
