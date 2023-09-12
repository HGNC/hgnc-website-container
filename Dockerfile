FROM ubuntu/apache2
LABEL Author="Kristian Gray <kag56@cam.ac.uk>"
WORKDIR /var/www/

ARG SERVER_TYPE=PROD
ARG GIT_USER
ARG GIT_PASSWORD

COPY . /var/www/.
RUN /var/www/build.sh ${SERVER_TYPE} ${GIT_USER} ${GIT_PASSWORD}