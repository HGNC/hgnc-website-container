# hgnc-website-container: branch dev (i.e HGNC dev)
Contains the dev HGNC website

To use this repo you will need to clone this repo onto your machine.

`git clone -b dev https://github.com/HGNC/hgnc-website-container.git hgnc-website-container-dev`

## HGNC development
To develop the HGNC website you should build the image using the following command:

`docker build -t hgnc-web-container-dev  .`

Next run the container to work within the container

`docker run --name hgnc-web-server-dev -p 8079:8079 -p 8080:8080 -it hgnc-web-container-dev bash`

The container will open in the /var/www directory and within you will find the hgnc directory. This directory is a git repo for the hgnc website. You can either install vim (apt-get install -y vim) or any other editor and start working on the project or you could use VS Code to connect to the open container (See below).

1. Open VS code and click on the green rectangle at the bottom left corner ![open VS code and click on the green rectangle](https://github.com/HGNC/hgnc-website-container/assets/9589542/cc9376f5-90b1-445b-853a-5225c4d2969b)
2. Now click on "Attach to Running Container" ![Attach to running container](https://github.com/HGNC/hgnc-website-container/assets/9589542/ae8f659b-7ee4-4f71-8b84-f233c554f3fa)
3. Select the "hgnc-web-server" container ![Select container](https://github.com/HGNC/hgnc-website-container/assets/9589542/3ac0a8af-7dd5-4e91-ad8b-fdf05138d0e7)
4. VS Code is now within the container. If it asks to open a directory then open /var/www.

The Apache server will not be running in this dev environment, so to check the code that you have changed in the hgnc directory run `gulp build-dev-docker` in the hgnc directory. Once complete you can view the project at [http://localhost:8079](http://localhost:8079). If all is well git commit and push the changes and run `gulp build-dist-docker`. This will be the cleaned and compressed version that will be ready to go live and can be viewed at [http://localhost:8080](http://localhost:8080). Again once happy, commit and push the changes found within the dist directory which will upload the live code to the cloud-live branch of the web code.
