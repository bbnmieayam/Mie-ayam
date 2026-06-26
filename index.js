//javascript
//variable dan tipe data

let nama = "robben"
let usia = 20
const kota = "Jomokerto"

console.log(nama, usia, kota)

console.log(5 + 3);
console.log(5 === "5");

//kondisi
document.getElementById("btn-cek").addEventListener("click", function() {

    let nilai = Number(document.getElementById("input-nilai").value)
    // document.getElementById fungsinya mengambil elemen html berdasakan id
    let hasil;

    if (nilai >= 80) {
        hasil = "Nilai A";
    } else if (nilai >= 70) {
        hasil = "Nilai B";
    } else {
        hasil = "tidak lulus";
    }

    document.getElementById("hasil-kondisi").innerHTML = hasil;

    
});

//perulangan
document.getElementById("btn-loop").addEventListener("click", function() {
    let teks = "";

    for (let i = 1; i <= 5; i++) {
        teks += "Angka" + i + "<br>";
    }

    document.getElementById("hasil-loop").innerHTML = teks;

});

//fungsi&output
function sapa(nama) { //membuat fungsi bermana "sapa" dengan parameter "nama"
    return "halo, " + nama + "!";
}

document.getElementById("btn-alert").addEventListener("click", function() {
    alert("ini adalah alert");
});

document.getElementById("btn-tulis").addEventListener("click", function() {
    document.getElementById("hasil-output").innerHTML = sapa("robben");
});

//dom&event
document.getElementById("btn-sapa").addEventListener("click", function() {

    let nama = document.getElementById("input-nama").value;

    document.getElementById("hasil-dom").innerHTML = "Halo, " + nama + "!";

});

//localstorage

localStorage.setItem("pengguna", "robben");

console.log("localStorage:" , localStorage.getItem("pengguna"));