// src/types/voice.ts
export interface VoiceRequestFormValues {
  song_title: string;
  voice_style: "male" | "female" | "";
  sheet_file?: File | null;
}
// types.ts
export interface VoiceRequest {
  id: number;
  song_title: string;
  composer?: string | null;
  voice_style: "male" | "female";
  sheet_file?: string | null;
  status: "pending" | "claimed" | "completed" | "cancelled";
  price: number;
  amount:number;
  sheet_submitted: boolean;
  audio_file?: string;
  created_at: string;
  detail?:any
}

