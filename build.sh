#!/bin/bash
set -e # Exit immediately if any command fails

# 1. Swap out the slow default Ubuntu archives for Cloudflare's high-speed mirrors
echo "==> Configuring high-speed Cloudflare Ubuntu mirrors..."
sed -i 's|http://ubuntu.com|http://cloudflare.com|g' /etc/apt/sources.list
sed -i 's|http://ubuntu.com|http://cloudflare.com|g' /etc/apt/sources.list
sed -i 's|http://ubuntu.com|http://cloudflare.com|g' /etc/apt/sources.list

# 2. Update and upgrade package lists once
apt-get update -y
apt-get upgrade -y

# 3. Install ALL system dependencies in a single efficient transaction
echo "==> Installing system dependencies..."
apt-get install -y --no-install-recommends \
    build-essential \
    libssl-dev \
    libffi-dev \
    openssl \
    zlib1g-dev \
    libyaml-dev \
    libreadline-dev \
    libapache2-mod-perl2 \
    libapache2-mod-perl2-dev \
    libapreq2-dev \
    xvfb \
    curl \
    git \
    tree \
    gettext-base \
    libsasl2-modules \
    postfix \
    mailutils \
    libapache2-reload-perl \
    libmodern-perl-perl \
    libapache2-request-perl \
    libtest-lwp-useragent-perl \
    libdbd-pg-perl \
    libdbd-mysql-perl \
    libmoose-perl \
    libcgi-pm-perl \
    libjson-perl \
    libnamespace-autoclean-perl \
    libsort-naturally-perl \
    libemail-valid-perl \
    libencoding-fixlatin-perl \
    libfurl-perl \
    libapache-dbi-perl \
    libthrowable-perl

# 4. Add CPAN base modules using cpanminus
echo "==> Installing Perl CPAN modules..."
curl -L https://cpanmin.us | perl - App::cpanminus

cpanm install Number::Convert::Roman
cpanm install Time::HiRes
cpanm -n Module::Spy
cpanm -n Test::Class::Moose
cpanm -n Test::Class::Moose::Role::AutoUse
cpanm Mozilla::CA
cpanm -n JSON::Tiny

# 5. Configure Apache modules
echo "==> Configuring Apache modules..."
a2enmod ssl
a2enmod rewrite
a2enmod perl
a2enmod cgid
a2enmod headers
a2enmod status
a2disconf serve-cgi-bin

# 6. Set up Apache baseline environments
echo ". /etc/environment" >> /etc/apache2/envvars
chmod g+w /var/run/apache2/socks

# 7. Clean up apt cache to keep the final image size lightweight
apt-get clean
rm -rf /var/lib/apt/lists/*
