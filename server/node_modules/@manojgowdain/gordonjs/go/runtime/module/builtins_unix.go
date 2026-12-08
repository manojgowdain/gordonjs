//go:build !windows

package module

import (
	"github.com/nnstd/gun/runtime/dgram"
	"github.com/nnstd/gun/runtime/ffi"
	"github.com/nnstd/gun/runtime/v8"
)

func registerPlatformBuiltins() {
	ModuleRegistry["dgram"] = dgram.AsJSValue
	ModuleRegistry["v8"] = v8.AsJSValue
	ModuleRegistry["bun:ffi"] = ffi.AsJSValue
}
