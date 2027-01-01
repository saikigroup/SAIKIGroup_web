import { notFound } from 'next/navigation';

/** Alamat yang tidak dikenal tetap memakai tampilan 404 situs ini. */
export default function Lain() {
  notFound();
}
