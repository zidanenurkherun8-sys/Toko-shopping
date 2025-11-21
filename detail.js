document.addEventListener('DOMContentLoaded', () => {
    // 1. DATA DUMMY PRODUK LENGKAP DENGAN ULASAN
    const rawProducts = [
        { id: 1, name: "Headset Gaming Nirkabel Pro Max", price: 850000, store: "ElectroZone", city: "Jakarta", rating: 4.8, sold: 120, category: "Elektronik", 
          desc: "Headset gaming profesional dengan koneksi nirkabel ultra cepat dan suara 7.1 surround. Dilengkapi mikrofon HD dan bantalan telinga yang nyaman.", 
          reviews: [
              { user: "Budi Santoso", text: "Suara jernih, sangat nyaman dipakai lama. Worth the price!", rating: 5 },
              { user: "Ani Wijaya", text: "Kualitas mikrofon bagus. Pengiriman cepat.", rating: 4 },
              { user: "Rudi Hartono", text: "Baterai tahan lama, tidak ada lag saat bermain game.", rating: 5 },
          ]
        },
        { id: 2, name: "Dress Wanita Floral Midi Korean Style", price: 175000, store: "Fashionista ID", city: "Bandung", rating: 4.5, sold: 350, category: "Fashion Wanita", 
          desc: "Dress midi dengan motif floral cantik, sangat nyaman dan stylish untuk acara santai. Bahan katun premium.", 
          reviews: [
              { user: "Citra Dewi", text: "Cantik sekali! Sesuai gambar dan ukuran pas.", rating: 5 },
              { user: "Luna Maya", text: "Bahannya adem, cocok untuk cuaca panas.", rating: 4 },
          ] 
        },
        { id: 3, name: "Sepatu Sneakers Pria Running Series 5", price: 420000, store: "Sport King", city: "Surabaya", rating: 4.9, sold: 210, category: "Fashion Pria", 
          desc: "Sepatu lari ringan dengan bantalan responsif, cocok untuk jogging harian atau marathon. Desain modern dan tersedia dalam berbagai warna.", 
          reviews: [
              { user: "Dony Pradana", text: "Ringan banget, lari jadi lebih enak.", rating: 5 },
              { user: "Eko S", text: "Sedikit kekecilan, tapi kualitas oke.", rating: 4 },
          ]
        },
        // Anda bisa menambahkan data produk lainnya di sini
    ];

    // Fungsi Pembantu untuk Format Mata Uang
    const formatCurrency = (number) => {
        return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(number);
    };

    // Ambil ID produk dari URL (query string)
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));

    // Cari produk berdasarkan ID
    const product = rawProducts.find(p => p.id === productId);

    if (!product) {
        // Tampilkan pesan jika produk tidak ditemukan
        document.getElementById('product-detail-container').innerHTML = '<h2>Produk Tidak Ditemukan. Kembali ke <a href="index.html">Halaman Utama</a></h2>';
        return;
    }

    // 2. TAMPILKAN DETAIL PRODUK
    const detailContainer = document.getElementById('product-detail-container');
    const descriptionElement = document.getElementById('product-description');
    const reviewsBox = document.querySelector('.reviews-box h3');
    const reviewsElement = document.getElementById('product-reviews');

    // Tampilkan jumlah ulasan di heading
    reviewsBox.textContent = `Ulasan Pembeli (${product.reviews.length} Ulasan)`;

    // Simulasi Image URL
    const imageUrl = `https://via.placeholder.com/400x400?text=${product.name.split(' ')[0]}+Product`;

    detailContainer.innerHTML = `
        <div class="detail-image-gallery">
            <img src="${imageUrl}" alt="${product.name}">
        </div>
        <div class="detail-info">
            <h1>${product.name}</h1>
            <div class="rating">
                <i class="fas fa-star" style="color: gold;"></i> 
                ${product.rating} | Terjual ${product.sold} | ${product.reviews.length} Ulasan
            </div>
            <div class="price">${formatCurrency(product.price)}</div>
            <p>Stok Tersedia | Dikirim dari: **${product.city}**</p>
            <div class="store-info" style="margin-top: 15px;">
                <p><i class="fas fa-store"></i> Toko: **${product.store}**</p>
            </div>
            
            <div class="product-actions">
                <button class="add-to-cart-btn" id="add-to-cart"><i class="fas fa-cart-plus"></i> Tambah ke Keranjang</button>
                <button class="buy-now-btn">Beli Sekarang</button>
            </div>
        </div>
    `;

    // Tampilkan Deskripsi
    descriptionElement.textContent = product.desc;

    // Tampilkan Ulasan
    reviewsElement.innerHTML = '';
    product.reviews.forEach(review => {
        const starIcons = Array(review.rating).fill('<i class="fas fa-star" style="color: gold; font-size: 0.8em;"></i>').join('');
        const reviewHtml = `
            <div class="review-item">
                <strong>${review.user}</strong> - ${starIcons} <br>
                <p>${review.text}</p>
            </div>
        `;
        reviewsElement.innerHTML += reviewHtml;
    });

    // 3. LOGIKA KERANJANG BELANJA (Simulasi)
    const addToCartBtn = document.getElementById('add-to-cart');
    addToCartBtn.addEventListener('click', () => {
        alert(`Berhasil menambahkan "${product.name}" ke keranjang belanja Anda! (Simulasi)`);
    });
});
