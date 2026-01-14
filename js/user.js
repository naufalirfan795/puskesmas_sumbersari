const overlay = document.getElementById("formPendaftaran");

function openForm() {
  overlay.style.display = "flex";

  // beri sedikit delay agar animasi jalan
  setTimeout(() => {
    overlay.classList.add("active");
  }, 10);
}

function closeForm() {
  overlay.classList.remove("active");

  setTimeout(() => {
    overlay.style.display = "none";
  }, 300); // sesuai durasi transition
}

// klik area gelap untuk menutup
overlay.addEventListener("click", function (e) {
  if (e.target === overlay) {
    closeForm();
  }
});
