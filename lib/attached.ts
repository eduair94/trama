/*
 * The pictures that somebody adds to a question. They are made smaller and written again in the reader's browser before
 * they go anywhere: what the phone notes in a photo, the place among it, does not come along.
 */

export const MAX_PICTURES = 3;
/** Of one picture as a `data:` address, in letters. */
export const MAX_PICTURE = 800_000;
/** What is asked when a picture comes without words. */
export const ABOUT_IT = '¿Qué es esto y qué puedo hacer?';

/** `whole` can be read by a model, and lives as long as the page. `small` is the one that stays in the conversation. */
export interface Picture {
  whole: string;
  small: string;
}

const LARGE = 1_600;
const SMALL = 640;

function drawn(image: ImageBitmap, most: number, quality: number) {
  const scale = Math.min(1, most / Math.max(image.width, image.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(image.width * scale));
  canvas.height = Math.max(1, Math.round(image.height * scale));
  const pen = canvas.getContext('2d')!;
  // What is transparent would come out black.
  pen.fillStyle = 'white';
  pen.fillRect(0, 0, canvas.width, canvas.height);
  pen.drawImage(image, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL('image/jpeg', quality);
}

/** Nothing when the browser cannot open it as a picture. */
export async function pictureFrom(file: Blob): Promise<Picture | undefined> {
  try {
    const image = await createImageBitmap(file);
    try {
      const whole = [0.8, 0.6, 0.4].map((quality) => () => drawn(image, LARGE, quality));
      for (const draw of [...whole, () => drawn(image, LARGE / 2, 0.6)]) {
        const address = draw();
        if (address.length <= MAX_PICTURE) return { whole: address, small: drawn(image, SMALL, 0.7) };
      }
      return undefined;
    } finally {
      image.close();
    }
  } catch {
    return undefined;
  }
}

/** What is pasted or dropped, unless it is words: what is copied from a spreadsheet comes also as a picture of it. */
export const filesIn = (data: DataTransfer | null) => (data?.getData('text/plain') ? [] : [...(data?.files ?? [])]);
