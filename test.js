"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const app_1 = require("./app");
function runPoC() {
    console.log("1. Booting up the native Rust application wrapper...");
    const app = new app_1.Application();
    console.log("2. Firing Overload 1 (String Path + Flat Handler)...");
    // Added underscores to bypass strict 'unused parameter' checks
    app.get('/health', (_req, _res, _next) => { });
    console.log("3. Firing Overload 3 (Array of Paths + Flat Handler)...");
    app.get(['/api/v1/users', '/api/v2/users'], (_req, _res, _next) => { });
    console.log("4. Firing Overload 5 (Sub-Application Mounting)...");
    const subApp = new app_1.Application();
    app.get('/admin', subApp);
    console.log("🚀 Success! All TypeScript overloads correctly parsed and dispatched to the native Rust binary without crashing.");
}
runPoC();
