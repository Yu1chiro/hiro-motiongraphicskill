// ====== EDIT FILE INI SAJA UNTUK TIAP VIDEO ======
export const FPS = 30;
export const DURATION_SEC = 12; // durasi narasi (detik) -> ganti sesuai prompt
export const TOTAL = Math.round(DURATION_SEC * FPS);
export const AUDIO: string | null = null; // contoh: "narration.mp3" (taruh di folder public/)

// Tempel transkrip faster-whisper APA ADANYA di bawah (satu segmen per baris).
export const TRANSCRIPT = `
[0.00s -> 3.50s] Pernah nggak sih kamu penasaran bagaimana pesawat bisa terbang?
[3.50s -> 7.00s] Rahasianya ada di sayap dan kecepatan.
[7.00s -> 12.00s] Semakin cepat, semakin besar gaya angkatnya.
`;
export const KEYWORDS: string[] = ["pesawat", "sayap", "kecepatan"];
export const THEME = {bg: "#F4F7FB", primary: "#2F5BEA", accent: "#FFB703", text: "#14213D", muted: "#8D99AE", soft: "#DCE6F7"};
