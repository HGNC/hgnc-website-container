#!/bin/bash

daemon() {
    while true; do
        sleep 1
    done
}

start() {
    # WHY this gate always fires: the check reads daemon.pid relative to the
    # startup cwd (/var/www/daemon.pid), but the cd below relocates the pid
    # write (echo $PID > daemon.pid) to /var/www/hgnc/daemon.pid, so the gate
    # never finds a pid and EVERY container start takes this rebuild branch.
    # That is load-bearing: this rebuild is what consumes CANONICAL_BASE_URL
    # on every start. Change the pid path or the cwd only with re-verification
    # of that every-start rebuild.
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
