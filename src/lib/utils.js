export function formatRupiah(number) {
  // Validasi input
  if (number === undefined || number === null || isNaN(number)) {
    return "Hubungi Penjual";
  }

  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(number);
}

export function getRandomRating(id) {
  const ratings = [4.5, 4.6, 4.7, 4.8, 4.9, 5.0];
  return ratings[id % ratings.length];
}

export function getRandomSold(id) {
  return Math.floor((id % 50) * 10) + 5;
}
