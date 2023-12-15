FROM ubuntu/apache2
LABEL Author="Kristian Gray <kag56@cam.ac.uk>"
WORKDIR /var/www/

COPY . /var/www/.

RUN /var/www/build.sh

ENTRYPOINT [ "/var/www/run.sh" ]