# Sets up the online (Turso) database: creates tables, an admin account, the 15 courses and lesson outlines.
# Run from the project folder:  powershell -ExecutionPolicy Bypass -File .\setup-turso.ps1
$env:DATABASE_URL = "libsql://packetandpixel-arcane-virgo-tplftl.aws-us-east-2.turso.io"

$secure = Read-Host "Paste the NEW Turso token, then press Enter" -AsSecureString
$env:DATABASE_AUTH_TOKEN = [Runtime.InteropServices.Marshal]::PtrToStringAuto([Runtime.InteropServices.Marshal]::SecureStringToBSTR($secure))

$email = Read-Host "Admin email"
$name = Read-Host "Admin name"
$pw = Read-Host "Admin password (8+ characters, not common)"

Write-Host "`n1/4 Creating tables..."
npx drizzle-kit push
Write-Host "`n2/4 Creating admin..."
node scripts/create-admin.cjs $email $pw $name
Write-Host "`n3/4 Adding courses..."
npm run seed:courses
Write-Host "`n4/4 Adding lesson outlines..."
npm run seed:lessons
Write-Host "`nDone."
