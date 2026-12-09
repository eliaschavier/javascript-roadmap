
// =================================================================
//                         Strict Mode
// =================================================================
{
  // Enables stricter rules for JavaScript execution.
  // Helps detect mistakes and prevents unsafe behavior.

  "use strict";

  // ================================
  //    Accidental Global Variables
  // ================================

  // Without strict mode, assigning to an undeclared variable creates a global variable.
  // In strict mode, this throws a ReferenceError.

  function test() {
    score = 100; // ReferenceError
  }


  // ================================
  //       Duplicate Parameters
  // ================================

  // Strict mode does not allow duplicate parameter names.

  function sum(a, a) { // SyntaxError in strict mode
    return a + a;
  }


  // ================================
  //              this
  // ================================

  // In a regular function called without an explicit receiver:
  // - Non-strict mode: this defaults to the global object.
  // - Strict mode: this is undefined.

  function showThis() {
    console.log(this);
  }

  showThis(); // undefined


  // ================================
  //          Other Restrictions
  // ================================

  // Prevents deleting variables and functions.
  // Prevents assigning values to read-only properties.
  // Prevents some invalid or unsafe operations.
  // Makes certain silent failures throw errors.


  // ================================
  //        Automatic Strict Mode
  // ================================

  // ES modules automatically run in strict mode.
  // Class bodies also automatically run in strict mode.
  // No "use strict" directive is required in these contexts.

  // Strict mode is not a type system like TypeScript.
  // It enforces stricter execution rules, not static types.
}
