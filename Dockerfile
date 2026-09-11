FROM ubuntu/apache2
LABEL Author="Kristian Gray <kag56@cam.ac.uk>"
WORKDIR /var/www/

# 1. Copy and run the build script first (Safe from code changes)
COPY build.sh /var/www/build.sh
RUN /var/www/build.sh

# 2. Copy your actual application source code
COPY . /var/www/.

# 3. Complete the build configuration steps that require repository files
RUN hostname --fqdn > /etc/mailname && \
    if [ -f /var/www/main.cf ]; then mv /var/www/main.cf /etc/postfix/main.cf; fi && \
    rm -rf /var/www/hgnc/.git /var/www/.git /var/www/.gitignore /var/www/.gitmodules && \
    rm -f /var/www/README.md /var/www/build.sh

ENTRYPOINT [ "/var/www/run.sh" ]
