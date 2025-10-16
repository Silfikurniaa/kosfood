# 🍜 KosFood
Website sederhana untuk berbagi resep hemat anak kos.  
Dapat dijalankan lokal, di Docker, atau di GitHub Pages.

## Cara pakai
1. Ekstrak folder `kosfood` dari ZIP.
2. Buka `index.html` di browser untuk menjalankan lokal.

## Docker
```bash
docker build -t kosfood-final .
docker run -d -p 8080:80 kosfood-final
# buka http://localhost:8080
```

## Deploy ke GitHub Pages
- Push semua file ke repo GitHub (branch main).
- Workflow di `.github/workflows/deploy.yml` akan mem-publish ke Pages.
