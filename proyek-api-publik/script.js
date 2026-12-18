// Endpoint API publik (tanpa API key)
const API_URL = "https://jsonplaceholder.typicode.com/users";

// Menyimpan seluruh data hasil fetch untuk keperluan pencarian/filter
let allUsers = [];

// Referensi elemen DOM
const cardContainer = document.getElementById("cardContainer");
const searchInput = document.getElementById("searchInput");
const methodSelect = document.getElementById("methodSelect");
const reloadBtn = document.getElementById("reloadBtn");
const retryBtn = document.getElementById("retryBtn");
const loadingEl = document.getElementById("loading");
const errorBox = document.getElementById("errorBox");
const errorMessage = document.getElementById("errorMessage");
const emptyState = document.getElementById("emptyState");
const statusBar = document.getElementById("statusBar");

// Helper mengatur tampilan state (loading, error, atau konten)
function setUIState({ loading = false, error = null }) {
  loadingEl.classList.toggle("hidden", !loading);
  errorBox.classList.toggle("hidden", !error);

  if (loading) {
    cardContainer.classList.add("hidden");
    emptyState.classList.add("hidden");
    statusBar.textContent = "Memproses request...";
  } else if (error) {
    errorMessage.textContent = error;
    cardContainer.classList.add("hidden");
    emptyState.classList.add("hidden");
    statusBar.textContent = "Gagal memuat data.";
  } else {
    cardContainer.classList.remove("hidden");
  }
}

// ==========================================
// 1. Implementasi FETCH API (async/await)
// ==========================================
async function fetchUsersWithFetch() {
  // REQUEST: mengirim permintaan HTTP GET
  const response = await fetch(API_URL);

  // CEK STATUS HTTP: fetch() tidak otomatis throw error pada status 4xx/5xx
  if (!response.ok) {
    throw new Error(`HTTP Error: ${response.status} ${response.statusText}`);
  }

  // PARSING JSON: mengubah body response menjadi array objek JavaScript
  const data = await response.json();
  return data;
}

// ==========================================
// 2. Implementasi AXIOS (Pengayaan)
// ==========================================
async function fetchUsersWithAxios() {
  if (typeof axios === "undefined") {
    throw new Error("Library Axios tidak termuat. Periksa koneksi internet.");
  }

  // Axios otomatis melempar error jika status HTTP di luar 2xx
  // dan otomatis melakukan parsing JSON ke dalam response.data
  const response = await axios.get(API_URL);
  return response.data;
}

// Fungsi utama pemuatan data
async function loadData() {
  const method = methodSelect.value;
  setUIState({ loading: true });

  try {
    const startTime = performance.now();

    const data =
      method === "axios"
        ? await fetchUsersWithAxios()
        : await fetchUsersWithFetch();

    const elapsed = Math.round(performance.now() - startTime);

    allUsers = data;
    setUIState({ loading: false });
    statusBar.textContent = `Menampilkan ${data.length} data menggunakan ${
      method === "axios" ? "Axios" : "Fetch API"
    } (${elapsed} ms).`;

    // Terapkan filter jika ada kata kunci di kotak pencarian
    filterAndRender();
  } catch (err) {
    setUIState({
      loading: false,
      error: `Gagal mengambil data (${method.toUpperCase()}): ${err.message}`,
    });
  }
}

// DOM MANIPULATION: mengubah array JSON menjadi elemen HTML card
function renderCards(users) {
  cardContainer.innerHTML = "";

  if (users.length === 0) {
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");

  const fragment = document.createDocumentFragment();

  users.forEach((user) => {
    const card = document.createElement("article");
    card.className = "card";

    card.innerHTML = `
      <div class="card-header">
        <h2 class="card-title">${escapeHTML(user.name)}</h2>
        <span class="badge">#${user.id}</span>
      </div>
      <div class="card-body">
        <p><strong>Username:</strong> @${escapeHTML(user.username)}</p>
        <p><strong>Email:</strong> ${escapeHTML(user.email)}</p>
        <p><strong>Kota:</strong> ${escapeHTML(user.address?.city ?? "-")}</p>
        <p><strong>Perusahaan:</strong> ${escapeHTML(user.company?.name ?? "-")}</p>
        <p><strong>Website:</strong> ${escapeHTML(user.website)}</p>
      </div>
    `;

    fragment.appendChild(card);
  });

  cardContainer.appendChild(fragment);
}

// Fungsi pencarian / filter real-time
function filterAndRender() {
  const keyword = searchInput.value.trim().toLowerCase();

  const filtered = allUsers.filter((user) => {
    const name = (user.name || "").toLowerCase();
    const city = (user.address?.city || "").toLowerCase();
    const company = (user.company?.name || "").toLowerCase();
    return (
      name.includes(keyword) ||
      city.includes(keyword) ||
      company.includes(keyword)
    );
  });

  renderCards(filtered);
}

// Sanitasi teks sederhana sebelum disisipkan ke innerHTML
function escapeHTML(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// Event Listeners
searchInput.addEventListener("input", filterAndRender);
reloadBtn.addEventListener("click", loadData);
retryBtn.addEventListener("click", loadData);
methodSelect.addEventListener("change", loadData);

// Muat data pertama kali saat halaman dibuka
document.addEventListener("DOMContentLoaded", loadData);
