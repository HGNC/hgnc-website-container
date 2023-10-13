# vertebrate.genenames_jekyll

This project contains all the code for vertebrate.genenames.org.

Docker development environment for vertebrate.genenames.org

__To set up the project:__

cd into your working directory
```bash
git clone https://github.com/HGNC/docker-genenames-dev.git;
git checkout -b vgnc origin/vgnc;
cd docker-genenames-dev/server;
git clone https://github.com/HGNC/genenames_jekyll.git;
git checkout -b vgnc_el7 origin/vgnc_el7;
cd ..
docker-compose up --build
```

Then in a new terminal
```bash
cd docker-genenames-dev;
docker exec -it vgnc_web_dev bash;
cd genenames_jekyll
npm install;
cd app/cpan;
cpanm -L . --installdeps .
cd ../..
gulp build-dev-docker
```


Open a browser such as chrome and go to [http://localhost:8001/](http://localhost:8001)
