const express = require('express');
const app = express();
const path = require('path');

app.set('view engine', 'ejs');
app.use(express.static(path.join(__dirname, 'public')));

const menuData = [
    {
        kategori: "Menu Makanan",
        items: [
            { nama: "Nasi Bakar", harga: 7000, gambar: "nasi-bakar.png" },
            { nama: "Indomie", harga: 10000, gambar: "indomie.jpg" },
            { nama: "Pop Mie", harga: 10000, gambar: "pop-mie.jpg" },
            { nama: "Gorengan", harga: 1000, gambar: "gorengan.jpg" },
            { nama: "Puyuh Bacem", harga: 4000, gambar: "puyuh-bacem.jpg" },
            { nama: "Tahu Bacem", harga: 3000, gambar: "tahu-bacem.jpg" },
            { nama: "Tempe Bacem", harga: 3000, gambar: "tempe-bacem.jpg" },
            { nama: "Tahu Bakso", harga: 3000, gambar: "tahu-bakso.jpg" },
            { nama: "Sosis", harga: 3000, gambar: "sosis-goreng.jpeg" },
            { nama: "Nugget", harga: 3000, gambar: "naget.jpg" },
            { nama: "Otak-otak", harga: 3000, gambar: "otak-otak.jpeg" },
            { nama: "Cireng", harga: 3000, gambar: "cireng.jpg" },
            { nama: "Bakso", harga: 3000, gambar: "bakso.jpg" }
        ]
    },
    {
        kategori: "Menu Minuman",
        items: [
            { nama: "Beng-beng Original", harga: 7000, gambar: "beng-beng.jpeg" },
            { nama: "Beng-beng Susu", harga: 8000, gambar: "bengbeng-susu.jpg" },
            { nama: "Teh Tarik Original", harga: 7000, gambar: "teh-tarik.jpg" },
            { nama: "Teh Tarik Susu", harga: 8000, gambar: "tehtarik-susu.jpeg" },
            { nama: "Cappucino Original", harga: 7000, gambar: "capucino.jpeg" },
            { nama: "Cappucino Susu", harga: 8000, gambar: "capucino.jpeg" },
            { nama: "Milo Original", harga: 7000, gambar: "milo.jpg" },
            { nama: "Milo Susu", harga: 8000, gambar: "milo-susu.jpg" },
            { nama: "Macha Original", harga: 7000, gambar: "matcha.jpg" },
            { nama: "Macha Susu", harga: 8000, gambar: "matcha-susu.jpg" },
            { nama: "Chocolatos Original", harga: 7000, gambar: "chocolatos.jpg" },
            { nama: "Chocolatos Susu", harga: 8000, gambar: "choco-susu.jpg" },
            { nama: "Luwak Original", harga: 7000, gambar: "luwak.jpeg" },
            { nama: "Luwak Susu", harga: 8000, gambar: "luwak.jpeg" },
            { nama: "Gula Aren Original", harga: 7000, gambar: "gula-aren.png" },
            { nama: "Gula Aren Susu", harga: 8000, gambar: "aren-susu.jpg" },
            { nama: "Nescafe Original", harga: 7000, gambar: "nescafe.jpg" },
            { nama: "Nescafe Susu", harga: 8000, gambar: "nescafe-susu.jpg" },
            { nama: "Coffe Mix Original", harga: 7000, gambar: "coffe-mix.jpeg" },
            { nama: "Coffe Mix Susu", harga: 8000, gambar: "mix-susu.jpg" },
            { nama: "Kukubima Original", harga: 6000, gambar: "kukubima.jpeg" },
            { nama: "Kukubima Susu", harga: 7000, gambar: "bima-susu.jpg" },
            { nama: "Extra Joss Original", harga: 6000, gambar: "extrajoss.jpeg" },
            { nama: "Extra Joss Susu", harga: 7000, gambar: "joss-susu.jpg" },
            { nama: "Nutrisari Original", harga: 5000, gambar: "nutrisari.jpeg" },
            { nama: "Nutrisari Susu", harga: 6000, gambar: "sari-susu.jpg" },
            { nama: "Kopi Hitam", harga: 6000, gambar: "kopi-hitam.jpeg" },
            { nama: "Teh Manis", harga: 5000, gambar: "teh-manis.jpeg" },
            { nama: "Kopi Susu", harga: 9000, gambar: "kopi-susu.jpeg" }
        ]
    }
];

app.get('/', (req, res) => res.render('index'));
app.get('/menu', (req, res) => res.render('menu', { menus: menuData }));
app.get('/lokasi', (req, res) => {
    res.render('lokasi');
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Angkringan Caki Ready di http://localhost:${PORT}`);
});