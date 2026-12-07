// Sales WhatsApp (6 Dec 2026). Plain module (NOT 'use client'), so server components get the real values.
// Bug 7 Dec 2026: these lived in Lang.tsx ('use client'); a server component then got a client reference
// and the footer link became https://wa.me/function(){throw Error(...)}.
export const WA_NUM = '601174916887'
export const WA_SHOW = '011-7491 6887'
