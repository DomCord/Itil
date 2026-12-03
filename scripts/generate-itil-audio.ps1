param([string]$FfmpegPath, [string]$ProjectRoot)
$ErrorActionPreference = 'Stop'
if (!$ProjectRoot) { $ProjectRoot = (Get-Location).Path }
$taskRoot = [System.IO.Path]::GetFullPath($ProjectRoot)
$taskWork = Join-Path $taskRoot '.qa'
if (!$FfmpegPath) {
  $taskFfmpegCommand = Get-Command ffmpeg -ErrorAction SilentlyContinue
  if ($taskFfmpegCommand) { $FfmpegPath = $taskFfmpegCommand.Source }
  else { $FfmpegPath = Join-Path $taskWork 'video-tools\ffmpeg\ffmpeg-9.0.2-essentials_build\bin\ffmpeg.exe' }
}
if (!(Test-Path -LiteralPath $FfmpegPath)) { throw 'Informe o caminho do ffmpeg em -FfmpegPath.' }
$taskInput = Get-Content -LiteralPath (Join-Path $taskWork 'itil-audio-jobs.json') -Raw -Encoding utf8 | ConvertFrom-Json
$taskOutput = Join-Path $taskRoot $taskInput.manifest.basePath
New-Item -ItemType Directory -Path $taskOutput -Force | Out-Null
Add-Type -AssemblyName System.Speech
$taskSynth = New-Object System.Speech.Synthesis.SpeechSynthesizer
$taskWave = Join-Path $taskWork 'itil-audio-current.wav'
$taskCompleted = 0
try {
  $taskSynth.SelectVoice('Microsoft Daniel')
  $taskSynth.Volume = 100
  $taskFormat = [System.Speech.AudioFormat.SpeechAudioFormatInfo]::new(24000, [System.Speech.AudioFormat.AudioBitsPerSample]::Sixteen, [System.Speech.AudioFormat.AudioChannel]::Mono)
  foreach ($taskJob in $taskInput.jobs) {
    $taskTarget = Join-Path $taskOutput $taskJob.file
    # O nome contém o hash do SSML completo, incluindo voz, ritmo e pausas.
    if (!(Test-Path -LiteralPath $taskTarget) -or (Get-Item -LiteralPath $taskTarget).Length -lt 1024) {
      $taskSynth.SetOutputToWaveFile($taskWave, $taskFormat)
      $taskSynth.SpeakSsml($taskJob.ssml)
      $taskSynth.SetOutputToNull()
      $taskTemporary = $taskTarget + '.tmp.mp3'
      & $FfmpegPath -hide_banner -loglevel error -y -i $taskWave -codec:a libmp3lame -b:a 96k -metadata 'artist=Microsoft Daniel (pt-BR)' $taskTemporary
      if ($LASTEXITCODE -ne 0) { throw ('Falha ao converter: ' + $taskJob.file) }
      Move-Item -LiteralPath $taskTemporary -Destination $taskTarget -Force
    }
    $taskCompleted++
    if ($taskCompleted % 25 -eq 0 -or $taskCompleted -eq $taskInput.jobs.Count) {
      Write-Output ('Audio: ' + $taskCompleted + '/' + $taskInput.jobs.Count)
    }
  }
} finally { $taskSynth.Dispose() }
$taskManifestJson = $taskInput.manifest | ConvertTo-Json -Depth 12 -Compress
$taskManifestScript = '/* Gerado por scripts/prepare-itil-audio.mjs e generate-itil-audio.ps1. */' + [Environment]::NewLine + 'const ITIL_GAME_AUDIO = Object.freeze(' + $taskManifestJson + ');' + [Environment]::NewLine
[System.IO.File]::WriteAllText((Join-Path $taskRoot 'game-audio-manifest.js'), $taskManifestScript, [System.Text.UTF8Encoding]::new($false))
$taskFiles = Get-ChildItem -LiteralPath $taskOutput -Filter '*.mp3' -File
Write-Output ('Concluido: ' + $taskFiles.Count + ' clipes, ' + [math]::Round(($taskFiles | Measure-Object Length -Sum).Sum / 1MB, 2) + ' MiB.')
