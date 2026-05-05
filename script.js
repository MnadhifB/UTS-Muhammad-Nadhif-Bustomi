// ================== PILIH PAKET ==================
function pilihPaket(nama) {
    localStorage.setItem("paket", nama);
    window.location.href = "booking.html";
}

// ================== TAMPILKAN PAKET ==================
function tampilPaket() {
    let paket = localStorage.getItem("paket");

    if (!paket) {
        document.getElementById("paket").innerText = "Belum pilih paket!";
    } else {
        document.getElementById("paket").innerText = "Paket: " + paket;
    }
}

// ================== SIMPAN BOOKING ==================
function simpanBooking() {
    let paket = localStorage.getItem("paket");
    let tanggal = document.getElementById("tanggal").value;

    if (!paket) {
        alert("Pilih paket dulu!");
        return;
    }

    if (!tanggal) {
        alert("Isi tanggal dulu!");
        return;
    }

    let data = {
        paket: paket,
        tanggal: tanggal,
        status: "Pending"
    };

    localStorage.setItem("booking", JSON.stringify(data));

    alert("Booking berhasil!");
    window.location.href = "dashboard.html";
}

// ================== DASHBOARD ==================
function tampilDashboard() {
    let data = JSON.parse(localStorage.getItem("booking"));

    if (!data) {
        document.getElementById("data").innerText = "Belum ada data";
        return;
    }

    document.getElementById("data").innerText =
        "Paket: " + data.paket +
        " | Tanggal: " + data.tanggal +
        " | Status: " + data.status;
}

// ================== LAPORAN ==================
function tampilLaporan() {
    let data = JSON.parse(localStorage.getItem("booking"));

    if (!data) {
        document.getElementById("laporan").innerText = "Tidak ada data";
        return;
    }

    document.getElementById("laporan").innerText =
        data.paket + " | " + data.tanggal + " | " + data.status;
}