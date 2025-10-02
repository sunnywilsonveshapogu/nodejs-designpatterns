class Sandwich {
  constructor() {
    this.ingredients = [];
  }
}

class SandwichBuilder {
  constructor() {
    this.sandwich = new Sandwich();
  }

  addIngredient(ingredient) {
    this.sandwich.ingredients.push(ingredient);
    return this;
  }

  build() {
    return this.sandwich;
  }
}

module.exports = { SandwichBuilder };

if (require.main === module) {
  const sandwich = new SandwichBuilder()
    .addIngredient('bread')
    .addIngredient('cheese')
    .addIngredient('lettuce')
    .build();

  console.log('Sandwich ingredients:', sandwich.ingredients);
}
