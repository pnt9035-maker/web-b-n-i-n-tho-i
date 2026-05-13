$(document).ready(function () {

    let currentSlide = 0;
    let slides = $(".slide");

    // Hiện slide đầu tiên
    slides.eq(currentSlide).show();

    // Hàm đổi slide
    function showSlide() {

        slides.fadeOut(1000);

        currentSlide++;

        if (currentSlide >= slides.length) {
            currentSlide = 0;
        }

        slides.eq(currentSlide).fadeIn(1000);
    }

    // Tự động chạy slideshow
    setInterval(showSlide, 3000);

    // Nút tìm kiếm
    $(".search-box button").click(function () {
        let keyword = $(".search-box input").val();
        if (keyword == "") {
            alert("Vui lòng nhập từ khóa!");
        } else {
            alert("Bạn tìm kiếm: " + keyword);
        }
    });

    // Dữ liệu sản phẩm (15 sản phẩm)
    const products = [
        { id: 1, name: "iPhone 15 Pro", brand: "Apple", price: 25000000, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjW_NgTswHbHOJHmW4jW3T82jiYVpwvqpk3A&s" },
        { id: 2, name: "Samsung Galaxy S24", brand: "Samsung", price: 20000000, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqsbo4pdCyKX16QMAbTpMA2AuC7v9bMY3AXg&s" },
        { id: 3, name: "Sony Xperia 1 V", brand: "Sony", price: 22000000, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWW3kMFow_gnfCENOl4pBLOkPzArGNjSF4Dw&s" },
        { id: 4, name: "MacBook Air M2", brand: "Apple", price: 23000000, image: "https://cdn.tgdd.vn/Products/Images/44/325306/apple-macbook-air-m2-2022-16gb-256gb-10gpu-xanh-1-750x500.jpg" },
        { id: 5, name: "Dell XPS 15", brand: "Dell", price: 28000000, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtMvqjfIXsjFF9Rml1HLxIfZHQmUQTW6CMYA&s" },
        { id: 6, name: "Samsung Galaxy A54", brand: "Samsung", price: 8000000, image: "https://demobile.vn/wp-content/uploads/2023/03/samsung-galaxy-a54-5g-thong-so-ky-thuat-va-nhung-dieu-ban-can.jpg" },
        { id: 7, name: "Tai nghe Sony WH-1000XM5", brand: "Sony", price: 7000000, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlkqAJImLbr8PXr4UeEMzFrCPreBHOU11f0w&s" },
        { id: 8, name: "Dell Inspiron 15", brand: "Dell", price: 12000000, image: "https://cdn.tgdd.vn/Products/Images/44/321192/dell-inspiron-15-3520-i5-25p231-1-2-750x500.jpg" },
        { id: 9, name: "iPhone 13", brand: "Apple", price: 14000000, image: "https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/i/p/iphone-13_2_2.jpg" },
        { id: 10, name: "Samsung Galaxy Watch 6", brand: "Samsung", price: 6000000, image: "https://cdn.tgdd.vn//News/0//Galaxy-Watch-6-756x568.jpg" },
        { id: 11, name: "Loa Sony SRS-XB13", brand: "Sony", price: 1200000, image: "https://cdn.tgdd.vn/Products/Images/2162/199949/loa-bluetooth-sony-srs-xb31-avatar-600x600.jpg" },
        { id: 12, name: "Màn hình Dell Ultrasharp", brand: "Dell", price: 9000000, image: "https://cdn.tgdd.vn/Products/Images/5697/308042/dell-u2723qe-27-inch-uhd-1-700x467.jpg" },
        { id: 13, name: "Apple Watch Series 9", brand: "Apple", price: 10000000, image: "https://cdn1.viettelstore.vn/images/Product/ProductImage/medium/AW-S9-GPS-SportBand-Mid1.jpg" },
        { id: 14, name: "Tai nghe Galaxy Buds 2", brand: "Samsung", price: 2500000, image: "https://cdn.tgdd.vn/Products/Images/54/316448/tai-nghe-bluetooth-true-wireless-samsung-galaxy-buds-fe-r400n-290224-051438-600x600.jpg" },
        { id: 15, name: "Máy ảnh Sony Alpha A6400", brand: "Sony", price: 18000000, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBSUL456MlynD-biUUXox9dCcgXmy52HUdlg&s" }
    ];

    let cart = [];

    // Hàm format tiền tệ
    function formatMoney(amount) {
        return amount.toLocaleString('vi-VN') + "đ";
    }

    // Hiển thị sản phẩm
    function renderProducts(productList) {
        let html = "";
        if (productList.length === 0) {
            html = "<p style='grid-column: 1/-1;'>Không tìm thấy sản phẩm nào.</p>";
        } else {
            productList.forEach(p => {
                html += `
                    <div class="product-card">
                        <img src="${p.image}" alt="${p.name}">
                        <div class="product-info">
                            <div class="product-brand">${p.brand}</div>
                            <div class="product-name">${p.name}</div>
                            <div class="product-price">${formatMoney(p.price)}</div>
                            <button class="add-to-cart-btn" data-id="${p.id}">Thêm vào giỏ</button>
                        </div>
                    </div>
                `;
            });
        }
        $("#product-list").html(html);
    }

    // Khởi tạo hiển thị tất cả
    renderProducts(products);

    // Xử lý lọc sản phẩm
    function filterProducts() {
        // Lấy danh sách hãng đã chọn
        let selectedBrands = [];
        $(".brand-filter:checked").each(function () {
            selectedBrands.push($(this).val());
        });

        // Lấy mức giá đã chọn
        let priceFilter = $(".price-filter:checked").val();

        // Lọc mảng
        let filtered = products.filter(p => {
            // Lọc theo hãng
            let matchBrand = selectedBrands.length === 0 || selectedBrands.includes(p.brand);

            // Lọc theo giá
            let matchPrice = true;
            if (priceFilter === "under-5") {
                matchPrice = p.price < 5000000;
            } else if (priceFilter === "5-15") {
                matchPrice = p.price >= 5000000 && p.price <= 15000000;
            } else if (priceFilter === "over-15") {
                matchPrice = p.price > 15000000;
            }

            return matchBrand && matchPrice;
        });

        renderProducts(filtered);
    }

    // Lắng nghe sự kiện đổi bộ lọc
    $(".brand-filter, .price-filter").change(filterProducts);

    // ==========================================
    // GIỎ HÀNG
    // ==========================================

    // Thêm vào giỏ
    $(document).on("click", ".add-to-cart-btn", function () {
        let id = $(this).data("id");
        let product = products.find(p => p.id === id);

        let existingItem = cart.find(item => item.id === id);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ ...product, quantity: 1 });
        }

        updateCart();
        alert("Đã thêm " + product.name + " vào giỏ hàng!");
    });

    // Cập nhật giao diện giỏ hàng
    function updateCart() {
        // Cập nhật số lượng trên header
        let totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
        $("#cart-count").text(totalCount);

        // Render bảng giỏ hàng
        let tbody = "";
        let totalPrice = 0;
        cart.forEach(item => {
            let itemTotal = item.price * item.quantity;
            totalPrice += itemTotal;
            tbody += `
                <tr>
                    <td>
                        <div style="display:flex; align-items:center; gap:10px; justify-content:center;">
                            <img src="${item.image}" alt="">
                            <span>${item.name}</span>
                        </div>
                    </td>
                    <td>${formatMoney(item.price)}</td>
                    <td>${item.quantity}</td>
                    <td>${formatMoney(itemTotal)}</td>
                    <td><button class="remove-item-btn" data-id="${item.id}">Xóa</button></td>
                </tr>
            `;
        });
        $("#cart-body").html(tbody);
        $("#total-price").text(formatMoney(totalPrice));
    }

    // Xóa sản phẩm khỏi giỏ
    $(document).on("click", ".remove-item-btn", function () {
        let id = $(this).data("id");
        cart = cart.filter(item => item.id !== id);
        updateCart();
    });

    // Modal Giỏ Hàng Mở/Đóng
    $("#cart-btn").click(function () {
        $("#cart-modal").fadeIn();
    });

    $(".close-btn").click(function () {
        $("#cart-modal").fadeOut();
    });

    $(window).click(function (e) {
        if ($(e.target).is("#cart-modal")) {
            $("#cart-modal").fadeOut();
        }
    });

    $(".checkout-btn").click(function () {
        if (cart.length === 0) {
            alert("Giỏ hàng đang trống!");
        } else {
            alert("Thanh toán thành công! Cảm ơn bạn.");
            cart = [];
            updateCart();
            $("#cart-modal").fadeOut();
        }
    });
});