function Product(image, name, description, cost, category)
{
  this.image = image;
  this.name = name;
  this.description = description;
  this.cost = cost;
  this.category = category;
}


let ProductList = [];
ProductList.push(new Product("GeekGamesWebsite/Images/FamilyPortrait.png", "Name", "Description", "cost", "Category"));
ProductList.push(new Product("GeekGamesWebsite/Images/FamilyPortrait.png", "Testing", "Something Somthing..", "$100.00", "Board Games"));

function getTodaysItem()
{
  const date = new Date();

  let index = (date.getDate() -1) % ProductList.length

  return ProductList[index];
}
