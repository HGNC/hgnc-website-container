# hgnc-website-container
Contains the dev and live HGNC website

To use this repo you will need to clone this repo onto your machine.

`git clone https://github.com/HGNC/hgnc-website-container.git`

After cloning has completed, you will need to enter the hgnc-website-container directory and create two files, one called git-user.secret containing your git username and the other git-password.secret that should contain your PAT for GitHub.

```
cd hgnc-website-container
echo <YOUR GIT USER> > git-user.secret
echo <GIT HUB PAT> > git-password.secret
```

## HGNC development
To develop the HGNC website you should build the image using the following command:

`docker build -t hgnc-web-container --build-arg SERVER_TYPE=DEV --secret id=git-user,src=./git-user.secret --secret id=git-password,src=./git-password.secret .`

Next run the container to work within the container

`docker run --name hgnc-web-server -p 8079:8079 -p 8080:8080 -it hgnc-web-container bash`

The container will open in the /var/www directory and within you will find the hgnc directory. This directory is a git repo for the hgnc website. You can either install vim (apt-get install -y vim) or any other editor and start working on the project or you could use VS Code and 

