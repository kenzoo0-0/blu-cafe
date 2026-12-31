/* BLU Coffee & Kitchen content.
 * Replace placeholders with verified details when available.
 * Image paths are relative to index.html.
 */
const responsivePhoto = (name, sizes) => ({
  src: `assets/${name}.jpg`,
  srcset: `assets/${name}-960.webp 960w, assets/${name}-1800.webp 1800w`,
  sizes
});
window.CAFE_CONFIG = {
  name: "BLU Coffee & Kitchen",
  tagline: "Stay a Little Longer.",
  logo: "assets/blu-logo.svg",
  sealText: "BLU · COFFEE · KITCHEN · ",

  hero: {
    eyebrow: "COFFEE & KITCHEN · DAY TO NIGHT",
    headline: "Stay a Little",
    accent: "Longer.",
    description: "Ruang hangat untuk menikmati kopi, berbagi cerita, dan melanjutkan percakapan hingga malam.",
    caption: "01 / ATMOSPHERE REFERENCE",
    image: {
      ...responsivePhoto("coffee-bar", "100vw"),
      alt: "Referensi suasana interior kafe dengan meja kayu dan bar kopi",
      width: 1800, height: 1200
    }
  },
  about: {
    heading: "A place to",
    accent: "slow down.",
    paragraphs: [
      "Di BLU Coffee & Kitchen, bayangkan suasana kayu hangat, cahaya lembut, dan waktu untuk menikmati setiap tegukan.",
      "Dari jeda di siang hari hingga obrolan malam, konsep BLU mengundangmu untuk tinggal sedikit lebih lama."
    ],
    image: {
      ...responsivePhoto("interior", "(max-width: 700px) 100vw, 55vw"),
      alt: "Referensi sudut interior kafe dengan tanaman dan kursi",
      width: 1800, height: 1234
    }
  },
  // Illustrative menu references. Availability and prices remain unconfirmed.
  // Add price and description only when supplied by BLU.
  menuDescription: "Foto referensi menu. Ketersediaan dan harga belum dikonfirmasi.",
  menuEmpty: "Menu dan harga belum tersedia.",
  menuCategories: [
    { id: "food", label: "Food" },
    { id: "drinks", label: "Drinks" }
  ],
  menu: [
    { name: "Beef Lasagna", category: "food", image: { src: "assets/images/beef-lasagna.webp", alt: "Referensi lasagna berlapis dengan keju panggang", width: 720, height: 960 } },
    { name: "Tiramisu", category: "food", image: { src: "assets/images/tiramisu.webp", alt: "Referensi tiramisu berlapis dengan taburan kakao", width: 720, height: 960 } },
    { name: "Caramel Macchiato", category: "drinks", image: { src: "assets/images/caramel-macchiato.webp", alt: "Referensi kopi susu dengan saus karamel", width: 720, height: 960 } },
    { name: "Matcha Latte", category: "drinks", image: { src: "assets/images/matcha-latte.webp", alt: "Referensi matcha latte dengan latte art", width: 720, height: 960 } },
    { name: "Iced Taro Latte", category: "drinks", image: { src: "assets/images/iced-taro-latte.webp", alt: "Referensi minuman taro ungu dengan busa", width: 720, height: 960 } },
    { name: "Strawberry Smoothie", category: "drinks", image: { src: "assets/images/strawberry-smoothie.webp", alt: "Referensi smoothie merah muda dengan stroberi", width: 720, height: 960 } }
  ],

  galleryTitle: "BLU.",
  galleryDescription: "Referensi visual untuk suasana yang diinginkan. Foto ini bersifat ilustratif.",
  gallery: [
    { ...responsivePhoto("cafe-hero", "(max-width: 700px) 100vw, 65vw"), alt: "Referensi bar kopi dengan pencahayaan hangat", caption: "Referensi pencahayaan", width: 1800, height: 1190 },
    { ...responsivePhoto("brew", "(max-width: 700px) 50vw, 35vw"), alt: "Referensi kopi di atas meja", caption: "Referensi kopi", width: 1800, height: 1200 },
    { ...responsivePhoto("interior", "(max-width: 700px) 50vw, 35vw"), alt: "Referensi sudut kafe dengan tanaman dan kursi", caption: "Referensi interior", width: 1800, height: 1234 }
  ],
  location: {
    city: "Jakarta Selatan",
    country: "Indonesia",
    address: ["Jl. Gaharu I No.Kav.25, RT.3/RW.11, Cilandak Barat, Kec. Cilandak, Kota Jakarta Selatan, Daerah Khusus Ibukota Jakarta 12430"],
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Jl.%20Gaharu%20I%20No.Kav.25%2C%20RT.3%2FRW.11%2C%20Cilandak%20Barat%2C%20Kec.%20Cilandak%2C%20Kota%20Jakarta%20Selatan%2C%20Daerah%20Khusus%20Ibukota%20Jakarta%2012430"
  },
  hoursSummary: "Every day · 7:00 AM – 10:00 PM",
  hoursPlaceholder: "Jam buka belum dikonfirmasi.",
  // Add verified rows as { days: "...", time: "..." }.
  hours: [{ days: "Every day", time: "7:00 AM – 10:00 PM" }],
  visit: {
    heading: "Visit",
    accent: "BLU.",
    description: "Temukan alamat, jam buka, dan kontak BLU Coffee & Kitchen."
  },
  contact: {
    email: "",
    whatsapp: "6288221933889",
    whatsappDisplay: "088221933889",
    instagramUrl: ""
  },
  footer: {
    notice: "· Cinematic preview"
  }
};
