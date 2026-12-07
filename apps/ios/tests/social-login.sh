#!/bin/bash
# 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
set -euo pipefail
cd "$(dirname "$0")/.."
test_dir=$(mktemp -d)
trap 'rm -rf "$test_dir"' EXIT
swiftc nuphos-ios/Services/NuphosWeb.swift tests/SocialLoginTests.swift -o "$test_dir/social-login"
"$test_dir/social-login"
