#!/bin/sh

cd $1 || exit

docker compose down -v