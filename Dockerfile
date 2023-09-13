FROM ubuntu/apache2
LABEL Author="Kristian Gray <kag56@cam.ac.uk>"
WORKDIR /var/www/

ARG SERVER_TYPE=PROD

COPY . /var/www/.

RUN --mount=type=secret,id=git-user --mount=type=secret,id=git-password /var/www/build.sh ${SERVER_TYPE} $(cat /run/secrets/git-user) $(cat /run/secrets/git-password)