document.addEventListener('DOMContentLoaded', () => {
    // 1. DATA PRODUK DUMMY LENGKAP
    const rawProducts = [
        { id: 1, name: "Headset Gaming Nirkabel Pro Max", price: 850000, store: "ElectroZone", city: "Jakarta", rating: 4.8, sold: 120, category: "Elektronik", desc: "Headset gaming profesional dengan koneksi nirkabel ultra cepat dan suara 7.1 surround.", reviews: 5 },
        { id: 2, name: "Dress Wanita Floral Midi Korean Style", price: 175000, store: "Fashionista ID", city: "Bandung", rating: 4.5, sold: 350, category: "Fashion Wanita", desc: "Dress midi dengan motif floral cantik, sangat nyaman dan stylish untuk acara santai.", reviews: 10 },
        { id: 3, name: "Sepatu Sneakers Pria Running Series 5", price: 420000, store: "Sport King", city: "Surabaya", rating: 4.9, sold: 210, category: "Fashion Pria", desc: "Sepatu lari ringan dengan bantalan responsif, cocok untuk jogging harian atau marathon.", reviews: 8 },
        { id: 4, name: "Panci Set Anti Lengket Premium 8 Pcs", price: 310000, store: "Dapur Hebat", city: "Semarang", rating: 4.7, sold: 45, category: "Rumah Tangga", desc: "Satu set panci lengkap anti lengket, memasak menjadi lebih mudah dan sehat.", reviews: 3 },
        { id: 5, name: "Smartwatch Digital Anti Air X20", price: 550000, store: "Gadget Corner", city: "Jakarta", rating: 4.6, sold: 180, category: "Elektronik", desc: "Smartwatch canggih dengan fitur pelacak detak jantung, notifikasi, dan tahan air.", reviews: 7 },
        { id: 6, name: "Lipstik Matte Tahan Lama No. 05", price: 99000, store: "Beauty Lux", city: "Bandung", rating: 5.0, sold: 700, category: "Kecantikan", desc: "Lipstik matte dengan formula ringan, tahan lama hingga 12 jam tanpa membuat bibir kering.", reviews: 25 },
        { id: 7, name: "Laptop Ultrabook 13 inch", price: 12000000, store: "PC Master", city: "Jakarta", rating: 4.9, sold: 30, category: "Elektronik", desc: "Laptop tipis dan ringan, performa tinggi untuk pekerjaan berat dan mobilitas.", reviews: 4 },
        { id: 8, name: "Jaket Kulit Pria Vintage Style", price: 650000, store: "Fashion Pria Keren", city: "Yogyakarta", rating: 4.3, sold: 90, category: "Fashion Pria", desc: "Jaket kulit sintetis dengan desain vintage yang timeless, membuat penampilan maskulin.", reviews: 6 },
    ];
    
    let currentProducts = [...rawProducts]; 

    const productList = document.getElementById('product-list');
    const searchInput = document.getElementById('search-input');
    const sortSelect = document.getElementById('sort-select');
    const searchButton = document.getElementById('search-button');

    // Fungsi Pembantu untuk Format Mata Uang
    const formatCurrency = (number) => {
        return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(number);
    };

    // Fungsi untuk membuat elemen HTML Product Card
    function createProductCard(product) {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.setAttribute('data-id', product.id);

        const imageUrl = `https://via.placeholder.com/200x180?text=${product.name.split(' ')[0]}`;

        card.innerHTML = `
            <img src="${imageUrl}" alt="${product.name}">
            <div class="product-info">
                <h4>${product.name}</h4>
                <div class="price">${formatCurrency(product.price)}</div>
                <div class="store"><i class="fas fa-store"></i> ${product.store} | ${product.city}</div>
                <div class="rating">
                    <i class="fas fa-star" style="color: gold;"></i> 
                    ${product.rating} | Terjual ${product.sold}
                </div>
            </div>
        `;

        // Redirect ke halaman detail saat diklik
        card.addEventListener('click', () => {
            window.location.href = `detail.html?id=${product.id}`; 
        });

        return card;
    }

    // 2. FUNGSI SORTING PRODUK
    function sortProducts(products, sortBy) {
        if (sortBy === 'default') {
            return products.sort((a, b) => a.id - b.id); 
        } else if (sortBy === 'price-asc') {
            return products.sort((a, b) => a.price - b.price);
        } else if (sortBy === 'price-desc') {
            return products.sort((a, b) => b.price - a.price);
        } else if (sortBy === 'rating-desc') {
            return products.sort((a, b) => b.rating - a.rating);
        } else if (sortBy === 'sold-desc') {
            return products.sort((a, b) => b.sold - a.sold);
        }
        return products;
    }

    // 3. FUNGSI TAMPILKAN PRODUK (RENDER)
    function renderProducts(productsToDisplay) {
        productList.innerHTML = ''; 
        if (productsToDisplay.length === 0) {
            productList.innerHTML = '<p style="text-align: center; width: 100%; grid-column: 1 / -1; padding: 20px; background: white; border-radius: 8px;">**Maaf, produk tidak ditemukan.** Coba kata kunci lain.</p>';
            return;
        }

        productsToDisplay.forEach(product => {
            productList.appendChild(createProductCard(product));
        });
    }
    
    // 4. FUNGSI PENCARIAN (FILTER)
    function performSearch(query) {
        const lowerCaseQuery = query.toLowerCase().trim();
        
        const filteredProducts = rawProducts.filter(product => 
            product.name.toLowerCase().includes(lowerCaseQuery) || 
            product.store.toLowerCase().includes(lowerCaseQuery) ||
            product.category.toLowerCase().includes(lowerCaseQuery)
        );
        
        currentProducts = filteredProducts; 
        const sortedProducts = sortProducts(currentProducts, sortSelect.value);
        renderProducts(sortedProducts);
    }
    
    // 5. EVENT LISTENERS
    
    // Saat nilai sortir diubah
    sortSelect.addEventListener('change', () => {
        const sortedProducts = sortProducts(currentProducts, sortSelect.value);
        renderProducts(sortedProducts);
    });

    // Event Listener untuk search
    searchButton.addEventListener('click', () => {
        performSearch(searchInput.value);
    });
    
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            performSearch(searchInput.value);
        }
    });
    
    // Tampilkan semua produk saat dimuat
    renderProducts(sortProducts(currentProducts, sortSelect.value));
    
    // 6. SIMULASI TIMER FLASH SALE
    const flashSaleTimer = document.querySelector('.carousel-slider h2');
    let secondsLeft = 3600; // 1 jam

    function updateTimer() {
        const h = String(Math.floor(secondsLeft / 3600)).padStart(2, '0');
        const m = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, '0');
        const s = String(secondsLeft % 60).padStart(2, '0');

        flashSaleTimer.textContent = `Flash Sale Kilat! Berakhir dalam ${h}:${m}:${s}`;
        
        if (secondsLeft > 0) {
            secondsLeft--;
        } else {
            flashSaleTimer.textContent = `Flash Sale Selesai!`;
            clearInterval(timerInterval);
        }
    }

    const timerInterval = setInterval(updateTimer, 1000);
    updateTimer();
});