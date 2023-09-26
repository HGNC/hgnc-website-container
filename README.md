# hgnc-website-container: Live VGNC website
Contains the live VGNC website

To use this repo you will need to clone. DO NOT DEVELOP ON THIS BRANCH AS IT IS THE LIVE SITE.
To develop the site please use the dev branch.

`git clone -b vgnc-live https://github.com/HGNC/hgnc-website-container.git hgnc-website-container-live`

## VGNC production environment
To build the vgnc container for release you will need to build the image like so.

`docker build -t hgnc-web-container-live  .`

To run the live VGNC site you must then run the image as a daemon like so:

`docker run -d --name vgnc-web-server-live -p 8080:8080 vgnc-web-container-live`

You can now access the site via [http://localhost:8080](http://localhost:8080)

ONCE AGAIN DO NOT ADD OR COMMIT ANYTHING TO THIS REPO AS IT IS THE LIVE SITE. To develop the site please use the dev branch.