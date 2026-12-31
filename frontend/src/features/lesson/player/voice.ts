/** Só voz que já está no computador: o texto não sai daqui. */
export const localVoice = () =>
  window.speechSynthesis?.getVoices().find(v => /^pt.BR/i.test(v.lang) && v.localService);

export const stopSpeaking = () => window.speechSynthesis?.cancel();

export function speak(text: string, voice: SpeechSynthesisVoice, onEnd: () => void) {
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.voice = voice;
  utterance.lang = "pt-BR";
  utterance.onend = utterance.onerror = onEnd;
  window.speechSynthesis.speak(utterance);
}
