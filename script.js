// code.js
document.addEventListener("DOMContentLoaded", function () {
    // Logika Kalkulator Simulasi Bayar
    const hitungBtn = document.getElementById("btn-hitung");
    if (hitungBtn) {
        hitungBtn.addEventListener("click", function () {
            const paket = document.getElementById("paket").value;
            const berat = parseFloat(document.getElementById("berat").value);
            const hasilElement = document.getElementById("hasil-hitung");

            if (isNaN(berat) || berat <= 0) {
                hasilElement.innerHTML = `<div class="alert alert-danger">Silakan masukkan berat pakaian yang valid!</div>`;
                return;
            }

            let hargaPerKg = 0;
            if (paket === "reguler") hargaPerKg = 6000;
            else if (paket === "ekspres") hargaPerKg = 10000;
            else if (paket === "setrika") hargaPerKg = 4000;

            const total = hargaPerKg * berat;

            hasilElement.innerHTML = `
                <div class="alert alert-success mt-3">
                    <strong>Estimasi Biaya:</strong><br>
                    Total Berat: ${berat} Kg <br>
                    Harga per Kg: Rp ${hargaPerKg.toLocaleString('id-ID')}<br>
                    <hr>
                    <h5>Total Bayar: Rp ${total.toLocaleString('id-ID')}</h5>
                </div>
            `;
        });
    }

    // Logika Form Kontak
    const kontakForm = document.getElementById("form-kontak");
    if (kontakForm) {
        kontakForm.addEventListener("submit", function (e) {
            e.preventDefault();
            alert("Terima kasih! Pesan Anda telah terkirim.");
            kontakForm.reset();
        });
    }
});