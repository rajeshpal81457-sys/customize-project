 // Header scroll effect
        window.addEventListener('scroll', function() {
            const header = document.querySelector('header');
            if (window.scrollY > 100) {
                header.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
                header.style.background = 'rgba(255, 255, 255, 0.98)';
            } else {
                header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.08)';
                header.style.background = 'rgba(255, 255, 255, 0.95)';
            }
        });
        
        // Cart functionality
        let cartCount = 0;
        const cartButtons = document.querySelectorAll('.btn-primary');
        const cartCountElement = document.querySelector('.cart-count');
        
        cartButtons.forEach(button => {
            if (button.textContent.includes('Cart') && !button.classList.contains('user-btn')) {
                button.addEventListener('click', function() {
                    cartCount++;
                    cartCountElement.textContent = cartCount;
                    
                    // Animation effect
                    cartCountElement.parentElement.animate([
                        { transform: 'scale(1)' },
                        { transform: 'scale(1.3)' },
                        { transform: 'scale(1)' }
                    ], {
                        duration: 300
                    });
                    
                    // Show success message
                    const productName = this.closest('.product-card') ? 
                        this.closest('.product-card').querySelector('h3').textContent : 
                        "Custom T-Shirt";
                    alert(`${productName} added to cart!`);
                });
            }
        });
        
        // Customizer Modal Functions
        function openCustomizer(type) {
            const modal = document.getElementById('customizer-modal');
            modal.style.display = 'flex';
            
            if (type === 'tshirt') {
                document.querySelector('.customizer-controls h2').textContent = "Customize Your T-Shirt";
            } else {
                document.querySelector('.customizer-controls h2').textContent = "Customize Your Photo Frame";
            }
        }
        
        function closeCustomizer() {
            document.getElementById('customizer-modal').style.display = 'none';
        }
        
        // Close modal when clicking outside content
        window.addEventListener('click', function(event) {
            const modal = document.getElementById('customizer-modal');
            if (event.target === modal) {
                closeCustomizer();
            }
        });
        
        // T-Shirt Color Selection
        function selectColor(color, name) {
            // Update color options
            document.querySelectorAll('.color-option').forEach(option => {
                option.classList.remove('selected');
            });
            event.target.classList.add('selected');
            
            // Update t-shirt preview
            document.getElementById('tshirt-base').src = `https://via.placeholder.com/280x350/${color.replace('#', '')}/ffffff?text=${name}+T-Shirt`;
        }
        
        // Design Upload Handler
        function handleDesignUpload(event) {
            const file = event.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    document.getElementById('design-preview').src = e.target.result;
                    document.getElementById('design-preview').style.display = 'block';
                }
                reader.readAsDataURL(file);
            }
        }
        
        // Text Preview Updater
        function updateTextPreview() {
            const text = document.getElementById('custom-text').value || "Your Text Here";
            const font = document.getElementById('font-select').value;
            const color = document.getElementById('text-color').value;
            
            const textPreview = document.getElementById('text-preview');
            textPreview.textContent = text;
            textPreview.style.fontFamily = font;
            textPreview.style.color = color;
        }
        
        // Add to cart from customizer
        document.querySelector('.add-to-cart-btn').addEventListener('click', function() {
            cartCount++;
            cartCountElement.textContent = cartCount;
            closeCustomizer();
            
            // Animation effect
            cartCountElement.parentElement.animate([
                { transform: 'scale(1)' },
                { transform: 'scale(1.3)' },
                { transform: 'scale(1)' }
            ], {
                duration: 300
            });
            
            alert("Your custom design has been added to cart!");
        });
        
        // Smooth scrolling for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    window.scrollTo({
                        top: target.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            });
        });
        
        // Apply button functionality
        const applyButtons = document.querySelectorAll('.vacancy-card .btn');
        applyButtons.forEach(button => {
            button.addEventListener('click', function() {
                const position = this.closest('.vacancy-card').querySelector('h3').textContent;
                alert(`Thank you for your interest in the ${position} position!\nPlease email your resume to careers@customcraft.com.`);
            });
        });
        
        //product slider
        document.addEventListener('DOMContentLoaded', function() {
    const slider = document.getElementById('slider');
    const slides = document.querySelectorAll('.slide');
    const indicators = document.querySelectorAll('.indicator');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    let currentSlide = 0;
    const slideCount = slides.length;
    let autoSlideInterval;
    
    function initSlider() {
        updateSlider();
        startAutoSlide();
    }

    function updateSlider() {
        slider.style.transform = `translateX(-${currentSlide * 100}%)`;

        indicators.forEach((indicator, index) => {
            indicator.classList.toggle('active', index === currentSlide);
        });

        slides.forEach((slide, index) => {
            slide.classList.toggle('active', index === currentSlide);
        });
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % slideCount;
        updateSlider();
        resetAutoSlide();
    }

    function prevSlide() {
        currentSlide = (currentSlide - 1 + slideCount) % slideCount;
        updateSlider();
        resetAutoSlide();
    }

    function startAutoSlide() {
        autoSlideInterval = setInterval(nextSlide, 5000);
    }

    function resetAutoSlide() {
        clearInterval(autoSlideInterval);
        startAutoSlide();
    }

    prevBtn.addEventListener('click', prevSlide);
    nextBtn.addEventListener('click', nextSlide);

    indicators.forEach(indicator => {
        indicator.addEventListener('click', function() {
            currentSlide = parseInt(this.getAttribute('data-index'));
            updateSlider();
            resetAutoSlide();
        });
    });

    initSlider();

    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', function() {
            const productTitle = this.closest('.slide').querySelector('.product-title').textContent;
            alert(`Added to cart: ${productTitle}`);
        });
    });
});

    
