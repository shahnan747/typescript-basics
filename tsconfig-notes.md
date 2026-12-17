1. What does Compile mean?
- Compile means converting TypeScript into JavaScript.
- tsc checks for errors and creates .js files.
- It uses tsconfig.json for settings.
- Types are removed when JavaScript is generated.
2. JavaScript Modules
- Modules help split a big project into smaller files.
- export shares code from a file.
- import uses code from another file.
- CommonJS is the older Node.js system.
- ES Modules (ESM) is the modern import and export system.
3. Module
- Decides which module system the compiled JavaScript uses.
- nodenext is commonly used for Node.js projects.
- esnext or preserve is commonly used with modern front-end tools.
- With nodenext, imports often use .js extensions.
4. Target
- Decides which JavaScript version TypeScript produces.
- Examples: es2019, es2022 and esnext.
- Newer targets support modern JavaScript features.
- es2022 or newer is suitable for modern environments.
5. Strict
- strict enables stronger type checking.
- It helps catch mistakes and handle missing values properly.
- Keep "strict": true to write safer code.
- Don't turn it off just to hide errors.
6. rootDir, outDir and include
- rootDir = where your TypeScript files are kept.
- outDir = where compiled JavaScript files are saved.
- include = which files TypeScript should compile.
- Don't edit files inside dist because they can be overwritten.
7. Debugging Helpers
- noEmitOnError stops JavaScript files from being generated when there are errors.
- sourceMap helps find errors in the original TypeScript files.
- These settings make debugging easier.
8. forceConsistentCasingInFileNames
- Makes sure import file names use the correct capital and small letters.
- Example: Math.js and math.js are treated as different file names.
- This helps avoid import errors, especially on different operating systems.


Experiment A – Modules: I saw that TypeScript changes the output depending on the module setting: it can use CommonJS (require) or ES Modules (import).

Experiment B – Strict, noEmitOnError and sourceMap: I saw that strict mode catches mistakes before running the code, noEmitOnError stops output when there are errors, and source maps help me find errors in my original TypeScript file.

Experiment C – Target: I saw that changing the target JavaScript version changes how TypeScript converts modern features into JavaScript code.


1. What does tsc do to your .ts files?
tsc does two jobs:
- Type checking: Finds mistakes in the TypeScript code.
- Compiling: Converts TypeScript files (.ts) into JavaScript files (.js).
2. What is the difference between CommonJS and ES Modules?
Both are ways to share code between files.
- CommonJS: Uses require() to import code.
const add = require("./math");
- ES Modules: Uses import to import code.
import { add } from "./math.js";
3. Why should you never let AI turn off strict to fix errors?
Because strict mode helps catch mistakes before the code runs. Turning it off only hides potential problems instead of fixing them.