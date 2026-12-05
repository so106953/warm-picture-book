#!/bin/bash
# 双击启动「暖暖水彩启蒙乐园」本地预览服务并自动打开浏览器
cd /Volumes/wenjian/AI/Gemini/warm-picture-book || exit 1
if ! /usr/sbin/lsof -iTCP:8765 -sTCP:LISTEN >/dev/null 2>&1; then
  nohup /usr/bin/python3 /Volumes/wenjian/AI/Gemini/warm-picture-book/server.py >/dev/null 2>&1 &
  sleep 1
fi
open "http://localhost:8765/"
