#!/bin/bash

apt-get update -y
apt-get upgrade -y
apt-get install -y build-essential
apt-get install -y libssl-dev
apt-get install -y libffi-dev
apt-get install -y openssl
apt-get install -y zlib1g-dev
apt-get install -y libyaml-dev
apt-get install -y libreadline-dev
apt-get install -y libapache2-mod-perl2
apt-get install -y libapache2-mod-perl2-dev
apt-get install -y libapreq2-dev
apt-get install -y xvfb
apt-get install -y curl git tree
apt-get install -y gettext-base

# Email
apt-get install -y libsasl2-modules
apt-get install -y postfix
apt-get install -y mailutils

# Add perl base modules
curl -L https://cpanmin.us | perl - App::cpanminus
apt-get install -y libapache2-reload-perl
apt-get install -y libmodern-perl-perl
apt-get install -y libapache2-request-perl
apt-get install -y libtest-lwp-useragent-perl
apt-get install -y libdbd-pg-perl
apt-get install -y libdbd-mysql-perl
apt-get install -y libmoose-perl
apt-get install -y libcgi-pm-perl
apt-get install -y libjson-perl
apt-get install -y libnamespace-autoclean-perl
apt-get install -y libsort-naturally-perl
apt-get install -y libemail-valid-perl
apt-get install -y libencoding-fixlatin-perl
apt-get install -y libfurl-perl
apt-get install -y libapache-dbi-perl
apt-get install -y libthrowable-perl
cpanm install Number::Convert::Roman
cpanm install Time::HiRes
cpanm -n Module::Spy
cpanm -n Test::Class::Moose
cpanm -n Test::Class::Moose::Role::AutoUse
cpanm Mozilla::CA
cpanm -n JSON::Tiny

# Add apache2 modules
a2enmod ssl
a2enmod rewrite
a2enmod perl
a2enmod cgid
a2enmod headers
a2enmod status
a2dismod mpm_event
a2enmod mpm_prefork



# Set up postfix
hostname --fqdn > /etc/mailname
mv /var/www/main.cf /etc/postfix/main.cf

# build hgnc
# envsubst < /var/www/conf.d/live_templ.conf > /var/www/conf.d/live.conf
echo "Include /var/www/conf.d/live.conf" >> /etc/apache2/apache2.conf
echo ". /etc/environment" >> /etc/apache2/envvars
cd /var/www/hgnc
rm -rf .git
cd /var/www
rm -rf .git .gitignore .gitmodules

chmod g+w /var/run/apache2/socks