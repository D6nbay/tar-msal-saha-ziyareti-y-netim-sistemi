// ISO formatındaki tarih metnini Türkçe gün.ay.yıl biçimine çevirir.
export function formatDate(value: string): string {
  return new Date(value).toLocaleDateString("tr-TR");
}