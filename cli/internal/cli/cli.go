package cli

import (
	"fmt"
	"io"
	"os"
)

var Version = "dev"

var exePathFn = os.Executable

const usage = `Usage: cnt [options]

Options:
	(none)			Start GUI
	help			Show this help
	uninstall		Uninstall contral
	update			Update to the latest stable version (alias: upgrade)
`

func Run(args []string, stdout, stderr io.Writer) int {
	if len(args) == 0 {
		return runGUI(args, stdout, stderr)
	}
	switch args[0] {
	case "help", "--help", "-h":
		_, _ = fmt.Fprint(stdout, usage)
		return 0
	case "uninstall":
		return runUninstall(stdout, stderr)
	case "update", "upgrade":
		return runUpdate(stdout, stderr)
	default:
		_, _ = fmt.Fprint(stderr, usage)
		return 2
	}
}
