// src/utils/validateVoiceRequest.ts
import type { VoiceRequestFormValues } from "../Pages/types/voice";

export function validateVoiceRequest(values: VoiceRequestFormValues) {
  const errors: Partial<Record<keyof VoiceRequestFormValues, string>> = {};

  if (!values.song_title || values.song_title.length < 3) {
    errors.song_title = "Song title must be at least 3 characters long";
  }

  if (!values.voice_style) {
    errors.voice_style = "Please choose a voice style";
  }

  // Optional: Validate file type
  if (values.sheet_file) {
    const allowed = ["application/pdf", "image/png", "image/jpeg"];
    if (!allowed.includes(values.sheet_file.type)) {
      errors.sheet_file = "Only PDF, PNG, or JPEG files are allowed";
    }
  }

  return errors;
}
