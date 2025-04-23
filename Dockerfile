FROM --platform=linux/arm64 ubuntu/apache2
LABEL Author="Kristian Gray <kag56@cam.ac.uk>"
WORKDIR /var/www/

ARG DB_HOST
ARG DB_USER
ARG DB_PASS
ARG DB_PORT

ARG SOLR_HOST
ARG SOLR_PORT

ARG BIOMART_HOST
ARG VGNC_HOST
ARG REST_HOST
ARG PGNC_HOST

ARG WATCHER_IP

ENV DB_HOST $DB_HOST
ENV DB_USER $DB_USER
ENV DB_PASS $DB_PASS
ENV DB_PORT $DB_PORT

ENV SOLR_HOST $SOLR_HOST
ENV SOLR_PORT $SOLR_PORT

ENV BIOMART_HOST $BIOMART_HOST
ENV VGNC_HOST $VGNC_HOST
ENV REST_HOST $REST_HOST
ENV PGNC_HOST $PGNC_HOST

ENV STATUS_IP $STATUS_IP

COPY ./build.sh /tmp/build.sh
RUN chmod +x /tmp/build.sh
COPY ./run.sh /tmp/run.sh
RUN chmod +x /tmp/run.sh
RUN /tmp/build.sh
RUN rm /tmp/build.sh
COPY main.cf /etc/postfix/main.cf
RUN hostname --fqdn > /etc/mailname
ENTRYPOINT [ "/tmp/run.sh", "start" ]