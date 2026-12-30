package cli

import (
	"errors"
	"fmt"
	"io"
	"os"
	"os/exec"
	"path/filepath"
)

func findGUI() (string, bool) {
	if exe, err := exePathFn(); err == nil {
		if resolved, err := filepath.EvalSymlinks(exe); err == nil {
			exe = resolved
		}
		sibling := filepath.Join(filepath.Dir(exe), "gui")
		if info, err := os.Stat(sibling); err == nil && !info.IsDir() {
			return sibling, true
		}
	}
	path, err := exec.LookPath("gui")
	if err != nil {
		return "", false
	}
	return path, true
}

func runGUI(args []string, stdout, stderr io.Writer) int {
	path, ok := findGUI()
	if !ok {
		_, _ = fmt.Fprint(stderr, "GUI is not available: no binary found or not in $PATH")
		return 1
	}
	cmd := exec.Command(path, args...)
	cmd.Stdin = os.Stdin
	cmd.Stdout = stdout
	cmd.Stderr = stderr
	if err := cmd.Run(); err != nil {
		var exitErr *exec.ExitError
		if errors.As(err, &exitErr) {
			return exitErr.ExitCode()
		}
		_, _ = fmt.Fprintf(stderr, "run %s: %v", path, err)
		return 1
	}
	return 0
}
