const API_URL =
    "http://127.0.0.1:8000/api";

const token =
    localStorage.getItem("token");

const role =
    localStorage.getItem("role");

const username =
    localStorage.getItem("username");


// ====================================
// CEK LOGIN
// ====================================

if (!token || !role) {

    window.location.replace(
        "login.html"
    );
}


// ====================================
// TAMPILKAN USER
// ====================================

document.getElementById(
    "username"
).innerText =
    username || "User";


document.getElementById(
    "roleBadge"
).innerText =
    role.toUpperCase();


// ====================================
// AMBIL ELEMEN DASHBOARD
// ====================================

const dashboardAdmin =
    document.getElementById(
        "dashboardAdmin"
    );

const dashboardDosen =
    document.getElementById(
        "dashboardDosen"
    );

const menuAdmin =
    document.getElementById(
        "menuAdmin"
    );

const menuDosen =
    document.getElementById(
        "menuDosen"
    );

const judulDashboard =
    document.getElementById(
        "judulDashboard"
    );


// ====================================
// ELEMEN KELOLA JADWAL & SESI
// ====================================

const menuJadwal =
    document.getElementById(
        "menuJadwal"
    );

const menuMahasiswa =
    document.getElementById(
        "menuMahasiswa"
    );

const menuSesi =
    document.getElementById(
        "menuSesi"
    );

// ====================================
// ELEMEN REKAP ABSENSI HARIAN
// ====================================

const menuRekap =
    document.getElementById("menuRekap");

const sectionRekap =
    document.getElementById("sectionRekap");

const filterTanggalRekap =
    document.getElementById("filterTanggalRekap");

const tampilkanRekapButton =
    document.getElementById("tampilkanRekapButton");

const sectionJadwal =
    document.getElementById(
        "sectionJadwal"
    );

const sectionSesiAbsensi =
    document.getElementById(
        "sectionSesiAbsensi"
    );

const generateJadwalButton =
    document.getElementById(
        "generateJadwalButton"
    );

const jadwalGenerationMessage =
    document.getElementById(
        "jadwalGenerationMessage"
    );


// ====================================
// SEMBUNYIKAN SEMUA KONTEN
// ====================================

function sembunyikanSemuaKonten() {

    if (dashboardAdmin) {
        dashboardAdmin.style.display =
            "none";
    }

    if (dashboardDosen) {
        dashboardDosen.style.display =
            "none";
    }

    if (sectionJadwal) {
        sectionJadwal.style.display =
            "none";
    }
    
    if (sectionSesiAbsensi) {
        sectionSesiAbsensi.style.display =
            "none";
    }

    if (sectionRekap) {
        sectionRekap.style.display = "none";
    }
}


// ====================================
// TAMPILKAN DASHBOARD UTAMA
// ====================================

function tampilkanDashboardUtama() {

    sembunyikanSemuaKonten();

    if (role === "admin") {

        dashboardAdmin.style.display =
            "block";

        judulDashboard.innerText =
            "Dashboard Admin";

        loadDashboardAdmin();

    }

    else if (role === "dosen") {

        dashboardDosen.style.display =
            "block";

        judulDashboard.innerText =
            "Dashboard Dosen";

        loadDashboardDosen();

    }
}


// ====================================
// ATUR MENU BERDASARKAN ROLE
// ====================================

if (role === "admin") {

    dashboardAdmin.style.display =
        "block";

    dashboardDosen.style.display =
        "none";

    menuAdmin.style.display =
        "block";

    menuDosen.style.display =
        "none";

    judulDashboard.innerText =
        "Dashboard Admin";

    loadDashboardAdmin();

}

else if (role === "dosen") {

    dashboardAdmin.style.display =
        "none";

    dashboardDosen.style.display =
        "block";

    menuAdmin.style.display =
        "none";

    menuDosen.style.display =
        "block";

    judulDashboard.innerText =
        "Dashboard Dosen";

    loadDashboardDosen();

}

else {

    alert(
        "Role pengguna tidak dikenali."
    );

    localStorage.clear();

    window.location.replace(
        "login.html"
    );
}


// ====================================
// LOGOUT
// ====================================

document.getElementById(
    "logoutButton"
).addEventListener(
    "click",
    function () {

        localStorage.clear();

        window.location.replace(
            "login.html"
        );
    }
);


// ====================================
// GET API
// ====================================

async function getData(endpoint) {

    const response =
        await fetch(
            `${API_URL}/${endpoint}/`,
            {
                headers: {

                    "Authorization":
                        `Token ${token}`
                }
            }
        );


    if (!response.ok) {

        throw new Error(
            `Gagal mengambil ${endpoint}`
        );
    }


    return await response.json();
}



// ====================================
// DASHBOARD ADMIN
// ====================================

let daftarMahasiswa = [];

async function loadDashboardAdmin() {

    try {

        const [
            mahasiswa,
            kelas,
            jadwal,
            absensi,
            sesiAbsensi
        ] = await Promise.all([

            getData("mahasiswa"),
            getData("kelas"),
            getData("jadwal"),
            getData("riwayat-absensi"),
            getData("sesi-absensi")
        ]);

        daftarMahasiswa = mahasiswa;

        document.getElementById(
            "totalMahasiswa"
        ).innerText = mahasiswa.length;

        document.getElementById(
            "totalKelas"
        ).innerText = kelas.length;

        document.getElementById(
            "totalJadwalAdmin"
        ).innerText = jadwal.length;

        document.getElementById(
            "totalAbsensiAdmin"
        ).innerText = absensi.length;

        // Pemeriksaan data sesi absensi
        console.log(
            "Data sesi absensi Admin:",
            sesiAbsensi
        );

        tampilkanMahasiswa(mahasiswa);

    } catch (error) {

        console.error(
            "Admin dashboard error:",
            error
        );
    }
}



// ====================================
// DATA MAHASISWA
// ====================================

function tampilkanMahasiswa(data) {

    const table =
        document.getElementById(
            "mahasiswaTable"
        );


    if (!table) {
        return;
    }


    table.innerHTML = "";


    data.forEach(
        function (mhs, index) {

            const row =
                document.createElement(
                    "tr"
                );


            row.innerHTML = `

                <td>
                    ${index + 1}
                </td>

                <td>
                    ${mhs.npm ?? "-"}
                </td>

                <td>
                    ${mhs.nama ?? "-"}
                </td>

                <td>
                    ${mhs.email || "-"}
                </td>

                <td>
                    ${
                        mhs.kelas_nama ??
                        mhs.kelas ??
                        "-"
                    }
                </td>

            `;


            table.appendChild(
                row
            );
        }
    );
}


// ====================================
// SEARCH MAHASISWA
// ====================================

const searchMahasiswa =
    document.getElementById(
        "searchMahasiswa"
    );


if (searchMahasiswa) {

    searchMahasiswa.addEventListener(
        "input",
        function () {

            if (role !== "admin") {
                return;
            }


            const keyword =
                this.value
                    .toLowerCase();


            const hasil =
                daftarMahasiswa.filter(
                    function (mhs) {

                        const nama =
                            String(
                                mhs.nama || ""
                            ).toLowerCase();


                        const npm =
                            String(
                                mhs.npm || ""
                            ).toLowerCase();


                        return (
                            nama.includes(
                                keyword
                            )

                            ||

                            npm.includes(
                                keyword
                            )
                        );
                    }
                );


            tampilkanMahasiswa(
                hasil
            );
        }
    );
}


// ====================================
// DASHBOARD DOSEN
// ====================================

async function loadDashboardDosen() {

    try {

        // Memeriksa sesi yang sudah berakhir
        // dan memproses ALFA terlebih dahulu.
        await getData("sesi-absensi");

        // Setelah itu ambil jadwal dan riwayat absensi.
        const [
            jadwal,
            absensi
        ] = await Promise.all([

            getData("jadwal"),
            getData("riwayat-absensi")
        ]);


        document.getElementById(
            "totalJadwalDosen"
        ).innerText =
            jadwal.length;


        document.getElementById(
            "totalAbsensiDosen"
        ).innerText =
            absensi.length;


            const hadir =
            absensi.filter(
                item => item.status === "HADIR"
            );
        
        const terlambat =
            absensi.filter(
                item => item.status === "TERLAMBAT"
            );
        
        const alfa =
            absensi.filter(
                item => item.status === "ALFA"
            );
        
        document.getElementById(
            "totalHadir"
        ).innerText = hadir.length;
        
        document.getElementById(
            "totalTerlambat"
        ).innerText = terlambat.length;
        
        document.getElementById(
            "totalAlfa"
        ).innerText = alfa.length;


        tampilkanJadwalDosen(
            jadwal
        );


        tampilkanAbsensiDosen(
            absensi
        );


    } catch (error) {

        console.error(
            "Dosen dashboard error:",
            error
        );
    }
}


// ====================================
// TABEL JADWAL DOSEN
// ====================================

function tampilkanJadwalDosen(data) {

    const table =
        document.getElementById(
            "jadwalDosenTable"
        );


    if (!table) {
        return;
    }


    table.innerHTML = "";


    data.forEach(
        function (jadwal, index) {

            const row =
                document.createElement(
                    "tr"
                );


            row.innerHTML = `

                <td>
                    ${index + 1}
                </td>

                <td>
                    ${
                        jadwal.mata_kuliah_nama ??
                        jadwal.mata_kuliah ??
                        "-"
                    }
                </td>

                <td>
                    ${
                        jadwal.kelas_nama ??
                        jadwal.kelas ??
                        "-"
                    }
                </td>

                <td>
                    ${jadwal.hari ?? "-"}
                </td>

                <td>
                    ${jadwal.jam_mulai ?? "-"}
                    -
                    ${jadwal.jam_selesai ?? "-"}
                </td>

            `;


            table.appendChild(
                row
            );
        }
    );
}


// ====================================
// ABSENSI DOSEN
// ====================================

function tampilkanAbsensiDosen(data) {

    const table =
        document.getElementById(
            "absensiDosenTable"
        );


    if (!table) {
        return;
    }


    table.innerHTML = "";


    data
        .slice()
        .reverse()
        .forEach(
            function (absen, index) {

                const row =
                    document.createElement(
                        "tr"
                    );


                row.innerHTML = `

                    <td>
                        ${index + 1}
                    </td>

                    <td>
                        ${
                            absen.nama_mahasiswa ??
                            absen.mahasiswa_nama ??
                            absen.mahasiswa ??
                            "-"
                        }
                    </td>

                    <td>
                        ${absen.status ?? "-"}
                    </td>

                    <td>
                        ${
                            absen.waktu_absen
                            ?

                            new Date(
                                absen.waktu_absen
                            ).toLocaleString(
                                "id-ID"
                            )

                            :

                            "-"
                        }
                    </td>

                `;


                table.appendChild(
                    row
                );
            }
        );
}


// ====================================
// KELOLA JADWAL ADMIN
// ====================================

async function loadJadwal() {

    try {

        const jadwal =
            await getData(
                "jadwal"
            );


        const table =
            document.getElementById(
                "jadwalTable"
            );


        if (!table) {

            console.error(
                "jadwalTable tidak ditemukan."
            );

            return;
        }


        table.innerHTML = "";


        if (jadwal.length === 0) {

            table.innerHTML = `

                <tr>
                    <td colspan="8">
                        Belum ada data jadwal.
                    </td>
                </tr>

            `;

            return;
        }


        jadwal.forEach(
            function (item, index) {

                const row =
                    document.createElement(
                        "tr"
                    );


                row.innerHTML = `

                    <td>
                        ${index + 1}
                    </td>

                    <td>
                        ${item.hari ?? "-"}
                    </td>

                    <td>
                        ${
                            item.mata_kuliah_nama ??
                            item.mata_kuliah ??
                            "-"
                        }
                    </td>

                    <td>
                        ${
                            item.kelas_nama ??
                            item.kelas ??
                            "-"
                        }
                    </td>

                    <td>
                        ${
                            escapeHtml(
                                [
                                    item.dosen_nama ?? item.dosen,
                                    ...(item.dosen_pendamping_nama ?? [])
                                ].filter(Boolean).join(", ") || "-"
                            )
                        }
                    </td>

                    <td>
                        ${item.jam_mulai ?? "-"}
                    </td>

                    <td>
                        ${item.jam_selesai ?? "-"}
                    </td>

                    <td>
                        ${
                            item.jenis_pertemuan === "P"
                                ? "Praktik (P)"
                                : "Teori (K)"
                        }
                    </td>

                `;


                table.appendChild(
                    row
                );
            }
        );


    } catch (error) {

        console.error(
            "Gagal mengambil jadwal:",
            error
        );
    }
}

if (generateJadwalButton) {
    generateJadwalButton.addEventListener(
        "click",
        async function () {
            generateJadwalButton.disabled = true;
            jadwalGenerationMessage.textContent =
                "Sedang membuat jadwal kelas 5...";

            try {
                const response = await fetch(
                    `${API_URL}/jadwal/generate-kelas5/`,
                    {
                        method: "POST",
                        headers: {
                            "Authorization": `Token ${token}`
                        }
                    }
                );
                const data = await response.json();

                if (!response.ok) {
                    throw new Error(
                        data.detail ||
                        data.message ||
                        "Jadwal otomatis gagal dibuat."
                    );
                }

                jadwalGenerationMessage.textContent =
                    `${data.message} Total jadwal: ${data.total_jadwal}.`;
                await loadJadwal();
            } catch (error) {
                console.error(
                    "Gagal membuat jadwal otomatis:",
                    error
                );
                jadwalGenerationMessage.textContent =
                    error.message || "Jadwal otomatis gagal dibuat.";
            } finally {
                generateJadwalButton.disabled = false;
            }
        }
    );
}


// ====================================
// SESI ABSENSI ADMIN
// ====================================

async function loadSesiAbsensi() {

    try {

        const sesi =
            await getData(
                "sesi-absensi"
            );


        const table =
            document.getElementById(
                "sesiTable"
            );


        if (!table) {

            console.error(
                "sesiTable tidak ditemukan."
            );

            return;
        }


        table.innerHTML = "";


        if (sesi.length === 0) {

            table.innerHTML = `

                <tr>
                    <td colspan="7">
                        Belum ada sesi absensi.
                    </td>
                </tr>

            `;

            return;
        }


        const statusLabel = {
            HADIR: "Hadir",
            TERLAMBAT: "Telat",
            ALFA: "Alfa"
        };
        let nomor = 0;

        sesi.forEach(function (item) {
            const daftarKehadiran =
                item.daftar_kehadiran?.length
                    ? item.daftar_kehadiran
                    : [{
                        nama: "Belum ada mahasiswa terdaftar",
                        status: "-"
                    }];

            daftarKehadiran.forEach(function (mahasiswa) {
                nomor += 1;
                const row =
                    document.createElement("tr");

                row.innerHTML = `
                    <td>${nomor}</td>
                    <td>${escapeHtml(mahasiswa.nama)}</td>
                    <td>${escapeHtml(
                        item.mata_kuliah_nama ??
                        item.jadwal_nama ??
                        item.jadwal ??
                        "-"
                    )}</td>
                    <td>${escapeHtml(item.kelas_nama ?? "-")}</td>
                    <td>${item.waktu_buka
                        ? new Date(item.waktu_buka).toLocaleString("id-ID")
                        : "-"}</td>
                    <td>${item.waktu_tutup
                        ? new Date(item.waktu_tutup).toLocaleString("id-ID")
                        : "-"}</td>
                    <td>${statusLabel[mahasiswa.status] ??
                        escapeHtml(mahasiswa.status ?? "-")}</td>
                `;

                table.appendChild(row);
            });
        });


    } catch (error) {

        console.error(
            "Gagal mengambil sesi absensi:",
            error
        );
    }
}

function escapeHtml(value) {
    return String(value ?? "-").replace(
        /[&<>"']/g,
        character => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[character]
    );
}


// ====================================
// REKAP ABSENSI HARIAN ADMIN
// ====================================

async function loadRekapAbsensi() {

    const tanggal = filterTanggalRekap.value;

    const message =
        document.getElementById("rekapMessage");

    const daftarSesi =
        document.getElementById("rekapDaftarSesi");

    if (!tanggal) {
        message.textContent =
            "Silakan pilih tanggal terlebih dahulu.";
        return;
    }

    message.textContent = "Memuat data rekap...";
    daftarSesi.innerHTML = "";

    try {

        const response = await fetch(
            `${API_URL}/riwayat-absensi/rekap-harian/?tanggal=${encodeURIComponent(tanggal)}`,
            {
                method: "GET",
                headers: {
                    "Authorization": `Token ${token}`
                }
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.detail ||
                data.message ||
                "Gagal mengambil data rekap."
            );
        }

        const rekap = data.rekap || [];

        let totalMahasiswa = 0;
        let totalHadir = 0;
        let totalTerlambat = 0;
        let totalAlfa = 0;

        rekap.forEach(function (sesi) {

            const jumlah =
                sesi.jumlah_kehadiran || {};

            totalMahasiswa +=
                Number(sesi.total_mahasiswa || 0);

            totalHadir +=
                Number(jumlah.HADIR || 0);

            totalTerlambat +=
                Number(jumlah.TERLAMBAT || 0);

            totalAlfa +=
                Number(jumlah.ALFA || 0);

        });

        document.getElementById(
            "rekapTotalMahasiswa"
        ).textContent = totalMahasiswa;

        document.getElementById(
            "rekapHadir"
        ).textContent = totalHadir;

        document.getElementById(
            "rekapTerlambat"
        ).textContent = totalTerlambat;

        document.getElementById(
            "rekapAlfa"
        ).textContent = totalAlfa;

        if (rekap.length === 0) {

            daftarSesi.innerHTML = `
                <p>
                    Tidak ada sesi absensi
                    pada tanggal ${escapeHtml(tanggal)}.
                </p>
            `;

            message.textContent =
                "Rekap berhasil dimuat.";

            return;
        }

        rekap.forEach(function (sesi, index) {

            const mahasiswa =
                sesi.mahasiswa || [];

            const barisMahasiswa =
                mahasiswa.map(function (item, nomor) {

                    const waktu = item.waktu_absen
                        ? new Date(
                            item.waktu_absen
                        ).toLocaleString("id-ID")
                        : "-";

                    const statusLabel = {
                        HADIR: "Hadir",
                        TERLAMBAT: "Terlambat",
                        ALFA: "Alfa",
                        "BELUM ABSEN": "Belum Absen"
                    };

                    return `
                        <tr>
                            <td>${nomor + 1}</td>
                            <td>${escapeHtml(item.npm)}</td>
                            <td>${escapeHtml(item.nama)}</td>
                            <td>${escapeHtml(item.kelas)}</td>
                            <td>${escapeHtml(
                                statusLabel[item.status] ||
                                item.status
                            )}</td>
                            <td>${escapeHtml(waktu)}</td>
                        </tr>
                    `;

                }).join("");

            const kartuSesi =
                document.createElement("section");

            kartuSesi.className = "rekap-sesi";

            kartuSesi.innerHTML = `
                <div class="section-header">
                    <h2>
                        ${index + 1}.
                        ${escapeHtml(sesi.mata_kuliah)}
                    </h2>
                </div>

                <p>
                    <strong>Kelas:</strong>
                    ${escapeHtml(sesi.kelas)}
                </p>

                <p>
                    <strong>Dosen:</strong>
                    ${escapeHtml(sesi.dosen)}
                </p>

                <p>
                    <strong>Waktu:</strong>
                    ${new Date(sesi.waktu_buka).toLocaleTimeString("id-ID")}
                    -
                    ${new Date(sesi.waktu_tutup).toLocaleTimeString("id-ID")}
                </p>

                <p>
                    <strong>Total Mahasiswa:</strong>
                    ${Number(sesi.total_mahasiswa || 0)}
                </p>

                <div class="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>No</th>
                                <th>NPM</th>
                                <th>Nama Mahasiswa</th>
                                <th>Kelas</th>
                                <th>Status</th>
                                <th>Waktu Absen</th>
                            </tr>
                        </thead>

                        <tbody>
                            ${barisMahasiswa}
                        </tbody>
                    </table>
                </div>
            `;

            daftarSesi.appendChild(kartuSesi);

        });

        message.textContent =
            `Rekap berhasil dimuat. Total sesi: ${data.total_sesi}.`;

    } catch (error) {

        console.error(
            "Gagal memuat rekap absensi:",
            error
        );

        message.textContent =
            error.message ||
            "Terjadi kesalahan saat memuat rekap.";

    }
}

setInterval(
    function () {
        if (
            sectionSesiAbsensi &&
            sectionSesiAbsensi.style.display !== "none"
        ) {
            loadSesiAbsensi();
        }
    },
    10000
);


// ====================================
// KLIK MENU KELOLA JADWAL
// ====================================

if (menuJadwal) {

    menuJadwal.addEventListener(
        "click",
        async function (event) {

            event.preventDefault();

            sembunyikanSemuaKonten();


            if (sectionJadwal) {

                sectionJadwal.style.display =
                    "block";
            }


            judulDashboard.innerText =
                "Kelola Jadwal";


            await loadJadwal();


            window.location.hash =
                "jadwal";
        }
    );
}


// ====================================
// KLIK MENU SESI ABSENSI
// ====================================

if (menuSesi) {

    menuSesi.addEventListener(
        "click",
        async function (event) {

            event.preventDefault();

            sembunyikanSemuaKonten();


            if (sectionSesiAbsensi) {

                sectionSesiAbsensi.style.display =
                    "block";
            }


            judulDashboard.innerText =
                "Sesi Absensi";


            await loadSesiAbsensi();


            window.location.hash =
                "sesi";
        }
    );
}


// ====================================
// KLIK MENU REKAP ABSENSI
// ====================================

if (menuRekap) {

    menuRekap.addEventListener(
        "click",
        async function (event) {

            event.preventDefault();

            if (role !== "admin") {
                return;
            }

            sembunyikanSemuaKonten();

            if (sectionRekap) {
                sectionRekap.style.display = "block";
            }

            judulDashboard.innerText =
                "Rekap Absensi Harian";

            window.location.hash = "rekap";

            // Isi tanggal hari ini jika masih kosong
            if (
                filterTanggalRekap &&
                !filterTanggalRekap.value
            ) {
                filterTanggalRekap.value =
                    new Date().toLocaleDateString("en-CA");
            }

            await loadRekapAbsensi();
        }
    );
}


// ====================================
// TOMBOL TAMPILKAN REKAP
// ====================================

if (tampilkanRekapButton) {

    tampilkanRekapButton.addEventListener(
        "click",
        loadRekapAbsensi
    );
}

// ====================================
// KLIK MENU DATA MAHASISWA
// ====================================

if (menuMahasiswa) {

    menuMahasiswa.addEventListener(
        "click",
        async function (event) {

            event.preventDefault();

            if (role !== "admin") {
                return;
            }

            sembunyikanSemuaKonten();

            dashboardAdmin.style.display = "block";

            judulDashboard.innerText = "Data Mahasiswa";

            await loadDashboardAdmin();

            window.location.hash = "mahasiswa";

            document.getElementById("mahasiswa").scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }
    );
}

// ====================================
// CEK HASH SAAT REFRESH
// ====================================


async function cekHalamanAktif() {

    const hash =
        window.location.hash;


    if (
        hash === "#jadwal" &&
        role === "admin"
    ) {

        sembunyikanSemuaKonten();

        if (sectionJadwal) {

            sectionJadwal.style.display =
                "block";
        }

        judulDashboard.innerText =
            "Kelola Jadwal";

        await loadJadwal();
    }

    else if (
        hash === "#sesi" &&
        role === "admin"
    ) {

        sembunyikanSemuaKonten();

        if (sectionSesiAbsensi) {

            sectionSesiAbsensi.style.display =
                "block";
        }

        judulDashboard.innerText =
            "Sesi Absensi";

        await loadSesiAbsensi();
    }

    else if (
        hash === "#rekap" &&
        role === "admin"
    ) {

        sembunyikanSemuaKonten();

        if (sectionRekap) {

            sectionRekap.style.display =
                "block";
        }

        judulDashboard.innerText =
            "Rekap Absensi Harian";

        if (
            filterTanggalRekap &&
            !filterTanggalRekap.value
        ) {

            filterTanggalRekap.value =
                new Date().toLocaleDateString("en-CA");
        }

        await loadRekapAbsensi();
    }
}


cekHalamanAktif();


/* =========================================
   MOBILE SIDEBAR MENU
========================================= */

const sidebarMobile = document.querySelector(".sidebar");
const tombolMenuMobile = document.getElementById("mobileMenuButton");
const overlaySidebarMobile = document.getElementById("sidebarOverlay");

function bukaSidebarMobile() {
    sidebarMobile.classList.add("mobile-open");
    overlaySidebarMobile.classList.add("show");

    tombolMenuMobile.setAttribute("aria-expanded", "true");
}

function tutupSidebarMobile() {
    sidebarMobile.classList.remove("mobile-open");
    overlaySidebarMobile.classList.remove("show");

    tombolMenuMobile.setAttribute("aria-expanded", "false");
}

// Klik tombol hamburger
tombolMenuMobile.addEventListener("click", function () {
    if (sidebarMobile.classList.contains("mobile-open")) {
        tutupSidebarMobile();
    } else {
        bukaSidebarMobile();
    }
});

// Klik area gelap untuk menutup sidebar
overlaySidebarMobile.addEventListener("click", function () {
    tutupSidebarMobile();
});

// Tutup sidebar setelah memilih menu
sidebarMobile.querySelectorAll(".menu a").forEach(function (link) {
    link.addEventListener("click", function () {
        tutupSidebarMobile();
    });
});

// Tutup sidebar dengan tombol Escape
document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        tutupSidebarMobile();
    }
});

