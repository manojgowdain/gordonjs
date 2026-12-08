//go:build windows

package module

import jsvalue "github.com/nnstd/gun/runtime/builtin"

func registerPlatformBuiltins() {
	ModuleRegistry["dgram"] = unsupportedBuiltin("dgram", "createSocket")
	ModuleRegistry["v8"] = unsupportedBuiltin("v8")
	ModuleRegistry["bun:ffi"] = unsupportedBuiltin("bun:ffi", "dlopen", "cc")
}

func unsupportedBuiltin(module string, exports ...string) *jsvalue.JSValue {
	builtin := jsvalue.NewObject()
	for _, name := range exports {
		name := name
		builtin.Set(name, jsvalue.NewFunction(func(_ ...*jsvalue.JSValue) *jsvalue.JSValue {
			panic("built-in " + module + "." + name + " is unavailable on Windows")
		}))
	}
	return builtin
}
