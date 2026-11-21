export function cn(
  ...classes: Array<string | false | null | undefined>
): string {
  return classes.filter(Boolean).join(" ");
}

export function isActivePath(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export function formatDate(iso: string): string {
  const [year, month, day] = iso.split("-");
  const monthName = months[Number(month) - 1];
  if (!year || !monthName || !day) return iso;
  return `${monthName} ${Number(day)}, ${year}`;
}

export function formatPrice(amount: number, symbol: string): string {
  return `${symbol}${amount.toLocaleString("en-US")}`;
}
