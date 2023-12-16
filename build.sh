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

# Add perl base modules
curl -L https://cpanmin.us | perl - App::cpanminus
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
## VGNC
apt-get install -y libwww-perl
apt-get install -y liblwp-protocol-https-perl
apt-get install -y libmailtools-perl
apt-get install -y libparams-validationcompiler-perl
apt-get install -y libdbix-class-perl
apt-get install -y libdatetime-format-builder-perl
apt-get install -y libdbix-class-timestamp-perl

cpanm Number::Convert::Roman
cpanm Time::HiRes
cpanm -n Module::Spy
cpanm -n Test::Class::Moose
cpanm -n Test::Class::Moose::Role::AutoUse
cpanm Mozilla::CA
cpanm JSON::Tiny

# Add apache2 modules
a2enmod ssl
a2enmod rewrite
a2enmod perl
a2enmod cgid
a2enmod headers
a2enmod status
a2dismod mpm_event
a2enmod mpm_prefork

# build vgnc

echo "Include /var/www/conf.d/live.conf" >> /etc/apache2/apache2.conf
echo ". /etc/environment" >> /etc/apache2/envvars
cd /var/www/vgnc
rm -rf .git
cd /var/www

find . -name ".git*" -type f -exec rm -rf {} \;
rm -f README.md
rm -f  build.sh