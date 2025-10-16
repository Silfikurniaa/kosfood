const recipes = [
  {
    nama: "Mie Telur Simple",
    bahan: ["mie instan", "telur", "bawang goreng"],
    waktu: "5 menit",
    biaya: "Rp5.000",
    langkah: "Rebus mie, goreng telur, campur, tabur bawang goreng."
  },
  {
    nama: "Nasi Goreng Sisa",
    bahan: ["nasi", "telur", "kecap", "bawang putih"],
    waktu: "10 menit",
    biaya: "Rp6.000",
    langkah: "Tumis bawang, masukkan telur dan nasi, tambahkan kecap."
  },
  {
    nama: "Telur Dadar Crispy",
    bahan: ["telur", "tepung", "garam"],
    waktu: "7 menit",
    biaya: "Rp4.000",
    langkah: "Campur bahan, goreng sampai renyah."
  },
  {
    nama: "Sarden Tomat Pedas",
    bahan: ["sarden kaleng", "cabai", "bawang merah"],
    waktu: "8 menit",
    biaya: "Rp8.000",
    langkah: "Tumis bawang dan cabai, masukkan sarden, aduk rata."
  },
  {
    nama: "Tumis Kangkung Hemat",
    bahan: ["kangkung", "bawang putih", "cabai", "garam"],
    waktu: "6 menit",
    biaya: "Rp4.500",
    langkah: "Tumis bawang, masukkan kangkung dan cabai, masak sebentar."
  }
];

// load user recipes from localStorage
const USER_KEY = 'kosfood_user_resep';
function loadUserRecipes(){ return JSON.parse(localStorage.getItem(USER_KEY) || '[]'); }
function saveUserRecipes(arr){ localStorage.setItem(USER_KEY, JSON.stringify(arr)); }

const listEl = document.getElementById('resep-list');
const searchInput = document.getElementById('search');
const form = document.getElementById('share-form');

function getAll(){
  return [...recipes, ...loadUserRecipes()];
}

function render(list){
  listEl.innerHTML = '';
  if(list.length === 0){ listEl.innerHTML = '<p style="color:#666">Tidak ada resep yang cocok.</p>'; return; }
  list.forEach(r => {
    const card = document.createElement('div');
    card.className = 'resep-card';
    card.innerHTML = `
      <h2>${r.nama}</h2>
      <p><strong>Bahan:</strong> ${r.bahan.join(', ')}</p>
      <p><strong>Langkah:</strong> ${r.langkah}</p>
      <div class="tags">
        <span class="tag">🕒 ${r.waktu}</span>
        <span class="tag">💸 ${r.biaya}</span>
      </div>
    `;
    listEl.appendChild(card);
  });
}

searchInput.addEventListener('input', e => {
  const q = e.target.value.toLowerCase();
  const filtered = getAll().filter(r => r.nama.toLowerCase().includes(q) || r.bahan.join(' ').toLowerCase().includes(q));
  render(filtered);
});

form.addEventListener('submit', e => {
  e.preventDefault();
  const nama = document.getElementById('nama').value.trim();
  const bahan = document.getElementById('bahan').value.split(',').map(s => s.trim()).filter(Boolean);
  const waktu = document.getElementById('waktu').value.trim();
  const biaya = document.getElementById('biaya').value.trim();
  const langkah = document.getElementById('langkah').value.trim();
  if(!nama||!bahan.length||!waktu||!biaya||!langkah){ alert('Lengkapi semua kolom ya beb 🙂'); return; }

  const newResep = { nama, bahan, waktu, biaya, langkah };
  const existing = loadUserRecipes();
  existing.push(newResep);
  saveUserRecipes(existing);

  // cute alert
  alert('Resep kamu udah ditambahin 😋');

  form.reset();
  render(getAll());
  // scroll to new recipe (optional)
  window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
});

// initial render
render(getAll());
