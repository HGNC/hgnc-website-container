#!/bin/bash

htpasswd -bc /var/www/.htpasswd $APACHE_STATUS_USER $APACHE_STATUS_PASSWORD
envsubst < /var/www/conf.d/live_templ.conf > /var/www/conf.d/live.conf
apachectl -DFOREGROUND