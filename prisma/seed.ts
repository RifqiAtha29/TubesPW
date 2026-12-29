import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../app/generated/prisma/client";

const connectionString = process.env.DATABASE_URL;
if (!connectionString) throw new Error("DATABASE_URL belum dikonfigurasi");

const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString }) });

const JENIS = ["Futsal", "Badminton", "Basket", "Voli", "Tenis"];
const FASILITAS = ["Parkir", "Toilet", "Kantin", "Mushola", "Ruang Ganti", "Wi-Fi"];

const LAPANGAN = [
  {
    nama: "Arena Futsal Premium",
    jenis: "Futsal",
    lokasi: "Bandung, Jawa Barat",
    harga: 150000,
    deskripsi:
      "Arena Futsal Premium menawarkan lapangan futsal indoor dengan rumput sintetis berkualitas tinggi yang nyaman untuk bermain dan aman bagi sendi. Pencahayaan lampu yang terang dan merata membuat pertandingan tetap seru, baik untuk latihan rutin, sparring antar tim, maupun turnamen kecil bersama teman kantor atau komunitas. Tersedia ruang ganti yang bersih, area parkir yang luas, dan kantin yang siap melengkapi waktu istirahat di sela pertandingan. Lokasinya mudah dijangkau dari pusat kota Bandung sehingga cocok untuk bermain sepulang kerja maupun di akhir pekan.",
    fasilitas: ["Parkir", "Toilet", "Kantin", "Ruang Ganti"],
  },
  {
    nama: "Grand Badminton Center",
    jenis: "Badminton",
    lokasi: "Bandung, Jawa Barat",
    harga: 75000,
    deskripsi:
      "Grand Badminton Center menyediakan lapangan badminton indoor dengan lantai karpet standar turnamen yang empuk dan tidak licin, sehingga pergerakan lebih leluasa dan risiko cedera lebih kecil. Ruangannya luas dengan sirkulasi udara yang baik dan pencahayaan yang tidak menyilaukan pemain. Cocok untuk bermain santai bersama keluarga, latihan rutin klub, hingga persiapan menjelang pertandingan. Di lokasi tersedia mushola, toilet, area parkir, serta jaringan Wi-Fi untuk menunggu giliran bermain.",
    fasilitas: ["Parkir", "Toilet", "Mushola", "Wi-Fi"],
  },
  {
    nama: "Urban Basketball Court",
    jenis: "Basket",
    lokasi: "Cimahi, Jawa Barat",
    harga: 120000,
    deskripsi:
      "Urban Basketball Court adalah lapangan basket outdoor dengan ring berstandar dan permukaan lapangan yang rata, nyaman untuk latihan menembak, permainan setengah lapangan, maupun pertandingan penuh. Area tribun di sisi lapangan memungkinkan teman dan penonton ikut menyaksikan dan memberi dukungan. Suasananya terbuka dan santai, cocok untuk komunitas basket, latihan tim sekolah, atau sekadar bermain bersama di sore hari. Tersedia area parkir, toilet, dan kantin yang menjual makanan serta minuman ringan.",
    fasilitas: ["Parkir", "Toilet", "Kantin"],
  },
  {
    nama: "Lembang Futsal Arena",
    jenis: "Futsal",
    lokasi: "Lembang, Jawa Barat",
    harga: 130000,
    deskripsi:
      "Lembang Futsal Arena berada di kawasan sejuk Lembang, sehingga bermain terasa lebih segar tanpa cepat kelelahan karena panas. Lapangannya berlantai vinyl standar kompetisi dengan jaring pengaman yang rapat di seluruh sisi. Cocok untuk pertandingan antar kelas, acara komunitas, maupun latihan rutin tim. Tersedia mushola, kantin, dan area parkir yang cukup untuk beberapa mobil dan banyak motor.",
    fasilitas: ["Parkir", "Mushola", "Kantin", "Toilet"],
  },
  {
    nama: "Bekasi Indoor Futsal",
    jenis: "Futsal",
    lokasi: "Bekasi, Jawa Barat",
    harga: 175000,
    deskripsi:
      "Bekasi Indoor Futsal adalah lapangan futsal tertutup dengan pendingin ruangan, jadi bermain tetap nyaman di tengah cuaca panas atau hujan. Rumput sintetisnya tebal dan rata, dilengkapi pencahayaan LED yang terang untuk jam malam. Ruang ganti dengan loker, kamar mandi bersih, dan Wi-Fi tersedia bagi pemain yang ingin bersantai sebelum atau sesudah pertandingan. Sering dipakai untuk turnamen antar kantor di akhir pekan.",
    fasilitas: ["Parkir", "Toilet", "Ruang Ganti", "Wi-Fi", "Kantin"],
  },
  {
    nama: "Dago Badminton Hall",
    jenis: "Badminton",
    lokasi: "Bandung, Jawa Barat",
    harga: 90000,
    deskripsi:
      "Dago Badminton Hall memiliki empat lapangan badminton dengan lantai kayu yang dipernis halus dan pantulan shuttlecock yang stabil. Langit-langit yang tinggi membuat bola lambung dan smash dapat dimainkan tanpa terhalang. Cocok untuk pemain pemula sampai menengah yang ingin latihan teknik atau bermain ganda bersama teman. Ada mushola, toilet, dan kantin kecil di dalam gedung.",
    fasilitas: ["Parkir", "Toilet", "Mushola", "Kantin"],
  },
  {
    nama: "Bogor Smash Badminton",
    jenis: "Badminton",
    lokasi: "Bogor, Jawa Barat",
    harga: 65000,
    deskripsi:
      "Bogor Smash Badminton adalah pilihan hemat dengan harga sewa terjangkau tanpa mengorbankan kenyamanan bermain. Lapangannya berlantai karpet dengan garis yang jelas dan net yang terawat. Cocok untuk pelajar, mahasiswa, atau komunitas yang bermain rutin di sore hari sepulang aktivitas. Lokasinya mudah dicapai dari pusat Kota Bogor, dengan area parkir motor yang luas.",
    fasilitas: ["Parkir", "Toilet", "Wi-Fi"],
  },
  {
    nama: "Depok Hoops Arena",
    jenis: "Basket",
    lokasi: "Depok, Jawa Barat",
    harga: 140000,
    deskripsi:
      "Depok Hoops Arena adalah lapangan basket semi-indoor dengan atap peneduh sehingga tetap bisa dipakai saat terik maupun gerimis. Lantainya dari bahan akrilik anti slip dengan marka lengkap untuk pertandingan resmi. Papan pantul dari kaca yang kokoh dan ring dengan per memberi sensasi bermain seperti di arena sungguhan. Tersedia ruang ganti, toilet, dan kantin yang buka sepanjang jam operasional.",
    fasilitas: ["Parkir", "Toilet", "Ruang Ganti", "Kantin"],
  },
  {
    nama: "Cimahi Streetball Park",
    jenis: "Basket",
    lokasi: "Cimahi, Jawa Barat",
    harga: 95000,
    deskripsi:
      "Cimahi Streetball Park adalah lapangan basket outdoor bergaya streetball dengan dua ring dan area bermain yang luas. Suasananya akrab dan ramai, favorit komunitas basket lokal untuk bermain pickup game di sore dan malam hari. Lampu sorot di sekeliling lapangan membuat permainan malam tetap nyaman. Ada tempat duduk di pinggir lapangan, toilet, dan mushola kecil.",
    fasilitas: ["Parkir", "Toilet", "Mushola"],
  },
  {
    nama: "Sabuga Volley Court",
    jenis: "Voli",
    lokasi: "Bandung, Jawa Barat",
    harga: 110000,
    deskripsi:
      "Sabuga Volley Court menyediakan lapangan bola voli indoor dengan lantai parket yang meredam benturan, nyaman untuk smash, blok, maupun menyelamatkan bola dengan meluncur. Tiang net bisa diatur tingginya sehingga bisa dipakai untuk permainan putra, putri, maupun campuran. Langit-langitnya tinggi dan pencahayaannya merata, cocok untuk latihan klub, pertandingan antar angkatan, atau turnamen kecil. Tersedia ruang ganti, toilet, area parkir, dan kantin di sisi gedung.",
    fasilitas: ["Parkir", "Toilet", "Ruang Ganti", "Kantin"],
  },
  {
    nama: "Pantai Voli Ciputat",
    jenis: "Voli",
    lokasi: "Tangerang Selatan, Banten",
    harga: 85000,
    deskripsi:
      "Pantai Voli Ciputat adalah lapangan voli pasir bergaya pantai yang cocok untuk bermain santai maupun latihan fisik karena pasir membuat setiap lompatan dan gerakan lebih menantang. Pasirnya diayak dan diratakan secara rutin agar bersih dari benda tajam. Suasananya ramai dan akrab, favorit komunitas untuk bermain berempat atau berenam di sore hari. Disediakan area parkir, toilet, dan mushola kecil di dekat lapangan.",
    fasilitas: ["Parkir", "Toilet", "Mushola"],
  },
  {
    nama: "Cibubur Volley Hall",
    jenis: "Voli",
    lokasi: "Jakarta Timur, DKI Jakarta",
    harga: 95000,
    deskripsi:
      "Cibubur Volley Hall memiliki dua lapangan voli indoor berlantai vinyl dengan sirkulasi udara yang baik dan pencahayaan tidak menyilaukan. Cocok untuk latihan klub, turnamen antar RW, maupun bermain santai bersama teman kantor di akhir pekan. Tersedia bola dan net cadangan yang bisa dipinjam, serta tribun kecil bagi penonton. Ada kantin, toilet, mushola, dan area parkir yang luas.",
    fasilitas: ["Parkir", "Toilet", "Mushola", "Kantin"],
  },
  {
    nama: "Bandung Tennis Club",
    jenis: "Tenis",
    lokasi: "Bandung, Jawa Barat",
    harga: 200000,
    deskripsi:
      "Bandung Tennis Club memiliki lapangan tenis hard court berstandar dengan permukaan rata dan pantulan bola yang konsisten, sehingga cocok untuk latihan teknik maupun pertandingan tunggal dan ganda. Garis lapangan jelas, net terawat, dan pagar pengaman mengelilingi seluruh area. Tersedia ruang ganti, toilet, area parkir yang luas, dan kantin yang menjual minuman dingin untuk melepas lelah. Cocok untuk pemain pemula yang ingin belajar maupun pemain berpengalaman yang mencari lapangan tenang.",
    fasilitas: ["Parkir", "Toilet", "Ruang Ganti", "Kantin", "Wi-Fi"],
  },
  {
    nama: "Cikini Clay Tennis",
    jenis: "Tenis",
    lokasi: "Jakarta Pusat, DKI Jakarta",
    harga: 180000,
    deskripsi:
      "Cikini Clay Tennis menawarkan lapangan tenis tanah liat yang lebih lembut di sendi dan memberi permainan yang lebih lambat, sehingga reli menjadi lebih panjang dan seru. Perawatan permukaan dilakukan setiap hari, mulai dari penyiraman, penyapuan, hingga penggarisan ulang. Lokasinya strategis di pusat kota sehingga mudah dicapai dari kantor maupun kampus. Ada kantin, toilet, dan area parkir bagi pemain dan penonton.",
    fasilitas: ["Parkir", "Toilet", "Kantin"],
  },
];

async function main() {
  for (const nama of JENIS) {
    await prisma.jenisLapangan.upsert({ where: { nama }, update: {}, create: { nama } });
  }
  for (const nama of FASILITAS) {
    await prisma.fasilitas.upsert({ where: { nama }, update: {}, create: { nama } });
  }

  for (const l of LAPANGAN) {
    const sudahAda = await prisma.lapangan.findFirst({ where: { nama: l.nama } });
    if (sudahAda) {
      await prisma.lapangan.update({
        where: { id: sudahAda.id },
        data: { deskripsi: l.deskripsi },
      });
      continue;
    }

    const jenis = await prisma.jenisLapangan.findUniqueOrThrow({ where: { nama: l.jenis } });
    const fasilitas = await prisma.fasilitas.findMany({ where: { nama: { in: l.fasilitas } } });

    await prisma.lapangan.create({
      data: {
        nama: l.nama,
        deskripsi: l.deskripsi,
        lokasi: l.lokasi,
        hargaPerJam: l.harga,
        jenisLapanganId: jenis.id,
        fasilitas: {
          create: fasilitas.map((f) => ({ fasilitasId: f.id })),
        },
      },
    });
  }
  console.log("Seed selesai.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());