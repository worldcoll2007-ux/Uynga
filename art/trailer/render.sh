#!/bin/bash
# render.sh <WxH> <out>: every scene in its own process, one file each; done ones are skipped
export HTML=/home/claude/trailer/game_fx.html AN=2; cd /home/claude/trailer; mkdir -p $2
for n in ${3:-bal vol night drift race cbg wake aer hor cop zom logo dev}; do [ -s $2/$n.mp4 ] || timeout 1500 node rec.js $1 $2 $n >> $2/log.txt 2>&1; done
[ -s $2/bat.mp4 ] || MODE=5v5 timeout 1500 node rec.js $1 $2 bat >> $2/log.txt 2>&1
[ -s $2/self.mp4 ] || MODE=fr timeout 1500 node rec.js $1 $2 fri,self >> $2/log.txt 2>&1
echo ALLDONE >> $2/log.txt
