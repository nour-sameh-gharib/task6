 const container = document.getElementById("productsContainer");

    // Fetch products
    fetch("https://fakestoreapi.com/products")
      .then(res => res.json())
      .then(products => {
        products.forEach(product => {
          // Create card
          const card = document.createElement("div");
          card.className = "card";

          // Image
          const img = document.createElement("img");
          img.src = product.image;

          // Title
          const title = document.createElement("h3");
          title.textContent = product.title;

          // Category
          const category = document.createElement("p");
          category.textContent = "Category: " + product.category;

          // Price
          const price = document.createElement("p");
          price.textContent = "Price: $" + product.price;

          // Rating
          const rating = document.createElement("p");
          rating.textContent = "Rating: " + product.rating.rate ;

          // Button
          const btn = document.createElement("button");
          btn.className = "btn";
          btn.textContent = "Show Details";
          btn.onclick = () => {
            alert(product.description);
          };

          // Append to card
          card.appendChild(img);
          card.appendChild(title);
          card.appendChild(category);
          card.appendChild(price);
          card.appendChild(rating);
          card.appendChild(btn);

          // Append card to container
          container.appendChild(card);
        });
      })
      .catch(err => console.error(err));
