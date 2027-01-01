'use client';

import { useState } from 'react';

export function Bagikan({ label, tersalin }: { label: string; tersalin: string }) {
  const [sudah, setSudah] = useState(false);
  const bagi = async () => {
    try {
      if (navigator.share) await navigator.share({ title: document.title, url: location.href });
      else { await navigator.clipboard.writeText(location.href); setSudah(true); }
    } catch { /* dibatalkan */ }
  };
  return <button type="button" className="tombol garis" onClick={bagi}><span aria-live="polite">{sudah ? tersalin : label}</span></button>;
}
