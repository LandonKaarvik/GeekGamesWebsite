function Product(image, name, description, cost, category)
{
  this.image = image;
  this.name = name;
  this.description = description;
  this.cost = cost;
  this.category = category;
}


let ProductList = [];
ProductList.push(new Product("GeekGamesWebsite/Images/Product-Images/Yikezee's.jpeg", "Yikezee's", "Roll it to the limit for the ultimate win in the Yikezee's game! In this easy to learn game of strategy and luck", "$16.99", "Card-Game"));
ProductList.push(new Product("GeekGamesWebsite/Images/Product-Images/Poops_And_Ladders.jpeg", "Poops and Ladders", "The fun game for the whole family. First to the top wins it all", "$10.99", "Board Games"));

function getTodaysItem()
{
  const date = new Date();

  let index = (date.getDate() -1) % ProductList.length

  return ProductList[index];
}
