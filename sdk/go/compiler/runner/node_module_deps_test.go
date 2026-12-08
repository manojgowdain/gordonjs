package runner

import (
	"os"
	"path/filepath"
	"strings"
	"testing"
)

func TestWriteNodeModuleDependencyImports(t *testing.T) {
	root := t.TempDir()
	sourceDir := filepath.Join(root, "node_modules", "cors")
	dependencyDir := filepath.Join(root, "node_modules", "object-assign")
	outDir := filepath.Join(root, "build", "cors")
	for _, dir := range []string{sourceDir, dependencyDir, outDir} {
		if err := os.MkdirAll(dir, 0755); err != nil {
			t.Fatal(err)
		}
	}

	sourcePath := filepath.Join(sourceDir, "index.js")
	if err := os.WriteFile(sourcePath, []byte(`const assign = require("object-assign");`), 0644); err != nil {
		t.Fatal(err)
	}

	if err := writeNodeModuleDependencyImports([]string{sourcePath}, outDir, "gunrun", "cors"); err != nil {
		t.Fatal(err)
	}

	generated, err := os.ReadFile(filepath.Join(outDir, "zz_gun_dependencies.go"))
	if err != nil {
		t.Fatal(err)
	}
	if !strings.Contains(string(generated), `_ "gunrun/object_assign"`) {
		t.Fatalf("generated dependency imports do not include object-assign:\n%s", generated)
	}
}
