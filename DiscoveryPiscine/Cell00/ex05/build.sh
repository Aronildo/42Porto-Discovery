#!/bin/bash
[ $# -eq 0 ] && echo "WHERE IS THE ARGUMENT??"

if [ $# -ge 1 ]; then
	for arg in "$@"; do
	mkdir "ex$arg"
done
fi
