function Product(image, name, description, cost, category)
{
  this.image = image;
  this.name = name;
  this.description = description;
  this.cost = cost;
  this.category = category;
}

let ProductList = [];
ProductList.push(new Product("test", "Name", "Description", "cost", "Category"));
ProductList.push(new Product("../Images/Backdrop.png", "Testing", "Something Somthing..", "$100.00", "Board Games"));
