import { mountRecorder } from "micro-cues/recorder";
import type { Question } from "./questions.ts";

export function setupSpeaking(root: HTMLElement, question: Question): () => void {
  const panel = root.querySelector<HTMLDetailsElement>("#spoken-practice");
  const read = root.querySelector<HTMLButtonElement>("#read-prompt");
  const feedback = root.querySelector<HTMLElement>("#speech-feedback");
  const recording = root.querySelector<HTMLElement>("#spoken-recorder");
  if (!panel || !read || !feedback || !recording) throw new Error("Missing speaking controls");

  let disposeRecorder: (() => void) | undefined;
  const canRead = Boolean(window.speechSynthesis && window.SpeechSynthesisUtterance);
  let activeLine: SpeechSynthesisUtterance | null = null;
  function stopSpeech(): void {
    if (!activeLine) return;
    activeLine = null;
    window.speechSynthesis.cancel();
  }
  function readPrompt(): void {
    stopSpeech();
    recording?.querySelector("audio")?.pause();
    const speech = new SpeechSynthesisUtterance(question.title + "。" + question.prompt);
    speech.lang = "zh-TW";
    activeLine = speech;
    speech.onend = () => { if (activeLine === speech) activeLine = null; };
    speech.onerror = () => {
      if (activeLine !== speech || !feedback) return;
      activeLine = null;
      feedback.textContent = "裝置無法朗讀，可以直接看題目練習。";
    };
    window.speechSynthesis.speak(speech);
  }
  function close(): void {
    stopSpeech();
    disposeRecorder?.();
    disposeRecorder = undefined;
  }
  function toggle(): void {
    if (!panel?.open) return close();
    if (disposeRecorder || !recording || !read || !feedback) return;
    read.disabled = !canRead;
    feedback.textContent = canRead ? "" : "此裝置無法朗讀，可以直接看題目練習。";
    disposeRecorder = mountRecorder(recording, {
      maxSeconds: 60,
      beforeRecord: stopSpeech,
      beforePlayback: stopSpeech,
      onBusyChange: (busy) => { read.disabled = busy || !canRead; },
    });
  }
  panel.addEventListener("toggle", toggle);
  read.addEventListener("click", readPrompt);
  window.addEventListener("pagehide", stopSpeech);
  return () => {
    close();
    panel.removeEventListener("toggle", toggle);
    read.removeEventListener("click", readPrompt);
    window.removeEventListener("pagehide", stopSpeech);
  };
}
