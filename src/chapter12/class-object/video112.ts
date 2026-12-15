export {};
console.log("Class And Object ");

//Class : Dinh nghia tong quat
class Lion {
  // Mieu ta dac diem
  name: string | undefined;
  color: string | undefined;

  //Mieu ta hanh vi
  sleep() {
    console.log("Lion is sleeping...", this.name);
  }
}

//Mieu ta cu the tung Lion => Object
const lion1 = new Lion();
lion1.color = "yellow";
lion1.name = "simba";
lion1.sleep();

const lion2 = new Lion();
lion1.color = "white";
lion1.name = "bakan";
lion1.sleep();
