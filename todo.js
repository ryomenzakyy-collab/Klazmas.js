// nnn

var input = document.getElementById("input-tugas");
var tombol = document.getElementById("tombol-tambah");
var daftar = document.getElementById("daftar-tugas");

var tugas = [];

function tampilkan () {
    daftar.innerHTML = ""; //kosongkan dulu

    for (var i=0; i < tugas.length; i++) {
        var li = document.createElement("li");
        li.className = ("item-tugas");
        li.innerHTML = 
        "<span>" +
        tugas [i] +
        '</span><button onclick = "hapus(' +
        i +
        ') ">Hapus</button>';
        daftar.appendChild(li);
    }
} 

//fingsion tambah tugas
function tambah() {
   var teks = input.value.trim();
   if (teks === "") {
   alert("Tugas kosong!");
   return;
}

 tugas. push( teks); // Masukkan ke array
 localStorage.setItem("tugas", JSON.stringify(tugas)); // Simpan ke

 localStorage
 input.value = ""; // Kosongkan input

 tampilkan();
}

function hapus(index) {
    tugas.splice(index,1);
    localStorage.setItem("tugas", JSON.stringify(tugas));

    tampilkan();
}

function muat() {
    var data = localStorage.getItem("tugas");
    if (data !== null){
        tugas = JSON.parse(data);
    }
    tampilkan();
}

tombol.addEventListener("click", tambah);
muat();