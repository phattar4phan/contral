package cli

import (
	"fmt"
	"io"
	"os"
	"path/filepath"
)

func runUninstall(stdout, stderr io.Writer) int {
	exe, err := exePathFn()
	if err != nil {
		_, _ = fmt.Fprintf(stderr, "locate executable: %v\n", err)
		return 1
	}
	if resolved, err := filepath.EvalSymlinks(exe); err == nil {
		exe = resolved
	}
	if err := os.Remove(exe); err != nil {
		_, _ = fmt.Fprintf(stderr, "remove %s: %v (try running with sudo or remove it manually)\n", exe, err)
		return 1
	}
	_, _ = fmt.Fprintf(stdout, "Removed %s\n", exe)
	return 0
}
