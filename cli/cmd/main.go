package main

import (
	"os"

	cli "github.com/phattar4phan/contral/cli/internal/cli"
)

func main() {
	os.Exit(cli.Run(os.Args[1:], os.Stdout, os.Stderr))
}
