const fs = require('fs');
const path = require('path');

const EXPECTED_AMAZON_TAG = 'socialsfetcher-20';
const EXPECTED_EPIDEMIC_URL = 'https://share.epidemicsound.com/mvog5c';
let errorsFound = 0;

function scanDirectory(dir) {
  if (!fs.existsSync(dir)) return;
  const entries = fs.readdirSync(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      scanDirectory(fullPath);
    } else if (entry.name.endsWith('.tsx') || entry.name.endsWith('.ts')) {
      const content = fs.readFileSync(fullPath, 'utf8');

      // 1. Verify Amazon Associates tag
      const amazonMatches = content.match(/https:\/\/(www\.)?amazon\.com\/[^\s"'`)]+/g) || [];
      for (const link of amazonMatches) {
        if (!link.includes(EXPECTED_AMAZON_TAG) && !link.includes('${AMAZON_TAG}')) {
          console.error(`❌ Untracked Amazon link in ${fullPath}: ${link}`);
          errorsFound++;
        }
      }

      // 2. Verify Epidemic Sound referral link
      const epidemicMatches = content.match(/https:\/\/(www\.|share\.)?epidemicsound\.com[^\s"'`)]*/g) || [];
      for (const link of epidemicMatches) {
        if (link !== EXPECTED_EPIDEMIC_URL) {
          console.error(`❌ Untracked Epidemic Sound link in ${fullPath}: ${link}`);
          errorsFound++;
        }
      }

      // 3. Catch non-canonical http:// or non-www internal links that trigger GSC redirect flags
      const badInternalMatches = content.match(/https?:\/\/socialsfetcher\.com[^\s"'`)]*/g) || [];
      for (const link of badInternalMatches) {
        console.error(`❌ Non-canonical internal link (missing www or https) in ${fullPath}: ${link}`);
        errorsFound++;
      }
    }
  }
}

console.log('🔍 Auditing all pages for affiliate compliance and canonical www URLs...');
scanDirectory(path.join(process.cwd(), 'app'));
scanDirectory(path.join(process.cwd(), 'components'));

if (errorsFound > 0) {
  console.error(`⚠️ Audit failed with ${errorsFound} issue(s).`);
  process.exit(1);
} else {
  console.log('✅ All affiliate tags and canonical https://www.socialsfetcher.com URLs verified!');
}
