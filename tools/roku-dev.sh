#!/bin/zsh
# Install the built UBB package on the Roku, or save a screenshot of what the TV shows.
# Uses ROKU_DEV_PASSWORD from your shell; the Roku's address can be overridden with ROKU_IP.
#   tools/roku-dev.sh install   -> installs ~/tv/UBB-dist/playlet-app.zip
#   tools/roku-dev.sh shot      -> saves ~/tv/shots/<time>.jpg
set -e
ip=${ROKU_IP:-192.168.2.22}
auth=(--user "rokudev:$ROKU_DEV_PASSWORD" --digest)
case "$1" in
  install)
    curl -s $auth -F "mysubmit=Install" -F "archive=@$HOME/tv/UBB-dist/playlet-app.zip" "http://$ip/plugin_install" \
      | grep -o 'Install Success\|Identical to previous version\|Failed[^<]*' | head -1 ;;
  shot)
    mkdir -p ~/tv/shots
    out=~/tv/shots/$(date +%H%M%S).jpg
    curl -s $auth -F "mysubmit=Screenshot" -F "passwd=" -F "archive=" "http://$ip/plugin_inspect" > /dev/null
    curl -s $auth -o "$out" "http://$ip/pkgs/dev.jpg"
    echo "$out" ;;
  *) echo "usage: $0 install|shot" ;;
esac
