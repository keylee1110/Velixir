param(
  [switch]$RunLint,
  [switch]$RunBuild,
  [switch]$Strict
)

$ErrorActionPreference = "Stop"

function Write-Section($Text) {
  Write-Host ""
  Write-Host "== $Text ==" -ForegroundColor Cyan
}

function Pass($Text) {
  Write-Host "PASS $Text" -ForegroundColor Green
}

function Warn($Text) {
  Write-Host "WARN $Text" -ForegroundColor Yellow
}

function Fail($Text) {
  Write-Host "FAIL $Text" -ForegroundColor Red
  if ($Strict) { exit 1 }
}

function Test-PathOrWarn($Path, $Label) {
  if (Test-Path -LiteralPath $Path) { Pass $Label } else { Fail "$Label missing: $Path" }
}

Write-Section "Velixir Preflight"

if (!(Test-Path "package.json")) {
  Fail "Run this script from the Next.js project root where package.json exists."
  exit 1
}

$pkg = Get-Content "package.json" -Raw | ConvertFrom-Json

Write-Section "Dependencies"

$deps = @{}
if ($pkg.dependencies) {
  $pkg.dependencies.PSObject.Properties | ForEach-Object { $deps[$_.Name] = $_.Value }
}
$devDeps = @{}
if ($pkg.devDependencies) {
  $pkg.devDependencies.PSObject.Properties | ForEach-Object { $devDeps[$_.Name] = $_.Value }
}

foreach ($dep in @("next", "react", "react-dom")) {
  if ($deps.ContainsKey($dep)) { Pass "$dep installed" } else { Fail "$dep missing" }
}

if ($devDeps.ContainsKey("typescript")) { Pass "typescript installed" } else { Fail "typescript missing" }
if ($devDeps.ContainsKey("tailwindcss") -or $deps.ContainsKey("tailwindcss")) { Pass "tailwindcss installed" } else { Fail "tailwindcss missing" }

Write-Section "Required Files"

$required = @(
  "design.md",
  "src\app\page.tsx",
  "src\app\fragrances\page.tsx",
  "src\app\products\[slug]\page.tsx",
  "src\app\story\page.tsx",
  "src\app\contact\page.tsx",
  "src\data\products.ts",
  "src\components\AnnouncementBar.tsx",
  "src\components\Header.tsx",
  "src\components\HeroVideo.tsx",
  "src\components\ProductGrid.tsx",
  "src\components\ProductCard.tsx",
  "src\components\EditorialSection.tsx",
  "src\components\BenefitsSection.tsx",
  "src\components\Footer.tsx",
  "src\components\ProductDetail.tsx",
  "src\components\Button.tsx"
)

foreach ($file in $required) {
  Test-PathOrWarn $file $file
}

Write-Section "Assets"

$assets = @(
  "public\videos\hero.mp4",
  "public\images\product-demeter.png",
  "public\images\product-athena.png",
  "public\images\product-icarus.png",
  "public\images\product-orion.png",
  "public\images\story.jpg",
  "public\images\campaign.jpg"
)

foreach ($asset in $assets) {
  if (Test-Path $asset) { Pass $asset } else { Warn "Placeholder asset missing: $asset" }
}

Write-Section "Project Content Audit"

if (Test-Path ".agents\scripts\velixir_audit.mjs") {
  node ".agents\scripts\velixir_audit.mjs"
} else {
  Warn "velixir_audit.mjs not found; skipping JS audit"
}

if ($RunLint) {
  Write-Section "npm run lint"
  npm run lint
}

if ($RunBuild) {
  Write-Section "npm run build"
  npm run build
}

Write-Host ""
Write-Host "Velixir preflight complete." -ForegroundColor Cyan
