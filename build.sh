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
cpanm install Number::Convert::Roman
cpanm install Time::HiRes
cpanm -n Module::Spy
cpanm -n Test::Class::Moose
cpanm -n Test::Class::Moose::Role::AutoUse

# Add apache2 modules
a2enmod ssl
a2enmod rewrite
a2enmod perl
a2enmod cgid
a2enmod headers

git config --global user.email "kag56@cam.ac.uk"

# build hgnc
echo "Include /var/www/conf.d/jekyll.conf" >> /etc/apache2/apache2.conf

## Install ruby
apt-get install -y ruby ruby-dev
gem install nokogiri
gem install jekyll bundler

## Install node and npm
mkdir -p /etc/apt/keyrings
curl -fsSL https://deb.nodesource.com/gpgkey/nodesource-repo.gpg.key | gpg --dearmor -o /etc/apt/keyrings/nodesource.gpg
NODE_MAJOR=20
echo "deb [signed-by=/etc/apt/keyrings/nodesource.gpg] https://deb.nodesource.com/node_$NODE_MAJOR.x nodistro main" | tee /etc/apt/sources.list.d/nodesource.list
apt-get install -y nodejs
apt-get install -y npm
apt-get install -y libpng-dev
npm install -g gulp-cli gulp
npm install -g karma-cli

## Install perl modules
apt-get install -y libthrowable-error-perl
apt-get install -y libtest-www-mechanize-perl
apt-get install -y libdbd-mock-perl
apt-get install -y libtest-mockobject-perl
apt-get install -y libtest-exception-perl
apt-get install -y libtest-mockmodule-perl

git submodule update --init --recursive
cd /var/www/hgnc
npm install
echo "export DB_HOST=$DB_HOST" >> /etc/apache2/envvars
echo "export DB_USER=$DB_USER" >> /etc/apache2/envvars
echo "export DB_PASS=$DB_PASS" >> /etc/apache2/envvars
echo "export DB_PORT=$DB_PORT" >> /etc/apache2/envvars
echo "export SOLR_HOST=$SOLR_HOST" >> /etc/apache2/envvars
echo "export SOLR_PORT=$SOLR_PORT" >> /etc/apache2/envvars
gulp build-dev-docker
# npm audit fix
