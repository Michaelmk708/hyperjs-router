#![deny(clippy::all)]

use napi::bindgen_prelude::*;
use napi_derive::napi;

// 1. Stubbing complex types as requested by the reviewer
#[napi]
pub struct Request {}

#[napi]
pub struct Response {}

// 2. We expose the Rust struct to JS as 'NativeApplication' to avoid 
// naming collisions with the TypeScript wrapper class we are about to write.
#[napi(js_name = "NativeApplication")]
pub struct Application {}

#[napi]
impl Application {
    #[napi(constructor)]
    pub fn new() -> Self {
        Application {}
    }

    // Overload 1: Flat handlers with String or RegExp (Object) path
    #[napi]
    pub fn get_route_handlers(&self, _path: Either<String, Object>, _handlers: Vec<Function>) -> Result<()> {
        Ok(())
    }

    // Overload 2: HandlerParams (Functions or Arrays of Functions) with String or RegExp path
    #[napi]
    pub fn get_route_handler_params(&self, _path: Either<String, Object>, _handlers: Vec<Either<Function, Array>>) -> Result<()> {
        Ok(())
    }

    // Overload 3: Flat handlers with PathParams (String, RegExp, or Array of them)
    #[napi]
    pub fn get_path_handlers(&self, _path: Either3<String, Object, Array>, _handlers: Vec<Function>) -> Result<()> {
        Ok(())
    }

    // Overload 4: HandlerParams with PathParams
    #[napi]
    pub fn get_path_handler_params(&self, _path: Either3<String, Object, Array>, _handlers: Vec<Either<Function, Array>>) -> Result<()> {
        Ok(())
    }

    // Overload 5: Sub-application mounting
    #[napi]
    pub fn get_sub_application(&self, _path: Either3<String, Object, Array>, _sub_application: &Application) -> Result<()> {
        Ok(())
    }
}