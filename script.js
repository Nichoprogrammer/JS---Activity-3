var ninja1 = {
  hp: 100,

  strength: 15,

  attack: function () {
    return Math.floor(Math.random() * this.strength + 1);
  },
};

var ninja2 = {
  hp: 150,

  strength: 10,

  attack: function () {
    return Math.floor(Math.random() * this.strength + 1);
  },
};

let round = 1;
while (round <= 10) {
  console.log(`===  Round  ${round} ===`);

  let ninja1Damage = ninja1.attack();
  ninja2.hp -= ninja1Damage;
  if (ninja2.hp <= 0) ninja2.hp = 0;
  console.log(`Ninja1 attacks Ninja2 and does a damage of ${ninja1Damage}!`);
  console.log(`Ninja1 health: ${ninja1.hp} Ninja2 health: ${ninja2.hp}`);

  let ninja2Damage = ninja2.attack();
  ninja1.hp -= ninja2Damage;
  if (ninja1.hp <= 0) ninja1.hp = 0;
  console.log(`Ninja2 attacks Ninja1 and does a damage of ${ninja2Damage}!`);
  console.log(`Ninja2 health: ${ninja2.hp} Ninja1 health: ${ninja1.hp}`);

  round++;
}

console.log("Game Over");
if (ninja1.hp > ninja2) {
  console.log("Ninja 1 WINS!!!!!");
} else if (ninja1.hp < ninja2) {
  console.log("Ninja 2 WINS!!!!!");
} else {
  console.log("DRAW");
}
