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
ProductList.push(new Product("GeekGamesWebsite/Images/FamilyPortrait.png", "Testing", "Something Somthing..", "$100.00", "Board Games"));

function getTodaysItem()
{
  const date = new Date();

  let index = (date.getDate() -1) % ProductList.length

  return ProductList[index];
}
