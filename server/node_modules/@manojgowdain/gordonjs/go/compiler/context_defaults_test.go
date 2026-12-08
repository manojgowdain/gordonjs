package compiler

import (
	tcontext "github.com/nnstd/gun/compiler/context"
	"go/ast"
	"strconv"
	"testing"
)

func TestStringLitEscapesWindowsPaths(t *testing.T) {
	want := `C:\project\gonext\server\node_modules\cors\lib\index.js`
	got, err := strconv.Unquote(stringLit(want).Value)
	if err != nil {
		t.Fatalf("generated string literal is invalid: %v", err)
	}
	if got != want {
		t.Fatalf("unquoted string = %q, want %q", got, want)
	}
}

func TestRegisterDefaultBuiltinsIncludesDgram(t *testing.T) {
	ctx := tcontext.New()
	RegisterDefaultBuiltins(ctx)

	mod := ctx.LookupModule("dgram")
	if mod == nil {
		t.Fatal("expected dgram module mapping")
	}
	if mod.GoImportPath != "github.com/nnstd/gun/runtime/dgram" {
		t.Fatalf("unexpected dgram import path: %q", mod.GoImportPath)
	}
	if !mod.UseAsJSValue {
		t.Fatal("expected dgram to use AsJSValue")
	}
}

func TestRegisterDefaultBuiltinsIncludesScopedGordonJS(t *testing.T) {
	ctx := tcontext.New()
	RegisterDefaultBuiltins(ctx)

	for _, name := range []string{"gordonjs", "@manojgowdain/gordonjs"} {
		mod := ctx.LookupModule(name)
		if mod == nil {
			t.Fatalf("expected %q module mapping", name)
		}
		if mod.GoImportPath != "github.com/nnstd/gun/runtime/gordonjs" {
			t.Errorf("%q GoImportPath = %q", name, mod.GoImportPath)
		}
	}
}

func TestRegisterDefaultBuiltinsIncludesConstants(t *testing.T) {
	ctx := tcontext.New()
	RegisterDefaultBuiltins(ctx)

	mod := ctx.LookupModule("constants")
	if mod == nil {
		t.Fatal("expected constants module mapping")
	}
	if mod.GoImportPath != "github.com/nnstd/gun/runtime/constants" {
		t.Fatalf("unexpected constants import path: %q", mod.GoImportPath)
	}
	if !mod.UseAsJSValue {
		t.Fatal("expected constants to use AsJSValue")
	}
	if !IsKnownModule("constants") || !IsKnownModule("node:constants") {
		t.Fatal("expected constants and node:constants to be known modules")
	}
}

func TestDefaultContextRegistersBunFFI(t *testing.T) {
	ctx := tcontext.New()
	RegisterDefaultBuiltins(ctx)
	mod := ctx.LookupModule("bun:ffi")
	if mod == nil {
		t.Fatal("bun:ffi module not registered")
	}
	if mod.GoImportPath != "github.com/nnstd/gun/runtime/ffi" {
		t.Fatalf("GoImportPath = %q", mod.GoImportPath)
	}
	if mod.GoPkgName != "ffi" {
		t.Fatalf("GoPkgName = %q", mod.GoPkgName)
	}
	if !mod.UseAsJSValue {
		t.Fatal("bun:ffi should use AsJSValue imports")
	}
}

type testImports struct{}

func (testImports) AddImport(path string)               {}
func (testImports) AddAliasedImport(path, alias string) {}
func (testImports) SetNeedsGlobalSync()                 {}
func (testImports) SourcePath() string                  { return "" }

func TestRegisterDefaultBuiltinsIncludesFetch(t *testing.T) {
	ctx := tcontext.New()
	RegisterDefaultBuiltins(ctx)

	if !ctx.IsKnownGlobal("fetch") {
		t.Fatal("expected fetch to be a known global")
	}
	if ctx.LookupIdentifier("fetch") == nil {
		t.Fatal("expected fetch identifier mapping")
	}
	if expr := ctx.TransformGlobalCall("fetch", []ast.Expr{}, testImports{}); expr == nil {
		t.Fatal("expected fetch global call transform")
	}
}

func TestRegisterDefaultBuiltinsIncludesURLGlobals(t *testing.T) {
	ctx := tcontext.New()
	RegisterDefaultBuiltins(ctx)

	for _, name := range []string{"URL", "URLSearchParams", "FormData"} {
		if !ctx.IsKnownGlobal(name) {
			t.Fatalf("expected %s to be a known global", name)
		}
		if ctx.LookupIdentifier(name) == nil {
			t.Fatalf("expected %s identifier mapping", name)
		}
		if expr := ctx.TransformBuiltinNew(name, []ast.Expr{}, testImports{}); expr == nil {
			t.Fatalf("expected %s constructor transform", name)
		}
	}
}
