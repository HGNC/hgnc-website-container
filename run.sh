#!/bin/bash

if [ -f /var/www/conf.d/live_templ.conf ]; then
    htpasswd -bc /var/www/.htpasswd $APACHE_STATUS_USER $APACHE_STATUS_PASSWORD
    if [[ ! -z "${USE_EVENT}" ]]; then
        echo "Using event"
    else
        a2dismod mpm_event
        a2enmod mpm_prefork
    fi
    envsubst < /var/www/conf.d/live_templ.conf > /etc/apache2/apache2.conf
    rm -rf /var/www/conf.d
fi

apachectl -DFOREGROUND