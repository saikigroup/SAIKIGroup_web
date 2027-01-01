import { Archivo, Atkinson_Hyperlegible_Next, Inter, JetBrains_Mono, Literata, Sora, Space_Grotesk } from 'next/font/google';

/** Huruf asli tiap produk, sama dengan yang dipakai di situs produknya. Hanya dimuat di halaman detail produk. */
const sora = Sora({ subsets: ['latin'], variable: '--h-sora', preload: false });
const atkinson = Atkinson_Hyperlegible_Next({ subsets: ['latin'], variable: '--h-atkinson', preload: false });
const grotesk = Space_Grotesk({ subsets: ['latin'], variable: '--h-grotesk', preload: false });
const inter = Inter({ subsets: ['latin'], variable: '--h-inter', preload: false });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--h-mono', preload: false });
const archivo = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--h-archivo', preload: false });
const literata = Literata({ subsets: ['latin'], variable: '--h-literata', preload: false });

export const HURUF_PRODUK: Record<string, string> = {
  cargogrid: `${grotesk.variable} ${inter.variable} ${mono.variable}`,
  'jobseek-studio': inter.variable,
  apick: `${sora.variable} ${atkinson.variable}`,
  luluscpns: `${archivo.variable} ${literata.variable}`,
};
