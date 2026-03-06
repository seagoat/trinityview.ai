# TrinityView.ai Dev Manager (PowerShell)

$action = $args[0]
$port = 3000

function Stop-DevServer {
    Write-Host "[-] Stopping server on port $port..." -ForegroundColor Yellow
    $pidToKill = Get-NetTCPConnection -LocalPort $port -ErrorAction SilentlyContinue | Select-Object -ExpandProperty OwningProcess -Unique
    if ($pidToKill) {
        Stop-Process -Id $pidToKill -Force
        Write-Host "[+] Server stopped." -ForegroundColor Green
    } else {
        Write-Host "[!] No server found." -ForegroundColor Gray
    }
}

function Start-DevServer {
    Write-Host "[+] Starting Next.js Dev Server..." -ForegroundColor Cyan
    npm run dev
}

switch ($action) {
    "start" {
        Start-DevServer
    }
    "stop" {
        Stop-DevServer
    }
    "restart" {
        Stop-DevServer
        Start-DevServer
    }
    "status" {
        $connection = Get-NetTCPConnection -LocalPort $port -ErrorAction SilentlyContinue
        if ($connection) {
            Write-Host "[*] Server is RUNNING (Port: $port, PID: $($connection.OwningProcess))" -ForegroundColor Green
        } else {
            Write-Host "[*] Server is NOT running." -ForegroundColor Red
        }
    }
    default {
        Write-Host "Usage: .\dev.ps1 [start|stop|restart|status]" -ForegroundColor White
    }
}
