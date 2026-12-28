import { voiceFrom } from './aloud';

/* The voice of this device. The window has only one: whoever begins to talk cuts whoever was talking. */

const canTalk = () => 'speechSynthesis' in window;

/** Asked for ahead, so that a phone has them at the first press: it only lets a page talk right after one. */
export const wakeVoices = () => void (canTalk() && speechSynthesis.getVoices());
/** Some browsers bring their voices a moment after they are asked for. */
const voicesOf = async () => {
  if (speechSynthesis.getVoices().length) return speechSynthesis.getVoices();
  await new Promise<void>((done) => {
    speechSynthesis.addEventListener('voiceschanged', () => done(), { once: true });
    setTimeout(done, 1500);
  });
  return speechSynthesis.getVoices();
};
/** One in Spanish that lives in the device, or nothing. */
export const voiceHere = async () => (canTalk() ? voiceFrom(await voicesOf()) : undefined);

export const hush = () => void (canTalk() && speechSynthesis.cancel());
/** Says nothing, right after a press: what comes later, when the answer arrives, is then allowed on a phone too. */
export const unlockVoice = () => void (canTalk() && speechSynthesis.speak(new SpeechSynthesisUtterance('')));

/** Held here while it is said: Chrome forgets one that nobody holds, and never tells that it ended. */
let saying: SpeechSynthesisUtterance | undefined;
export function utter(text: string, voice: SpeechSynthesisVoice, rate: number, onEnd: () => unknown, onError: () => unknown) {
  saying = Object.assign(new SpeechSynthesisUtterance(text), { voice, lang: voice.lang, rate, onend: onEnd, onerror: onError });
  speechSynthesis.speak(saying);
}
