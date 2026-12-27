{
  description = "Contral";

  inputs = {
    nixpkgs.url = "github:NixOS/nixpkgs/nixos-26.11";
  };

  outputs = { self, nixpkgs }:
  let 
    systems = [ "x86_64-linux" "aarch64-linux" ];
    forAllSystems = nixpkgs.lib.genAttrs systems;
  in 
  {
    devShells = forAllSystems (system:
    let
      pkgs = nixpkgs.legacyPackages.${system};
    in
    {
      default = pkgs.mkShell {
        packages = with pkgs; [
          nodejs_22

          python313
          uv
          ruff

          go
          gopls
          golangci-lint
          delve

          rustc
          cargo
          rustfmt
          clippy
          rust-analyzer
          
          gcc
          cmake
          ninja
          pkg-config
          openssl

          gdb
        ];

        RUST_SRC_PATH="${pkgs.rustPlatform.rustLibSrc}";
      };
    });
  };
}