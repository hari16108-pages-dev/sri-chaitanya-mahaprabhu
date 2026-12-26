# Updated: 2026-12-25 - Reliable local sideload installer for SRI CHAITANYA MAHAPRABHU (Edge/Chromium PWA)
# NOTE: This installs the Windows wrapper pointing to https://hari16108.pages.dev/.
#       Make sure your latest cloudflare-deployment/ folder is deployed there to see the latest Japa player.

# Check that we're on a supported Windows version
$currentWindowsVersion = (Get-WmiObject Win32_OperatingSystem).Version -as [Version]
$minWindowsVersion = "10.0.19041" -as [Version]
if ($currentWindowsVersion -And $currentWindowsVersion -lt $minWindowsVersion) {
	throw "To install your app, you need to be running Windows version " + $minWindowsVersion + " or greater"
}

# Resolve script folder reliably even when launched via right-click -> Run with PowerShell
$baseDir = if ($PSScriptRoot) { $PSScriptRoot } else { (Get-Location).Path }
$msixPath = Join-Path $baseDir "SRI CHAITANYA MAHAPRABHU.sideload.msix"
$installerExe = Join-Path $baseDir "utils\pwainstaller.exe"

if (-not (Test-Path $msixPath)) {
	Write-Error "Missing sideload package: $msixPath"
	Read-Host -Prompt "Press enter to exit"
	exit 1
}
if (-not (Test-Path $installerExe)) {
	Write-Error "Missing installer utility: $installerExe"
	Read-Host -Prompt "Press enter to exit"
	exit 1
}

# Install the app using pwainstaller.exe
Write-Host "Installing SRI CHAITANYA MAHAPRABHU (Edge/Chromium PWA)..."
$installProc = Start-Process -FilePath $installerExe -ArgumentList "`"$msixPath`"" -WorkingDirectory $baseDir -NoNewWindow -PassThru
$handle = $installProc.Handle # cache proc Handle, see https://stackoverflow.com/a/23797762/536
$exitedNormally = $installProc.WaitForExit(15000)

# Launch the app
if ($installProc.ExitCode -eq 0) {
	$app = Get-StartApps "SRI CHAITANYA MAHAPRABHU"

	# If it's an array, then we found multiple matching apps. Grab the last one.
	if ($app -is [array]) {
		Write-Host "Warning: found multiple apps installed named SRI CHAITANYA MAHAPRABHU. Launching best guess. If the wrong app launches, find the right one in your start menu."
		$app = $app[-1];
	}

	if ($app) {
		Write-Host "Launching SRI CHAITANYA MAHAPRABHU..."
		Start-Process ("shell:AppsFolder\" + $app.AppId)
	} else {
		Write-Host "Couldn't find installed app. If there are no errors above, you can find the app in your start menu"
	}
} else {
	Write-Error ("Installation failed, exit code " + $installProc.ExitCode)
	Read-Host -Prompt "Press enter to exit"
}