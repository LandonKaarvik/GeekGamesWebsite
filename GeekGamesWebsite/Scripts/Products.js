function Product(image, name, description, cost, category, page)
{
  this.image = image;
  this.name = name;
  this.description = description;
  this.cost = cost;
  this.category = category;
  this.page = page;
}


let ProductList = [];
ProductList.push(new Product("GeekGamesWebsite/Images/Product-Images/Yikezee's.jpeg", "Yikezee's", "Roll it to the limit for the ultimate win in the Yikezee's game! In this easy to learn game of strategy and luck", "$16.99", "Card-Game", "yikezees.html"));
ProductList.push(new Product("GeekGamesWebsite/Images/Product-Images/Poops_And_Ladders.jpeg", "Poops and Ladders", "The fun game for the whole family. First to the top wins it all", "$10.99", "Board Games", "poops_and_ladders.html"));
ProductList.push(new Product("GeekGamesWebsite/Images/Product-Images/Tree_Trunk.jpeg", "Tree Trunk", "Find adventure in a marvelous asymmetric game. Tree Trunk is a game of woodland conquest and morality. Stalk the woods as one of the loners, seize the initiative with the pompous birds of prey, rule over your subjects as the cat army, or command the rebellion to create a new order.", "$69.99", "Board Games", "tree_trunk.html"));
ProductList.push(new Product("GeekGamesWebsite/Images/Product-Images/Red_Truck.jpeg", "Model Red Truck", "Bring nostalgic holiday charm into your home with this meticulously crafted vintage red pickup truck miniature.", "$21.99", "Miniatures", "truck.html"));

function getTodaysItem()
{
  const date = new Date();

  let index = (date.getDate() -1) % ProductList.length

  return ProductList[index];
}

const catalogueGrid = document.querySelector(".catalogue-product-grid");

if (catalogueGrid) {
  ProductList.forEach(function (product) {
    const card = document.createElement("article");
    card.className = "catalogue-product-card";
    card.dataset.category = product.category.replace(/-/g, " ").toLowerCase();

    const imageLink = document.createElement("a");
    imageLink.className = "product-image-link";
    imageLink.href = product.page;

    const image = document.createElement("img");
    image.className = "product-image";
    image.src = product.image;
    image.alt = product.name;
    imageLink.appendChild(image);
    card.appendChild(imageLink);

    const nameLink = document.createElement("a");
    nameLink.className = "product-name-link";
    nameLink.href = product.page;

    const name = document.createElement("h2");
    name.className = "product-name";
    name.textContent = product.name;
    nameLink.appendChild(name);
    card.appendChild(nameLink);

    const description = document.createElement("p");
    description.className = "product-description";
    description.textContent = product.description;
    card.appendChild(description);

    const category = document.createElement("p");
    category.className = "product-category";
    category.textContent = "Category: " + product.category.replace(/-/g, " ");
    card.appendChild(category);

    const price = document.createElement("p");
    price.className = "product-price";
    price.textContent = product.cost;
    card.appendChild(price);

    catalogueGrid.appendChild(card);
  });

  const categoryButtons = document.querySelectorAll(".category-button");
  categoryButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const selectedCategory = button.dataset.category;

      catalogueGrid.querySelectorAll(".catalogue-product-card").forEach(function (card) {
        card.hidden = selectedCategory !== "all" && card.dataset.category.toLowerCase() !== selectedCategory;
      });

      categoryButtons.forEach(function (categoryButton) {
        const isActive = categoryButton === button;
        categoryButton.classList.toggle("active", isActive);
        categoryButton.setAttribute("aria-pressed", String(isActive));
      });
    });
  });
}
