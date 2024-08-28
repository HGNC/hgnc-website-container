# hgnc-website-container
Contains the live HGNC website.

To use this repo you will need to clone. DO NOT DEVELOP ON THIS BRANCH AS IT IS THE LIVE SITE.
To develop the site please use the dev branch.

`git clone https://github.com/HGNC/hgnc-website-container.git hgnc-website-container-live`

## HGNC production environment
To build the hgnc container for release you will need to build the image like so.

`docker build -t hgnc-web-container-live  .`

To run the live HGNC site you must then run the image as a daemon like so:

`docker run -d --name hgnc-web-server-live -p 8080:8080 hgnc-web-container-live`

You can now access the site via [http://localhost:8080](http://localhost:8080)

ONCE AGAIN DO NOT ADD OR COMMIT ANYTHING TO THIS REPO AS IT IS THE LIVE SITE. To develop the site please use the dev branch.
