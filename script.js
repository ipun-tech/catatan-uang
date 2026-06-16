let data = JSON.parse(
    localStorage.getItem("pengeluaran")
) || [];

let pemasukan = JSON.parse(
    localStorage.getItem("pemasukan")
) || [];

tampilkanRiwayat();
tampilkanRingkasan();
tampilkanRekapKategori();
tampilkanPeriode();
isiFilterPeriode();
function getDataFilter(){

    const periodeDipilih =
        document.getElementById("filterPeriode")?.value;

    if(!periodeDipilih){
        return data;
    }

    return data.filter(item =>
        item.periode === periodeDipilih
    );

}
function tambahPengeluaran(){

    const kategori =
        document.getElementById("kategori").value;

    const nominal =
        document.getElementById("nominal").value;

    const catatan =
        document.getElementById("catatan").value;

    if(!nominal){
        alert("Masukkan nominal!");
        return;
    }

    data.push({
    kategori,
    nominal,
    catatan,
    tanggal: new Date().toLocaleString("id-ID"),
    periode: localStorage.getItem("periodeAktif")
});

    localStorage.setItem(
        "pengeluaran",
        JSON.stringify(data)
    );

    document.getElementById("nominal").value = "";
    document.getElementById("catatan").value = "";

    tampilkanRiwayat();
    tampilkanRingkasan();
    tampilkanRekapKategori();
    isiFilterPeriode();
}

function tampilkanRiwayat(){

    const riwayat =
        document.getElementById("riwayat");

    riwayat.innerHTML = "";

    getDataFilter()
.slice()
.reverse()
.forEach(item => {

        const li =
            document.createElement("li");

        li.innerHTML =
`<b>${item.kategori}</b> - Rp ${Number(item.nominal).toLocaleString('id-ID')}
<br>
${item.catatan || ''}
<br>
<small>${item.tanggal || ''}</small>
<br>
<small>📅 ${item.periode || '-'}</small>
<button
class="tombol-hapus"
onclick="hapusTransaksi(${data.indexOf(item)})">
🗑️ Hapus
</button>
`;
        riwayat.appendChild(li);

    });

}
function terimaGaji(){

    const gaji =
        document.getElementById("gaji").value;

    if(!gaji){
        alert("Masukkan nominal gaji!");
        return;
    }

    pemasukan.push({
        nominal: gaji
    });

    localStorage.setItem(
        "pemasukan",
        JSON.stringify(pemasukan)
    );

    document.getElementById("gaji").value = "";

    tampilkanRingkasan();
}
function tampilkanRingkasan(){

    let totalPemasukan = 0;
    let totalPengeluaran = 0;

    pemasukan.forEach(item => {
        totalPemasukan += Number(item.nominal);
    });

    getDataFilter().forEach(item => {
    totalPengeluaran += Number(item.nominal);
    });

    const sisa =
        totalPemasukan - totalPengeluaran;

    document.getElementById("pemasukanTotal")
        .innerText =
        totalPemasukan.toLocaleString("id-ID");

    document.getElementById("pengeluaranTotal")
        .innerText =
        totalPengeluaran.toLocaleString("id-ID");

    document.getElementById("sisaTotal")
        .innerText =
        sisa.toLocaleString("id-ID");
}
function hapusTransaksi(index){

    if(!confirm("Hapus transaksi ini?")){
        return;
    }

    data.splice(index, 1);

    localStorage.setItem(
        "pengeluaran",
        JSON.stringify(data)
    );

    tampilkanRiwayat();
    tampilkanRingkasan();
    tampilkanRekapKategori();
    isiFilterPeriode();

}
function tampilkanRekapKategori(){

    const rekap =
        document.getElementById("rekapKategori");

    rekap.innerHTML = "";

    let kategoriMap = {};

    getDataFilter().forEach(item => {

        if(!kategoriMap[item.kategori]){
            kategoriMap[item.kategori] = 0;
        }

        kategoriMap[item.kategori] +=
            Number(item.nominal);

    });

    const hasilUrut =
        Object.entries(kategoriMap)
        .sort((a,b) => b[1] - a[1]);

    hasilUrut.forEach((item,index)=>{

        const kategori = item[0];
        const total = item[1];

        const p =
            document.createElement("p");

        let ranking = "";

        if(index === 0) ranking = "🥇 ";
        else if(index === 1) ranking = "🥈 ";
        else if(index === 2) ranking = "🥉 ";
        else ranking = `${index + 1}. `;

        p.innerHTML =
            `<b>${ranking}${kategori}</b> : Rp ${total.toLocaleString("id-ID")}`;

        rekap.appendChild(p);

    });

}
function simpanPeriode(){

    const periode =
        document.getElementById("periode").value;

    localStorage.setItem(
        "periodeAktif",
        periode
    );

    tampilkanPeriode();

    document.getElementById("periode").value = "";

}
function tampilkanPeriode(){

    const periode =
        localStorage.getItem("periodeAktif");

    document.getElementById(
        "periodeAktifText"
    ).innerText =
        periode || "Belum ada periode aktif";

}
function isiFilterPeriode(){

    const select =
        document.getElementById("filterPeriode");

    select.innerHTML =
        '<option value="">Semua Periode</option>';

    const periodeUnik =
        [...new Set(
            data
            .map(item => item.periode)
            .filter(Boolean)
        )];

    periodeUnik.forEach(periode => {

        const option =
            document.createElement("option");

        option.value = periode;
        option.textContent = periode;

        select.appendChild(option);

    });

}
function filterPeriode(){

    tampilkanRiwayat();
    tampilkanRekapKategori();
    tampilkanRingkasan();

}