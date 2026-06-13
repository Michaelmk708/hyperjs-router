import type { 
  IRouterMatcher, 
  PathParams, 
  RequestHandler, 
  RequestHandlerParams 
} from 'express-serve-static-core';

// Import the auto-generated Rust bindings
import { NativeApplication } from './index.js'; 

export type IRouterPartial = {
  get: IRouterMatcher<IRouterPartial, 'get'>
}

export class Application implements IRouterPartial {
  private nativeApp: NativeApplication;

  constructor() {
    this.nativeApp = new NativeApplication();
  }

  // 1. The 5 Interface Overload Declarations 
  get<Route extends string | RegExp>(path: Route, ...handlers: Array<RequestHandler<any>>): this;
  get<Path extends string | RegExp>(path: Path, ...handlers: Array<RequestHandlerParams<any>>): this;
  get(path: PathParams, ...handlers: Array<RequestHandler<any>>): this;
  get(path: PathParams, ...handlers: Array<RequestHandlerParams<any>>): this;
  get(path: PathParams, subApplication: Application): this;

  // 2. The Runtime Dispatcher Implementation 
  get(path: any, ...args: any[]): this {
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
      } else {
        this.nativeApp.getPathHandlers(path, args);
      }
    } else {
      if (hasNestedArrays) {
        this.nativeApp.getRouteHandlerParams(path, args);
      } else {
        this.nativeApp.getRouteHandlers(path, args);
      }
    }

    // Return 'this' to satisfy the chainable IRouterMatcher requirement
    return this;
  }
}