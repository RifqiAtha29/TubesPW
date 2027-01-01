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
    nama: "Depok Futsal Center",
    jenis: "Futsal",
    lokasi: "Depok, Jawa Barat",
    harga: 140000,
    deskripsi:
      "Depok Futsal Center memiliki dua lapangan futsal indoor berlantai interlock yang lentur dan menyerap benturan, sehingga nyaman dimainkan berjam-jam tanpa membuat kaki cepat pegal. Jaring pengaman setinggi langit-langit menjaga bola tetap di dalam area permainan. Banyak dipakai mahasiswa dan komunitas sekitar untuk latihan sore hari maupun pertandingan persahabatan di akhir pekan. Tersedia area parkir, toilet, mushola, dan kantin yang menjual makanan ringan serta minuman dingin.",
    fasilitas: ["Parkir", "Toilet", "Kantin", "Mushola"],
  },
  {
    nama: "Surabaya Futsal Hub",
    jenis: "Futsal",
    lokasi: "Surabaya, Jawa Timur",
    harga: 160000,
    deskripsi:
      "Surabaya Futsal Hub adalah lapangan futsal indoor berpendingin dengan rumput sintetis tebal yang rata dan pencahayaan LED yang merata di seluruh area. Cocok untuk turnamen antar kantor, latihan klub, maupun bermain santai bersama teman di malam hari. Ruang ganti dengan loker dan kamar mandi yang bersih membuat pemain bisa langsung pulang dalam keadaan segar. Tersedia Wi-Fi, kantin, dan area parkir yang luas untuk mobil maupun motor.",
    fasilitas: ["Parkir", "Toilet", "Ruang Ganti", "Wi-Fi", "Kantin"],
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
    nama: "Tangerang Rally Badminton",
    jenis: "Badminton",
    lokasi: "Tangerang, Banten",
    harga: 80000,
    deskripsi:
      "Tangerang Rally Badminton adalah gedung olahraga dengan enam lapangan badminton berlantai karpet standar turnamen dan pencahayaan yang tidak menyilaukan. Jumlah lapangan yang banyak membuat jadwal bermain lebih fleksibel, termasuk untuk latihan klub dan turnamen antar perusahaan. Ruang tunggu yang lapang dilengkapi tempat duduk dan Wi-Fi bagi pemain yang menunggu giliran. Tersedia area parkir, toilet, mushola, dan kantin di lantai dasar.",
    fasilitas: ["Parkir", "Toilet", "Mushola", "Wi-Fi", "Kantin"],
  },
  {
    nama: "Yogyakarta Shuttle Hall",
    jenis: "Badminton",
    lokasi: "Yogyakarta, DI Yogyakarta",
    harga: 70000,
    deskripsi:
      "Yogyakarta Shuttle Hall populer di kalangan mahasiswa karena harga sewanya yang bersahabat dan lokasinya dekat dengan banyak kampus. Lapangannya berlantai kayu dengan garis yang jelas, net terawat, dan ventilasi yang baik sehingga ruangan tidak pengap. Cocok untuk bermain ganda bersama teman, latihan rutin UKM, maupun pertandingan antar jurusan. Ada toilet, mushola, kantin, dan area parkir motor yang luas.",
    fasilitas: ["Parkir", "Toilet", "Mushola", "Kantin"],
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
    nama: "Surabaya Dunk Arena",
    jenis: "Basket",
    lokasi: "Surabaya, Jawa Timur",
    harga: 130000,
    deskripsi:
      "Surabaya Dunk Arena adalah lapangan basket indoor dengan lantai kayu parket yang memantulkan bola dengan baik dan terasa mantap di kaki saat berlari maupun melompat. Papan pantul akrilik dan ring berstandar kompetisi membuat latihan terasa seperti pertandingan sungguhan. Tribun di kedua sisi lapangan memuat puluhan penonton, cocok untuk pertandingan antar sekolah atau kampus. Ada ruang ganti dengan loker, toilet, kantin, dan area parkir yang luas.",
    fasilitas: ["Parkir", "Toilet", "Ruang Ganti", "Kantin"],
  },
  {
    nama: "Jakarta Slam Court",
    jenis: "Basket",
    lokasi: "Jakarta Selatan, DKI Jakarta",
    harga: 160000,
    deskripsi:
      "Jakarta Slam Court adalah lapangan basket indoor berpendingin di Jakarta Selatan dengan lantai akrilik anti slip dan marka lengkap untuk pertandingan resmi. Pencahayaan yang terang dan merata cocok untuk latihan malam setelah jam kerja. Sering dipakai komunitas basket kantor untuk liga internal dan pertandingan persahabatan di akhir pekan. Tersedia ruang ganti, toilet, Wi-Fi, kantin, dan area parkir basement.",
    fasilitas: ["Parkir", "Toilet", "Ruang Ganti", "Wi-Fi", "Kantin"],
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
    nama: "Malang Spike Arena",
    jenis: "Voli",
    lokasi: "Malang, Jawa Timur",
    harga: 90000,
    deskripsi:
      "Malang Spike Arena berada di kota yang sejuk sehingga bermain voli terasa lebih nyaman dan tidak cepat lelah. Lapangan indoornya berlantai vinyl dengan net yang ketinggiannya dapat disesuaikan, dan area yang lega di sekeliling garis batas untuk menyelamatkan bola. Sering dipakai klub voli sekolah dan komunitas untuk latihan rutin maupun pertandingan persahabatan. Tersedia toilet, mushola, kantin, dan area parkir yang cukup luas.",
    fasilitas: ["Parkir", "Toilet", "Mushola", "Kantin"],
  },
  {
    nama: "Bali Beach Volley",
    jenis: "Voli",
    lokasi: "Denpasar, Bali",
    harga: 100000,
    deskripsi:
      "Bali Beach Volley adalah lapangan voli pasir yang berjarak beberapa langkah dari pantai, dengan angin laut yang menyejukkan saat bermain di sore hari. Pasirnya halus, diayak rutin, dan bebas dari benda tajam sehingga aman untuk bermain tanpa alas kaki. Cocok untuk bermain santai bersama teman, turnamen kecil antar komunitas, maupun latihan fisik yang lebih menantang daripada lapangan biasa. Tersedia toilet, kantin yang menjual kelapa muda dan camilan, serta area parkir.",
    fasilitas: ["Parkir", "Toilet", "Kantin"],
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
  {
    nama: "Surabaya Grand Tennis",
    jenis: "Tenis",
    lokasi: "Surabaya, Jawa Timur",
    harga: 190000,
    deskripsi:
      "Surabaya Grand Tennis memiliki dua lapangan hard court dengan permukaan akrilik yang rata, garis yang jelas, dan pagar pengaman mengelilingi seluruh area. Pencahayaan malam yang terang membuat lapangan tetap nyaman dipakai setelah jam kerja. Cocok untuk latihan teknik, pertandingan tunggal dan ganda, maupun les privat bersama pelatih. Tersedia ruang ganti, toilet, kantin, Wi-Fi, dan area parkir yang luas.",
    fasilitas: ["Parkir", "Toilet", "Ruang Ganti", "Kantin", "Wi-Fi"],
  },
  {
    nama: "Yogyakarta Tennis Park",
    jenis: "Tenis",
    lokasi: "Yogyakarta, DI Yogyakarta",
    harga: 150000,
    deskripsi:
      "Yogyakarta Tennis Park adalah lapangan tenis outdoor di tengah area hijau yang rindang, sehingga suasana bermain terasa tenang dan teduh. Permukaannya hard court dengan perawatan rutin dan net yang selalu diperiksa sebelum dipakai. Harga sewanya terjangkau, cocok untuk pemain pemula, mahasiswa, maupun keluarga yang ingin mencoba tenis. Ada toilet, kantin, mushola, dan area parkir yang lapang.",
    fasilitas: ["Parkir", "Toilet", "Kantin", "Mushola"],
  },
  {
    nama: "Bogor Green Tennis",
    jenis: "Tenis",
    lokasi: "Bogor, Jawa Barat",
    harga: 170000,
    deskripsi:
      "Bogor Green Tennis menawarkan lapangan tenis rumput sintetis yang lembut di sendi dan memberi pantulan bola yang lebih lambat, sehingga reli lebih panjang dan nyaman untuk pemain segala usia. Udara Bogor yang sejuk membuat bermain lebih lama tanpa cepat kelelahan. Perawatan permukaan dilakukan setiap hari, termasuk penyikatan dan penggarisan ulang. Tersedia ruang ganti, toilet, kantin, dan area parkir yang luas.",
    fasilitas: ["Parkir", "Toilet", "Ruang Ganti", "Kantin"],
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