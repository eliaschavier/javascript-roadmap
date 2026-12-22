// =================================================================
//                         'this' Keyword
// =================================================================
// `this` refers to the object associated with the current function execution. 
// Its value depends on how the function is called, except in arrow functions, which inherit it from their scope.

{
  // =================================================================
  //                         1. In a Method
  // =================================================================

  // When a function is called as an object method, `this` refers to the object that calls the method.

  const user = {
    name: "Alex",
    greet() {
      console.log(this.name);
    }
  };

  user.greet(); // "Alex"

  // `this` refers to the object before the dot (`user`).

  // =================================================================
  //                         2. In a Function
  // =================================================================

  // In regular functions, `this` depends on how the function is called.

  function showThis() {
    console.log(this);
  }

  // Non-strict mode: `this` refers to the global object.
  // Strict mode: `this` is undefined.

  // Extracting a method and calling it independently loses its original object context.

  const person = {
    name: "John",
    getName() {
      return this.name;
    }
  };

  const getName = person.getName;

  // getName(); // TypeError in strict mode because `this` is undefined.

  // `bind()` creates a new function with a permanently assigned `this`.

  const boundGetName = person.getName.bind(person);

  console.log(boundGetName()); // "John"


  // =================================================================
  //                         3. Using It Alone
  // =================================================================

  // In a classic browser script, top-level `this` refers to `window`.

  console.log(this === window); // true (classic browser script)

  // In an ES module, top-level `this` is undefined.

  // Modules automatically use strict mode.


  // =================================================================
  //                         4. In Event Handlers
  // =================================================================

  // In a regular event handler, `this` refers to the element to which the event listener is attached.

  const button = document.querySelector("button");

  button.addEventListener("click", function (event) {
    console.log(this); // The button element
    console.log(this === event.currentTarget); // true
  });

  // `event.target`: the element where the event originated.
  // `event.currentTarget`: the element with the active listener.

  // Arrow event handlers do not bind `this` to the element.


  // =================================================================
  //                         5. In Arrow Functions
  // =================================================================

  // Arrow functions do not have their own `this`.
  // They inherit it from the surrounding lexical scope.

  const account = {
    owner: "John",

    showOwner() {
      const show = () => {
        console.log(this.owner);
      };

      show();
    }
  };

  account.showOwner(); // "John"

  // The arrow function inherits `this` from showOwner().

  // An arrow function used directly as an object method does not receive the object as its `this`.

  const anotherAccount = {
    owner: "Mary",
    showOwner: () => {
      console.log(this.owner); // Not "Mary"
    }
  };

  anotherAccount.showOwner();


  // =================================================================
  //                         Quick Summary
  // =================================================================

  // Method             -> Object calling the method.
  // Regular function   -> Depends on how it is called.
  // Used alone         -> window (classic browser script),
  //                       undefined (ES module).
  // Event handler      -> Element with the listener (regular function).
  // Arrow function     -> Inherits `this` from its lexical scope.
}

// =================================================================
//                 Function Borrowing & Explicit Binding
// =================================================================

// Function borrowing allows an object to use a method belonging to another object without duplicating the method.
// Explicit binding allows us to control what `this` refers to.

{
  // =================================================================
  //                         1. Function Borrowing
  // =================================================================

  const person1 = {
    name: "Alex",

    introduce() {
      console.log(`Hi, I'm ${this.name}`);
    }
  };

  const person2 = {
    name: "John"
  };

  // Borrowing person1's method and executing it with person2 as `this`.

  person1.introduce.call(person2);

  // Output: "Hi, I'm John"

  // The method belongs to person1, but `this` refers to person2.


  // =================================================================
  //                         2. Explicit Binding
  // =================================================================

  // Explicit binding allows us to manually define the `this` value when calling a regular function.

  function introduce(greeting, punctuation) {
    console.log(`${greeting}, ${this.name}${punctuation}`);
  }

  const user = { name: "Alex" };


  // -----------------------------------------------------------------
  //                         call()
  // -----------------------------------------------------------------

  // Executes the function immediately.
  // Arguments are passed individually.

  introduce.call(user, "Hello", "!");

  // Output: "Hello, Alex!"


  // -----------------------------------------------------------------
  //                         apply()
  // -----------------------------------------------------------------

  // Executes the function immediately.
  // Arguments are passed as an array (or array-like object).

  introduce.apply(user, ["Hi", "."]);

  // Output: "Hi, Alex."


  // -----------------------------------------------------------------
  //                         bind()
  // -----------------------------------------------------------------

  // Returns a new function with a permanently assigned `this`.
  // It does NOT execute the function immediately.
  // It can also pre-fill function arguments (partial application).

  const sayHey = introduce.bind(user, "Hey");

  sayHey("!");

  // Output: "Hey, Alex!"

  // `this` is bound to user.
  // "Hey" is pre-filled as the first argument.
  // "!" is supplied when the new function is called.

  // We can also pre-fill all arguments:

  const sayHello = introduce.bind(user, "Hello", "!");

  sayHello();

  // Output: "Hello, Alex!"


  // =================================================================
  //                         Quick Comparison
  // =================================================================

  // call()  -> Executes immediately; arguments passed individually.
  // apply() -> Executes immediately; arguments passed as an array.
  // bind()  -> Returns a new function; can pre-fill arguments.


  // =================================================================
  //                         Key Takeaways
  // =================================================================

  // 1. A borrowed method can operate on a different object.
  // 2. `call()` and `apply()` execute functions immediately.
  // 3. `bind()` creates a new function for later execution.
  // 4. `bind()` can set `this` and pre-fill arguments.
  // 5. These methods are useful for controlling function context.
}
