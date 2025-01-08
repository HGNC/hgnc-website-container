#!/bin/bash

daemon() {
    while true; do
        sleep 1
    done
}

start() {
    if ! [ -e daemon.pid ]; then
        cd /var/www/hgnc
        CPPFLAGS=-DPNG_ARM_NEON_OPT=0 npm install
        gulp build-dev
    fi
    PID=$$
    echo $PID > daemon.pid
    echo "Starting postfix"
    postfix start
    /etc/init.d/postfix reload
    echo "Postfix is running"
    echo "Starting daemon with pid $PID"
    apache2ctl start
    echo "Apache started"
    daemon
}

stop() {
    apache2ctl stop
    postfix stop
    kill $(cat daemon.pid)
}

case "$1" in
    start)
        start
        ;;
    stop)
        stop
        ;;
    *)
        echo "Usage: $0 {start|stop}"
esac
