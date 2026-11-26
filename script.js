const screens = {
  login: {
    image: "assets/login.png",
    alt: "Halaman masuk KostCare",
    hint: "Pilih Masuk ke Akun untuk mencoba alur penghuni.",
    controls: [
      ["field", "Email atau ID", 47, 38, 39, 5],
      ["password", "Kata sandi", 47, 47, 39, 5],
      ["link", "Masuk ke Akun", 47, 58, 39, 6, "dashboard"]
    ]
  },

  dashboard: {
    image: "assets/dashboard.png",
    alt: "Dashboard penghuni",
    hint: "Pilih Buat Pengaduan atau Pengaduan Saya.",
    controls: [
      ["link", "Buat pengaduan baru", 76, 10, 19, 5, "form"],
      ["link", "Buat pengaduan", 2, 16, 20, 4, "form"],
      ["link", "Pengaduan saya", 2, 19, 20, 4, "list"],
      ["link", "Lihat semua pengaduan", 54, 37, 17, 4, "list"],
      ["link", "Keluar", 2, 53, 9, 4, "login"]
    ]
  },

  form: {
    image: "assets/form.png",
    alt: "Form pengaduan kerusakan fasilitas",
    hint: "Formulir menampilkan contoh pengaduan keran bocor. Pilih Kirim Pengaduan untuk melanjutkan.",
    controls: [
      [
        "field",
        "Judul pengaduan",
        26, 20, 39, 4,
        "Keran wastafel bocor dan rembes ke lantai"
      ],
      [
        "area",
        "Deskripsi kerusakan",
        26, 35, 39, 9,
        "Keran air menetes dan membasahi lantai."
      ],
      ["link", "Kirim pengaduan", 51, 69, 15, 4, "list"],
      ["link", "Batal", 44, 69, 6, 4, "dashboard"],
      ["link", "Dashboard", 2, 14, 18, 4, "dashboard"],
      ["link", "Pengaduan saya", 2, 20, 18, 4, "list"]
    ]
  },

  list: {
    image: "assets/list.png",
    alt: "Daftar pengaduan saya",
    hint: "Pilih Lihat Detail untuk melihat penanganan pengaduan.",
    controls: [
      ["link", "Lihat detail laporan KC-001", 88, 40, 10, 5, "detail"],
      ["link", "Buat pengaduan", 81, 20, 15, 5, "form"],
      ["link", "Dashboard", 2, 16, 19, 5, "dashboard"],
      ["link", "Buat pengaduan menu", 2, 21, 19, 5, "form"]
    ]
  },

  detail: {
    image: "assets/detail.png",
    alt: "Detail pengaduan penghuni",
    hint: "Lihat status dan riwayat penanganan pengaduan.",
    controls: [
      ["link", "Kembali ke pengaduan saya", 25, 4, 22, 4, "list"],
      ["link", "Dashboard", 2, 10, 20, 4, "dashboard"],
      ["link", "Buat pengaduan", 2, 14, 20, 4, "form"],
      ["link", "Pengaduan saya", 2, 17, 20, 4, "list"]
    ]
  },

  admin: {
    image: "assets/admin.png",
    alt: "Dashboard admin",
    hint: "Pilih laporan KC-001 untuk melihat detailnya.",
    controls: [
      ["link", "Detail laporan KC-001", 91, 64, 7, 4, "adminDetail"],
      ["link", "Keluar", 2, 93, 9, 4, "login"]
    ]
  },

  adminDetail: {
    image: "assets/admin-detail.png",
    alt: "Detail laporan admin",
    hint: "Halaman ini memperlihatkan contoh status dan catatan penanganan.",
    controls: [
      ["link", "Kembali ke semua pengaduan", 25, 5, 23, 4, "admin"],
      ["link", "Simpan perubahan status", 70, 62, 24, 4, "admin"]
    ]
  }
};

const image = document.querySelector("#design");
const controls = document.querySelector("#controls");
const hint = document.querySelector("#hint");

function show(name) {
  const screen = screens[name];

  image.src = screen.image;
  image.alt = screen.alt;
  hint.textContent = screen.hint;
  controls.replaceChildren();

  for (const [type, label, left, top, width, height, value] of screen.controls) {
    let element;

    if (type === "link") {
      element = document.createElement("button");
    } else if (type === "area") {
      element = document.createElement("textarea");
    } else {
      element = document.createElement("input");
    }

    element.className = type === "link" ? "hotspot" : "field";
    element.setAttribute("aria-label", label);

    element.style.left = left + "%";
    element.style.top = top + "%";
    element.style.width = width + "%";
    element.style.height = height + "%";

    if (type === "link") {
      element.title = label;

      element.addEventListener("click", () => {
        show(value);
        window.scrollTo(0, 0);
      });
    } else {
      if (type === "password") {
        element.type = "password";
      }

      element.placeholder = label;

      if (value) {
        element.value = value;
      }
    }

    controls.append(element);
  }

  location.hash = name;
}

document.querySelector("#restart").addEventListener("click", () => {
  show("login");
});

document.querySelector("#admin").addEventListener("click", () => {
  show("admin");
});

window.addEventListener("hashchange", () => {
  const name = location.hash.slice(1);

  if (screens[name] && image.getAttribute("src") !== screens[name].image) {
    show(name);
  }
});

const initialScreen = location.hash.slice(1);

show(screens[initialScreen] ? initialScreen : "login");