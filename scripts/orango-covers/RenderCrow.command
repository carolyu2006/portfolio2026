#!/bin/zsh
set -eu
cd "${0:A:h}"
project="$HOME/Desktop/Dreamaway/Orango/GoWithTheCrow"
work=$(mktemp -d /tmp/UnityCrow.XXXXXX)
echo "Unity log in $work/render.log"
cp -R "$project"/{Assets,Packages,ProjectSettings} "$work/"
cp CrowCapture.cs "$work/Assets/Editor/"
cd "$work"
"$HOME/Documents/6000.4.2f1/Unity.app/Contents/MacOS/Unity" -projectPath "$work" -executeMethod CrowCapture.Render -quit -logFile "$work/render.log"
/opt/homebrew/bin/ffmpeg -framerate 48 -i Frames/%04d.png -c:v libx264 -crf 16 -pix_fmt yuv420p -movflags +faststart "$work/CrowPreview.mp4"
open "$work/CrowPreview.mp4"
