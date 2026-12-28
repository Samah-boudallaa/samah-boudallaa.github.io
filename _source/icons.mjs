const paths={
arrow:'<path d="M4 12h16m-7-7 7 7-7 7"/>',
back:'<path d="M20 12H4m7-7-7 7 7 7"/>',
up:'<path d="M12 20V4m-7 7 7-7 7 7"/>',
down:'<path d="M12 4v16m-7-7 7 7 7-7"/>',
out:'<path d="M5 19 19 5M6 5h13v13"/>',
dl:'<path d="M12 2v13m-5-5 5 5 5-5M3 15v5h18v-5"/>',
moon:'<path d="M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z"/>',
sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
search:'<circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5"/>',
menu:'<path d="M2 8h20M2 16h20"/>',close:'<path d="m5 5 14 14M5 19 19 5"/>',
copy:'<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M15 5V4a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v12h2"/>',
pause:'<path d="M8 5v14m8-14v14" stroke-width="3"/>', play:'<path d="m6 4 14 8-14 8Z" fill="currentColor"/>',
zoom:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M7 10h6m-3-3v6"/>',
pin:'<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
gh:'<path stroke="none" fill="currentColor" d="M12 .7A11.6 11.6 0 0 0 8.33 23.3c.58.1.79-.25.79-.56v-2.16c-3.23.7-3.91-1.37-3.91-1.37-.53-1.35-1.3-1.7-1.3-1.7-1.06-.72.08-.71.08-.71 1.17.08 1.79 1.2 1.79 1.2 1.04 1.78 2.72 1.27 3.39.98.1-.75.41-1.27.74-1.56-2.58-.29-5.29-1.29-5.29-5.74 0-1.27.45-2.31 1.2-3.12-.12-.3-.52-1.49.11-3.1 0 0 .98-.31 3.19 1.2a11.1 11.1 0 0 1 5.8 0c2.22-1.51 3.19-1.2 3.19-1.2.64 1.61.24 2.8.12 3.1.75.81 1.19 1.85 1.19 3.12 0 4.46-2.71 5.44-5.3 5.73.42.36.79 1.07.79 2.16v3.17c0 .31.21.67.8.56A11.6 11.6 0 0 0 12 .7Z"/>',
in:'<path stroke="none" fill="currentColor" d="M20.5 1h-17A2.5 2.5 0 0 0 1 3.5v17A2.5 2.5 0 0 0 3.5 23h17a2.5 2.5 0 0 0 2.5-2.5v-17A2.5 2.5 0 0 0 20.5 1ZM7.7 19.7H4.4V9h3.3ZM6.05 7.5a1.92 1.92 0 1 1 0-3.84 1.92 1.92 0 0 1 0 3.84Zm13.7 12.2h-3.33v-5.2c0-1.24-.02-2.83-1.72-2.83-1.73 0-2 1.35-2 2.74v5.29H9.38V9h3.18v1.46h.04a3.5 3.5 0 0 1 3.15-1.73c3.37 0 4 2.22 4 5.11Z"/>',
db:'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14a8 3 0 0 0 16 0V5M4 12a8 3 0 0 0 16 0"/>',
stream:'<path d="M2 12h4l3-9 5 18 3-9h5"/>',
chart:'<path d="M3 3v18h18M8 16v-5m5 5V5m5 11V8"/>',
code:'<path d="m7 7-5 5 5 5M17 7l5 5-5 5M14 3l-4 18"/>',
nodes:'<circle cx="5" cy="12" r="3"/><circle cx="19" cy="5" r="3"/><circle cx="19" cy="19" r="3"/><path d="m8 11 8-5m-8 7 8 5"/>'
};
export function icon(name) {
 return `<svg class="icon i-${name}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${paths[name]}</svg>`;
}
