- Error message - What I understand - what JavaScript did instead in Step 1.
- Error 1 - Type string is not assignable to type number - giftWrap was a string instead of number - JavaScript joined "20" to 1000 and showed 100020 instead of adding them.
- Error 2 - laptop is possibly undefined  - if the product is not found, JavaScript will crash when trying to access laptop.price.
- Error 3 - Expected 2 arguments, but got 1 - Tax rate is missing — JavaScript used undefined in the calculation and returned NaN.
- Error 4 - Property 'email' does not exist on type 'Customer'.Did you mean 'email'? - misspelled email property - JavaScript returned undefined instead of showing the customer's email.
- Error 5 - Argument of type 'string' is not assignable to parameter of type 'boolean' - argument 'no' is a string changed to boolean 'false' - JavaScript treated it as true and added 50 to the total.
- Error 6 - 'tablet' is possibly 'undefined' - Tablet does not exist in the products list — JavaScript returned undefined, then crashed when the code tried to read tablet.price.

- We use TypeScript to catch mistakes before our code runs.

Especially when AI writes code:
1. AI can make mistakes, and TypeScript helps find them.
2. It checks if we use the correct data types, like numbers and strings.
3. It catches spelling mistakes in property names.
4. It warns us when something might be missing, like a product.
5. It makes code easier to understand.
6. It saves time because we can fix errors early.
- AI helps us write code faster, and TypeScript helps us check that the code is correct.