
{
  // =================================================================
  //                    Using the this Keyword
  // =================================================================

  // "this" refers to the context in which a function is called.
  // Its value depends on how the function is invoked.


  // ================================
  //            In a Method
  // ================================

  // When a method is called through an object,
  // "this" refers to the object immediately before the method.

  const person = {
    name: "Alex",

    introduce() {
      console.log(this.name);
    }
  };

  person.introduce(); // "Alex"

  // The same method can be used by different objects.
  // "this" refers to the object that calls the method.

  const person2 = {
    name: "Mary",
    introduce: person.introduce
  };

  person2.introduce(); // "Mary"

  // Nested objects:
  // "this" refers to the object directly calling the method.

  const account = {
    owner: "Elias",

    details: {
      owner: "John",

      showOwner() {
        console.log(this.owner);
      }
    }
  };

  account.details.showOwner(); // "John"


  // ================================
  //           In a Function
  // ================================

  // When a regular function is called independently,
  // "this" depends on Strict Mode.

  // Without Strict Mode:
  // "this" refers to the global object (window in browsers).

  function showThis() {
    console.log(this);
  }

  showThis(); // window (browser, non-strict mode)

  // With Strict Mode:
  // "this" is undefined when the function is called independently.

  "use strict";

  function showName() {
    console.log(this);
  }

  showName(); // undefined

  // Accessing a property on undefined throws a TypeError.

  function getName() {
    console.log(this.name);
  }

  getName(); // TypeError in strict mode


  // ================================
  //        Method vs. Function
  // ================================

  const user = {
    name: "Sarah",

    getName() {
      return this.name;
    }
  };

  // Called through the object: "this" refers to user.
  user.getName(); // "Sarah"

  // Extracting the method removes its original receiver.
  const getUserName = user.getName;

  getUserName(); // TypeError in strict mode

  // Important:
  // "this" depends on how a regular function is called,
  // not where it was originally defined or stored.
}
