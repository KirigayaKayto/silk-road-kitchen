// 45000 -> "45 000 UZS"
export function formatPrice(uzs: number): string {
  const withSpaces = String(Math.round(uzs)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return `${withSpaces} UZS`;
}
