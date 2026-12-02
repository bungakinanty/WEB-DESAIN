
const profile = document.querySelector(".profile");

profile.addEventListener("mouseenter", function() {
    profile.style.transform = "scale(1.03)";
    profile.style.transition = "0.3s";
});

profile.addEventListener("mouseleave", function() {
    profile.style.transform = "scale(1)";
});

function cariBiodata() {
    let input = document.getElementById("search").value.toLowerCase();
    let baris = document.querySelectorAll("table tr");

    baris.forEach(function(row) {
        let isi = row.textContent.toLowerCase();

        if (isi.includes(input)) {
            row.style.display = "";
        } else {
            row.style.display = "none";
        }
    });
}


function tampilkanPesan() {
    alert("Terima kasih sudah mengunjungi halaman biodata saya!");
}
