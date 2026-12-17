1. In dist/store/main.js, what did each import line turn into? Which module system is that?
- Each import statements changed to require() calls
import { OrderStatus, type Order } from "./types.js"; changed to
const types_js_1 = require("./types.js");
- OrderStatus is kept because it's a real value used by the program.
- type Order disappears because it's only used for type checking.
- require() loads the module.

Our compiled JavaScript uses CommonJS because it uses require() to load modules.
- CommonJS: Uses require() and module.exports.
- ES Modules (ESM): Uses import and export.

2. Open dist/store/types.js. The interfaces and type aliases are gone. Why? And why is OrderStatus (the enum) still there?
- The interfaces and type aliases are only used by TypeScript to check your code. 
For example:
- ProductId checks that an ID is a number or string.
- Category checks that the category is one of the three allowed values.
- Product checks that a product has the correct properties.
- Order checks that an order has the correct structure.
JavaScript doesn't understand or need these types at runtime, so TypeScript removes them.

- Because OrderStatus is an enum, and it creates a real JavaScript object.

- interface and type help TypeScript check your code.
- enum creates values that your program can use when it runs.
That's why the interfaces and type aliases disappear, but OrderStatus stays.

3. In dist/store/inventory.js, what happened to the import type line?
- import type is removed during compilation because types are only needed by TypeScript, not JavaScript at runtime. Because Product, ProductId, and Category are only used for type checking.They help TypeScript check the code while we're writing it, but JavaScript doesn't need them when the program runs.

4. What are the .js.map files for?
- .js.map files are called source map files.
They help us connect the compiled JavaScript back to the original TypeScript code.
- .js.map files help us find errors in our original TypeScript (.ts) code, even after it has been converted into JavaScript (.js).

5. Why do the imports say "./types.js" when the file is types.ts?
Because TypeScript changes .ts files into .js files when compiling. So even though we write types.ts, the compiled JavaScript file is types.js.

Break it on purpose
Bug - Error message - Explanation - checks that protected
1. In main.ts, change the rice category to "toys" - Type '"toys"' is not assignable to type 'Category'- "toys" is not in the Category - Literal type check — Category only allows "electronics", "books", or "food".

2. In main.ts, remove the if (book) check around the first console.log - 'book' is possibly undefined - Possibly undefined check — TypeScript warns that the book might not exist before you use it.

3. In inventory.ts, change the return line of finalPrice to return (product.price - (product.price * discount) / 100).toFixed(2) -  Type 'string' is not assignable to type 'number' - the function is expected to return a number, but .toFixed(2) returns a string - Return type check — the function expects a number, not a string.

4. In main.ts, change the import to "./Inventory.js" (capital I) - File name '/Users/shahna/Desktop/typescript-basics/src/store/Inventory.ts' differs from already included file name '/Users/shahna/Desktop/typescript-basics/src/store/inventory.ts' only in casing.
  The file is in the program because:
    Matched by include pattern 'src' in '/Users/shahna/Desktop/typescript-basics/tsconfig.json' - name casing - File name casing check — TypeScript catches differences in uppercase and lowercase letters in file names.