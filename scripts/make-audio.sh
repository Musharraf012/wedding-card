#!/usr/bin/env bash
# Synthesises a soft, seamless 16s placeholder loop (no samples, nothing copyrighted). Needs ffmpeg.
set -e
ffmpeg -y -loglevel error -f lavfi -i "aevalsrc='\
0.10*sin(2*PI*146.83*t)+0.07*sin(2*PI*220*t)*(0.7+0.3*sin(2*PI*0.125*t))\
+0.09*sin(2*PI*if(lt(mod(t,16),2),293.66,if(lt(mod(t,16),4),369.99,if(lt(mod(t,16),6),440,if(lt(mod(t,16),8),369.99,\
if(lt(mod(t,16),10),392,if(lt(mod(t,16),12),493.88,if(lt(mod(t,16),14),440,329.63)))))))*t)*exp(-1.6*mod(t,2))*min(1,mod(t,2)*30)':d=16:s=44100" \
  -ac 1 -b:a 96k public/audio/background.mpeg
