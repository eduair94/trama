/**
 * People who asked not to be in the directory. The site hides them from the next deploy on and the job never lists them
 * again. To add one, take `register` from their entry in `psychiatrists.json`, in small letters and without accents:
 *
 *   node -p "require('crypto').createHash('sha256').update('ana laura prueba modelo').digest('hex').slice(0, 24)"
 *
 * Then delete their entries in `psychiatrists.json` (`people` or `others`), `private-practice.ts`, `linkedin.ts` and `signed.ts`. The fingerprint only keeps the name out
 * of searches: whoever has the register of the Ministry can find out whose it is.
 */
export const REMOVED: string[] = [];
