import type { Config } from "tailwindcss";
export default { content:["./app/**/*.{ts,tsx}","./components/**/*.{ts,tsx}"], theme:{extend:{colors:{red:"#e30613", steel:"#d7d7d9", ink:"#070908", smoke:"#111411"},fontFamily:{display:["Arial Black","Arial","sans-serif"]}}}, plugins:[] } satisfies Config;
