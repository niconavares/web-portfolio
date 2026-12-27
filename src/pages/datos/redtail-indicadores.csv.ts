// Los indicadores del caso, para quien quiera meterlos en su SIEM.
import { iocs } from '../../data/home';
const cell = (s: string) => (/[",\n]/.test(s) ? `"${s.replaceAll('"', '""')}"` : s);
export const GET = () => new Response(
  ['type,value,note', ...iocs.map((x) => [x.type, x.value, x.note.en].map(cell).join(','))].join('\r\n') + '\r\n',
  { headers: { 'Content-Type': 'text/csv; charset=utf-8' } },
);
