package cli

import "encoding/json"
import "fmt"
import "io"
import "net/http"
import "os"
import "path/filepath"
import "runtime"
import "strings"

var releaseURL, httpClient = "https://api.github.com/repos/phattar4phan/contral/releases/latest", http.DefaultClient

type asset struct {
	Name string `json:"name"`
	URL  string `json:"browser_download_url"`
}
type release struct {
	TagName string  `json:"tag_name"`
	Assets  []asset `json:"assets"`
}

func pickAsset(assets []asset, goos, goarch, tag string) (asset, bool) {
	prefix := fmt.Sprintf("cnt-%s-%s-", goos, goarch)
	fallback, found := asset{}, false
	for _, a := range assets {
		if a.Name == prefix+tag {
			return a, true
		}
		if !found && strings.HasPrefix(a.Name, prefix) && filepath.Ext(a.Name) == "" {
			fallback, found = a, true
		}
	}
	return fallback, found
}
func runUpdate(stdout, stderr io.Writer) int {
	fail := func(format string, args ...any) int { _, _ = fmt.Fprintf(stderr, format, args...); return 1 }
	req, err := http.NewRequest(http.MethodGet, releaseURL, nil)
	if err != nil {
		return fail("check for updates: %v\n", err)
	}
	req.Header.Set("User-Agent", "cnt")
	resp, err := httpClient.Do(req)
	if err != nil {
		return fail("check for updates: %v\n", err)
	}
	defer func() { _ = resp.Body.Close() }()
	if resp.StatusCode == http.StatusNotFound {
		return fail("check for updates: %s: no release found yet\n", resp.Status)
	}
	if resp.StatusCode != http.StatusOK {
		return fail("check for updates: %s\n", resp.Status)
	}
	var rel release
	if err := json.NewDecoder(resp.Body).Decode(&rel); err != nil {
		return fail("check for updates: %v\n", err)
	}
	if strings.TrimPrefix(rel.TagName, "v") == strings.TrimPrefix(Version, "v") {
		_, _ = fmt.Fprintf(stdout, "contral is up to date (%s)\n", Version)
		return 0
	}
	chosen, ok := pickAsset(rel.Assets, runtime.GOOS, runtime.GOARCH, rel.TagName)
	if !ok {
		return fail("no downloadable binary for %s/%s in release %s\n", runtime.GOOS, runtime.GOARCH, rel.TagName)
	}
	exe, err := exePathFn()
	if err != nil {
		return fail("locate executable: %v\n", err)
	}
	if resolved, err := filepath.EvalSymlinks(exe); err == nil {
		exe = resolved
	}
	tmp, err := os.CreateTemp(filepath.Dir(exe), ".cnt-update-*")
	if err != nil {
		return fail("update: %v\n", err)
	}
	defer func() { _ = tmp.Close(); _ = os.Remove(tmp.Name()) }()
	dl, err := httpClient.Get(chosen.URL)
	if err != nil {
		return fail("download update: %v\n", err)
	}
	defer func() { _ = dl.Body.Close() }()
	if dl.StatusCode != http.StatusOK {
		return fail("download update: %s\n", dl.Status)
	}
	if _, err := io.Copy(tmp, dl.Body); err != nil {
		return fail("download update: %v\n", err)
	}
	if err := tmp.Chmod(0o755); err != nil {
		return fail("update: %v\n", err)
	}
	if err := tmp.Close(); err != nil {
		return fail("update: %v\n", err)
	}
	if err := os.Rename(tmp.Name(), exe); err != nil {
		return fail("update: %v\n", err)
	}
	_, _ = fmt.Fprintf(stdout, "Updated to %s\n", rel.TagName)
	return 0
}
