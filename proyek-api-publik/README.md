# Proyek Katalog Pengguna Publik (Fetch API & Axios)

Aplikasi web responsif untuk mengambil, memfilter, dan menampilkan data dari API publik menggunakan **Fetch API (`async/await`)** serta opsi pembanding **Axios**.

## 1. Endpoint & Contoh Struktur JSON

- **URL Endpoint:** `https://jsonplaceholder.typicode.com/users`
- **Method:** `GET`
- **Jumlah data:** 10 item (memenuhi syarat minimal 6 item)
- **Autentikasi:** Tidak diperlukan (tanpa API key)

### Contoh Struktur JSON (1 item)
```json
{
  "id": 1,
  "name": "Leanne Graham",
  "username": "Bret",
  "email": "Sincere@april.biz",
  "address": {
    "street": "Kulas Light",
    "suite": "Apt. 556",
    "city": "Gwenborough",
    "zipcode": "92998-3874"
  },
  "phone": "1-770-736-8031 x56442",
  "website": "hildegard.org",
  "company": {
    "name": "Romaguera-Crona",
    "catchPhrase": "Multi-layered client-server neural-net",
    "bs": "harness real-time e-markets"
  }
}
```

## 2. Alur Request → Response → Parsing JSON → DOM

1. **Request:** Saat halaman dimuat atau tombol *Muat Ulang* ditekan, `loadData()` menampilkan indikator *loading* lalu mengirim permintaan HTTP `GET` ke endpoint menggunakan `fetch(API_URL)` (atau `axios.get(API_URL)`).
2. **Response:** Server mengembalikan objek `Response` berisi status HTTP (misalnya `200 OK`) dan *body* data dalam format JSON.
3. **Validasi & Parsing JSON:**
   - Pada Fetch API, status dicek dengan `if (!response.ok)` lalu diubah menjadi array objek JavaScript menggunakan `await response.json()`.
   - Pada Axios, validasi status non-2xx dan parsing JSON dilakukan otomatis di `response.data`.
4. **Render ke DOM:** Array objek diteruskan ke `renderCards()`, dibuatkan elemen `<article class="card">` menggunakan `document.createElement()`, disanitasi dengan `escapeHTML()`, lalu dimasukkan ke `#cardContainer` memakai `DocumentFragment`.

## 3. Pengayaan: Perbandingan Fetch API vs Axios

| Aspek | Fetch API | Axios |
| :--- | :--- | :--- |
| **Instalasi** | Bawaan browser (tanpa library tambahan) | Perlu library eksternal (CDN / npm) |
| **Parsing JSON** | Manual (`await response.json()`) | Otomatis (`response.data`) |
| **Penanganan Error HTTP (404/500)** | Tidak otomatis *reject*; harus cek `response.ok` | Otomatis *reject* / masuk blok `catch` |
| **Timeout Request** | Perlu `AbortController` tambahan | Tersedia opsi `timeout` bawaan |
| **Ukuran Bundle** | 0 KB | Menambah ukuran bundle |

## 4. Jawaban Pertanyaan Analisis

1. **Apa endpoint yang digunakan dan data apa yang dikembalikan?**
   Endpoint yang digunakan adalah `https://jsonplaceholder.typicode.com/users`. Data yang dikembalikan berupa array berisi 10 objek pengguna tiruan dengan properti seperti `id`, `name`, `username`, `email`, `address` (`city`), `website`, dan `company` (`name`).
2. **Mengapa fungsi pengambilan data dibuat asynchronous?**
   Karena permintaan jaringan ke server memerlukan waktu. Dengan `async/await`, proses berjalan tanpa memblokir *main thread* sehingga tampilan browser tetap responsif (user tetap bisa menggulir atau berinteraksi sambil melihat indikator loading).
3. **Bagaimana aplikasi menangani status HTTP yang gagal?**
   Pada **Fetch API**, kode memeriksa `if (!response.ok)` dan melempar `new Error(...)` agar masuk ke blok `catch`. Pada **Axios**, status HTTP di luar rentang `2xx` otomatis melempar error ke `catch`. Blok `catch` lalu menyembunyikan *loading* dan menampilkan kotak pesan error beserta tombol *Coba Lagi*.
4. **Bagaimana data JSON diubah menjadi elemen HTML?**
   Setelah data di-parse menjadi array JavaScript, fungsi `renderCards()` melakukan perulangan `forEach`. Setiap objek dibuatkan elemen `<article class="card">`, diisi datanya dengan template literal yang disanitasi oleh `escapeHTML()`, lalu ditambahkan ke DOM (`#cardContainer`) melalui `DocumentFragment`.
5. **Apa perbedaan implementasi Fetch dan Axios?**
   Fetch API adalah API bawaan browser yang memerlukan pengecekan `response.ok` dan pemanggilan `response.json()` secara manual. Axios adalah library pihak ketiga yang otomatis mem-parsing JSON ke `response.data` dan otomatis menganggap status HTTP gagal (4xx/5xx) sebagai error.

## 5. Cara Menjalankan & Mengambil Screenshot

1. Ekstrak file `proyek-api-publik.zip`.
2. Buka folder `proyek-api-publik`.
3. Klik dua kali `index.html` atau jalankan dengan **Live Server** di VS Code.
4. Ambil screenshot untuk tampilan desktop dan mode responsif ponsel (melalui DevTools `Ctrl+Shift+M` / `Cmd+Shift+M`).
