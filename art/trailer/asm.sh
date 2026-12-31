#!/bin/bash
# asm.sh <folder> <second folder with newer scenes or -> <out.mp4> : join the scenes, add the score
cd /home/claude/trailer; : > /tmp/list_$$.txt; mkdir -p /tmp/mk_$$
for n in aer hor wake night drift race cbg bal vol cop zom bat fri self dev logo; do f=$1/$n.mp4; j=$1/$n.json; [ -s $2/$n.mp4 ] && f=$2/$n.mp4 && j=$2/$n.json; [ -s $f ] || { echo "missing $n"; exit 1; }; echo "file '$(realpath $f)'" >> /tmp/list_$$.txt; cp $j /tmp/mk_$$/; done
python3 /home/claude/music/arr.py /tmp/score_$$.wav /tmp/mk_$$ && ffmpeg -y -loglevel error -f concat -safe 0 -i /tmp/list_$$.txt -i /tmp/score_$$.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -movflags +faststart ${3%.mp4}.tmp.mp4 && mv ${3%.mp4}.tmp.mp4 $3 && ffprobe -v error -show_entries format=duration,size:stream=codec_name,width,height,nb_frames -of compact $3
