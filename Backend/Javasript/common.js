
// GLOBALTRADE - SHARED HEADER AND FOOTER

const header = document.getElementById("site-header");

if (header) {
    header.innerHTML = `
        <div class="topbar">
            <span>Welcome to GlobalTrade B2B Marketplace</span>
            <span>Connecting Buyers & Suppliers Worldwide</span>
        </div>

        <header class="navbar">
            <a href="index.html" class="logo">
                Global<span>Trade</span>
            </a>

            <nav class="nav-links">
                <a href="index.html">Home</a>
                <a href="about.html">About</a>
                <a href="categories.html">Categories</a>
                <a href="products.html">Products</a>
                <a href="suppliers.html">Suppliers</a>
                <a href="contact.html">Contact</a>
            </nav>

            <div class="nav-actions">
                <a href="login.html">Login</a>
                <a href="buyer-register.html" class="btn">Join Free</a>
            </div>
        </header>
    `;

    const currentPage = window.location.pathname.split("/").pop();

    header.querySelectorAll(".nav-links a").forEach(function(link) {
        if (link.getAttribute("href") === currentPage) {
            link.classList.add("active");
        }
    });
}

const footer = document.getElementById("site-footer");

if (footer) {
    footer.innerHTML = `
        <footer class="footer">
            <div class="footer-content">
                <div>
                    <h3>Global<span style="color:#08a6c8;">Trade</span></h3>
                    <p>
                        Connecting buyers and suppliers through
                        a global B2B marketplace.
                    </p>
                </div>

                <div class="footer-links">
                    <h3>Explore</h3>
                    <a href="about.html">About Us</a>
                    <a href="categories.html">Categories</a>
                    <a href="products.html">Products</a>
                    <a href="suppliers.html">Suppliers</a>
                </div>

                <div class="footer-links">
                    <h3>Account</h3>
                    <a href="login.html">Login</a>
                    <a href="buyer-register.html">Buyer Registration</a>
                    <a href="seller-register.html">Seller Registration</a>
                    <a href="contact.html">Contact Us</a>
                </div>
            </div>

            <div class="footer-bottom">
                © 2026 GlobalTrade. All Rights Reserved.
            </div>
        </footer>
    `;
}
