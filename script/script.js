        // c'est un objet contenant les détails des produits
        const products = {
            1: {
                title: "Café Touba Authentique",
                price: "12,99 €",
                image: "https://images.unsplash.com/photo-1610889556528-9a770e32642f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
                description: "Notre café Touba est soigneusement sélectionné et torréfié selon la tradition sénégalaise. Un mélange unique de grains de café et de grains de selim qui donne une saveur épicée et aromatique incomparable."
            },
            2: {
                title: "Parfum Oud Oriental",
                price: "49,99 €",
                image: "https://images.unsplash.com/photo-1595425970377-2f8ded7c7b19?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
                description: "Un parfum envoûtant aux notes orientales, mêlant l'oud précieux à des essences rares. Une fragrance intense et durable qui vous accompagnera tout au long de la journée."
            },
            3: {
                title: "Chaussures Traditionnelles",
                price: "39,99 €",
                image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
                description: "Des chaussures artisanales confortables et élégantes, fabriquées à la main avec des matériaux de qualité. Parfaites pour compléter votre tenue traditionnelle ou moderne."
            },
            4: {
                title: "Robe Brodée Africaine",
                price: "59,99 €",
                image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
                description: "Une robe africaine élégante aux motifs traditionnels brodés à la main. Confectionnée dans un tissu de haute qualité, cette robe mettra en valeur votre silhouette lors des occasions spéciales."
            },
            5: {
                title: "Robe Brodée Africaine",
                price: "59,99 €",
                image:"./image/image.png",
                description: "Une robe africaine élégante aux motifs traditionnels brodés à la main. Confectionnée dans un tissu de haute qualité, cette robe mettra en valeur votre silhouette lors des occasions spéciales."
            }
        };

        // je selection les elemets du modal
        const modal = document.getElementById('productModal');
        const modalTitle = document.getElementById('modalTitle');
        const modalPrice = document.getElementById('modalPrice');
        const modalImage = document.getElementById('modalImage');
        const modalDescription = document.getElementById('modalDescription');
        const modalWhatsApp = document.getElementById('modalWhatsApp');
        const closeModal = document.querySelector('.close-modal');

        // Variable pour stocker le produit actuel
        let currentProduct = null;

        // O'ovre le modal avec les détails du produit apres avoir clique sur le bouton "voir details"
        document.querySelectorAll('.detail-btn').forEach(button => {
            button.addEventListener('click', () => {
                const productId = button.getAttribute('data-product');
                currentProduct = products[productId];
                
                if (currentProduct) {
                    modalTitle.textContent = currentProduct.title;
                    modalPrice.textContent = currentProduct.price;
                    modalImage.src = currentProduct.image;
                    modalDescription.textContent = currentProduct.description;
                    
                    // Mettre à jour le lien WhatsApp
                    const whatsappMessage = `Je suis intéressé par le produit: ${encodeURIComponent(currentProduct.title)} au prix de ${encodeURIComponent(currentProduct.price)}`;
                    modalWhatsApp.href = `https://wa.me/221762759658?text=${whatsappMessage}`;
                    
                    modal.style.display = 'flex';
                }
            });
        });

        // Ce code me permet d'envoyer un message whatsapp avec les details du produit
        document.querySelectorAll('.whatsapp-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                if (e.target.tagName === 'BUTTON') {
                    e.preventDefault();
                    
                    const productId = button.getAttribute('data-product');
                    const product = products[productId];
                    
                    if (product) {
                        const whatsappMessage = `Je souhaite commander: ${encodeURIComponent(product.title)} au prix de ${encodeURIComponent(product.price)}`;
                        window.open(`https://wa.me/221762759658?text=${whatsappMessage}`, '_blank');
                    }
                }
            });
        });

        // ici je ferme le modal
        closeModal.addEventListener('click', () => {
            modal.style.display = 'none';
        });

        // ici je ferme le modal si l'utilisateur clique en dehors du contenu du modal
        window.addEventListener('click', (event) => {
            if (event.target === modal) {
                modal.style.display = 'none';
            }
        });

        function detectWhatsApp() {
            const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
            const isWhatsApp = /WhatsApp/.test(navigator.userAgent);
            
            if (isMobile && !isWhatsApp) {
                document.querySelector('.alternative-contact').style.display = 'block';
            }
        }
        
        // Appeler la fonction au chargement
        window.addEventListener('load', detectWhatsApp);
        
        // Gestion du formulaire de contact
        document.getElementById('contactForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Ici je doit mettre le code pour envvoyer le formulaire
            // Pour l'instant, j'affiche juste un message de confirmation
            alert('Merci pour votre message ! Nous vous répondrons rapidement.');
            this.reset();
        });
