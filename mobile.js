const mobileApp = document.querySelector("#mobile-app");

const nav = `
  <nav class="mobile-nav">
    <button data-page="dashboard">Dashboard</button>
    <button data-page="form">Buat Pengaduan</button>
    <button data-page="list">Pengaduan Saya</button>
  </nav>
`;

const mobilePages = {
  login: () => `
    <div class="mobile-banner">
      <small>Portal Resmi Manajemen Kos</small>
      <h1>Kenyamanan Hunian Terjamin & Responsif</h1>
      <p>Laporkan kendala fasilitas kos kepada pengelola.</p>
    </div>

    <section class="mobile-card">
      <h2>Masuk ke KostCare</h2>
      <p>Akun disediakan oleh pengelola kos.</p>

      <label for="email">Email / ID Penghuni</label>
      <input
        id="email"
        type="text"
        placeholder="contoh: nisa@kostcare.id"
      >

      <label for="password">Kata Sandi</label>
      <input
        id="password"
        type="password"
        placeholder="Masukkan kata sandi"
      >

      <button class="mobile-button" data-page="dashboard">
        Masuk ke Akun
      </button>
    </section>
  `,

  dashboard: () => `
    ${nav}

    <div class="mobile-banner">
      <small>Kamar A03 · Gedung Melati</small>
      <h1>Halo, Nisa</h1>
      <p>Pantau status perbaikan fasilitas kos Anda.</p>

      <button class="mobile-button" data-page="form">
        + Buat Pengaduan Baru
      </button>
    </div>

    <section class="mobile-card">
      <h2>Ringkasan Pengaduan</h2>

      <div class="mobile-stats">
        <div class="mobile-stat">
          Total Pengaduan
          <strong>3</strong>
        </div>

        <div class="mobile-stat">
          Menunggu
          <strong>1</strong>
        </div>

        <div class="mobile-stat">
          Diproses
          <strong>1</strong>
        </div>

        <div class="mobile-stat">
          Selesai
          <strong>1</strong>
        </div>
      </div>
    </section>

    <section class="mobile-card">
      <h2>Laporan Terbaru</h2>
      <strong>Keran kamar mandi bocor</strong>
      <p>Kamar A03 · KC-001</p>
      <span class="status">Diproses</span>

      <button class="mobile-button" data-page="detail">
        Lihat Detail
      </button>
    </section>
  `,

  form: () => `
    ${nav}

    <section class="mobile-card">
      <h2>Form Pengaduan Kerusakan Fasilitas</h2>
      <p>Isi informasi kerusakan agar pengelola dapat menindaklanjuti.</p>

      <form id="complaint-form">
        <label for="title">Judul Pengaduan</label>
        <input
          id="title"
          value="Keran wastafel bocor dan rembes ke lantai"
          minlength="5"
          required
        >

        <label for="category">Kategori Kerusakan</label>
        <select id="category">
          <option>Air dan Plumbing</option>
          <option>Listrik</option>
          <option>Pintu dan Kunci</option>
          <option>Lainnya</option>
        </select>

        <label for="room">Lokasi / Nomor Kamar</label>
        <input id="room" value="Kamar A03" readonly>

        <label for="description">Deskripsi Kerusakan</label>
        <textarea id="description" required>Keran air menetes dan membasahi lantai.</textarea>

        <label for="photo">
          Unggah Foto Bukti Kerusakan (opsional)
        </label>
        <input
          id="photo"
          type="file"
          accept="image/png,image/jpeg"
        >

        <button class="mobile-button" type="submit">
          Kirim Pengaduan
        </button>
      </form>
    </section>
  `,

  list: () => `
    ${nav}

    <section class="mobile-card">
      <h2>Daftar Pengaduan Saya</h2>
      <p>Riwayat laporan kerusakan fasilitas kos.</p>

      <div class="mobile-list-item">
        <strong>KC-001 · Keran kamar mandi bocor</strong>
        <p>Kamar A03 · Air dan Plumbing</p>
        <span class="status">Diproses</span>

        <button class="mobile-button" data-page="detail">
          Lihat Detail
        </button>
      </div>

      <div class="mobile-list-item">
        <strong>KC-002 · Lampu kamar mati</strong>
        <p>Menunggu penanganan</p>
      </div>

      <div class="mobile-list-item">
        <strong>KC-003 · Kunci pintu sulit diputar</strong>
        <p>Selesai</p>
      </div>
    </section>
  `,

  detail: () => `
    ${nav}

    <button class="mobile-back" data-page="list">
      ← Kembali ke Pengaduan Saya
    </button>

    <section class="mobile-card">
      <span class="status">Diproses</span>
      <h2>Keran kamar mandi bocor</h2>
      <p>Nomor laporan KC-001 · Kamar A03</p>

      <strong>Kategori</strong>
      <p>Air dan Plumbing</p>

      <strong>Deskripsi Kerusakan</strong>
      <p>
        Keran kamar mandi tetap menetes meskipun sudah ditutup rapat.
      </p>
    </section>

    <section class="mobile-card">
      <h2>Riwayat Penanganan</h2>
      <p><strong>08.00 WIB · Laporan dikirim</strong></p>
      <p><strong>09.00 WIB · Diproses</strong></p>
      <p>Pengelola sedang mengatur pemeriksaan keran.</p>
    </section>
  `,

  admin: () => `
    <section class="mobile-card">
      <h2>Dashboard Admin</h2>
      <p>Halo, Bu Maya. Pantau pengaduan fasilitas kos.</p>

      <div class="mobile-stats">
        <div class="mobile-stat">
          Total
          <strong>3</strong>
        </div>

        <div class="mobile-stat">
          Menunggu
          <strong>1</strong>
        </div>

        <div class="mobile-stat">
          Diproses
          <strong>1</strong>
        </div>

        <div class="mobile-stat">
          Selesai
          <strong>1</strong>
        </div>
      </div>
    </section>

    <section class="mobile-card">
      <h2>Semua Pengaduan Kos</h2>
      <strong>KC-001 · Keran kamar mandi bocor</strong>
      <p>Nisa · Kamar A03</p>
      <span class="status">Diproses</span>

      <button class="mobile-button" data-page="adminDetail">
        Lihat Detail
      </button>
    </section>
  `,

  adminDetail: () => `
    <button class="mobile-back" data-page="admin">
      ← Kembali ke Semua Pengaduan
    </button>

    <section class="mobile-card">
      <h2>Keran kamar mandi bocor</h2>
      <p>KC-001 · Nisa · Kamar A03</p>
      <span class="status">Diproses</span>

      <p>
        Keran kamar mandi tetap menetes meskipun sudah ditutup rapat.
      </p>
    </section>

    <section class="mobile-card">
      <h2>Kelola Status Penanganan</h2>

      <label for="status">Pilih Status</label>
      <select id="status">
        <option>Diproses</option>
        <option>Menunggu</option>
        <option>Selesai</option>
      </select>

      <label for="note">Catatan Penanganan</label>
      <textarea id="note">Pengelola sedang mengatur pemeriksaan keran.</textarea>

      <button class="mobile-button" id="save-status">
        Simpan Perubahan Status
      </button>

      <p id="status-message" role="status"></p>
    </section>
  `
};

function renderMobile() {
  const name = location.hash.slice(1);
  const page = mobilePages[name] || mobilePages.login;

  mobileApp.innerHTML = page();
}

mobileApp.addEventListener("click", (event) => {
  const button = event.target.closest("[data-page]");

  if (button) {
    show(button.dataset.page);
    renderMobile();
    window.scrollTo(0, 0);
  }

  if (event.target.id === "save-status") {
    document.querySelector("#status-message").textContent =
      "Status contoh telah dipilih untuk sesi ini.";
  }
});

mobileApp.addEventListener("submit", (event) => {
  if (event.target.id === "complaint-form") {
    event.preventDefault();

    show("list");
    renderMobile();
    window.scrollTo(0, 0);
  }
});

window.addEventListener("hashchange", renderMobile);

document.querySelector("#restart").addEventListener("click", renderMobile);
document.querySelector("#admin").addEventListener("click", renderMobile);

renderMobile();