#!/bin/bash

envsubst < /var/www/conf.d/live_templ.conf > /var/www/conf.d/live.conf
apachectl -DFOREGROUND