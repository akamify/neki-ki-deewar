import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
function walk(dir) {
  for (const item of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, item.name);
    if (item.isDirectory()) walk(path);
    else if (/\.(jsx|mjs)$/.test(path)) {
      const old = readFileSync(path, 'utf8');
      const next = old.replaceAll('abgss@rediffmail.com', 'abgss101@gmail.com');
      if (next !== old) writeFileSync(path, next);
    }
  }
}
walk('src');
let form = readFileSync('src/components/DonationForm.jsx', 'utf8');
form = form.replace("import { useEffect, useRef, useState } from 'react';", "import { useEffect, useRef, useState } from 'react';\nimport { prepareCheckoutViewport } from '../lib/checkout-viewport';");
form = form.replace('  async function confirmPayment(payment) {', "  useEffect(() => () => { document.body.classList.remove('checkout-open'); }, []);\n\n  async function confirmPayment(payment) {");
form = form.replace('    inFlight.current = true;\n    setBusy(true);', "    if (document.activeElement instanceof HTMLElement) document.activeElement.blur();\n    inFlight.current = true;\n    setBusy(true);");
form = form.replace('          submitted = true;', "          document.body.classList.remove('checkout-open');\n          submitted = true;");
form = form.replace('modal: { ondismiss: () => {', "modal: { confirm_close: false, handleback: true, ondismiss: () => {\n          document.body.classList.remove('checkout-open');");
form = form.replace('      checkout.open();', "      await prepareCheckoutViewport();\n      document.body.classList.add('checkout-open');\n      checkout.open();");
form = form.replace('    } catch (error) {\n      inFlight.current', "    } catch (error) {\n      document.body.classList.remove('checkout-open');\n      inFlight.current");
writeFileSync('src/components/DonationForm.jsx', form);
let readme = readFileSync('README.md', 'utf8').replace('interest preview.', 'validated WhatsApp draft with email/phone fallback.').replace('Volunteer registration remains a demo.', 'Volunteer interest opens a WhatsApp draft for the NGO; the visitor reviews and sends it. This is not an automatic registration or email submission.');
writeFileSync('README.md', readme);
console.log('Updated contact email, checkout lifecycle and documentation.');
