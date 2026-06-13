"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Application = void 0;
// Import the auto-generated Rust bindings
const index_js_1 = require("./index.js");
class Application {
    nativeApp;
    constructor() {
        this.nativeApp = new index_js_1.NativeApplication();
    }
    // 2. The Runtime Dispatcher Implementation 
    get(path, ...args) {
        // Check Overload 5: Sub-application mounting
        if (args.length === 1 && args[0] instanceof Application) {
            this.nativeApp.getSubApplication(path, args[0].nativeApp);
            return this;
        }
        // Determine the shape of the arguments for overloads 1-4
        const hasNestedArrays = args.some(arg => Array.isArray(arg));
        const isPathParamsArray = Array.isArray(path);
        // Dispatch to the correct monomorphized Rust binding
        if (isPathParamsArray) {
            if (hasNestedArrays) {
                this.nativeApp.getPathHandlerParams(path, args);
            }
            else {
                this.nativeApp.getPathHandlers(path, args);
            }
        }
        else {
            if (hasNestedArrays) {
                this.nativeApp.getRouteHandlerParams(path, args);
            }
            else {
                this.nativeApp.getRouteHandlers(path, args);
            }
        }
        // Return 'this' to satisfy the chainable IRouterMatcher requirement
        return this;
    }
}
exports.Application = Application;
