#!/bin/bash

daemon() {
    while true; do
        sleep 1
    done
}

start() {
    PID=$$
    echo $PID > daemon.pid
    echo "Starting daemon with pid $PID"
    cd /var/www/hgnc
    npm install
    gulp build-dev
    apache2ctl start
    echo "Apache started"
    daemon
}

stop() {
    apacte2ctl stop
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
