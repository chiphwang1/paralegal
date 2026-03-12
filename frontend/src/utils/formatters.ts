import dayjs from 'dayjs';

export function formatDate(dateStr: string | null | undefined): string {
  if (!dateStr) return '-';
  return dayjs(dateStr).format('YYYY-MM-DD HH:mm');
}

export function truncateId(id: string | null | undefined): string {
  if (!id) return '-';
  const parts = id.split('.');
  const last = parts[parts.length - 1];
  return last.length > 12 ? `...${last.slice(-12)}` : last;
}

export function formatStatus(state: string): string {
  return state.replace(/_/g, ' ');
}
