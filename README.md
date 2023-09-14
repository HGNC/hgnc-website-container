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

The container will open in the /var/www directory and within you will find the hgnc directory. This directory is a git repo for the hgnc website. You can either install vim (apt-get install -y vim) or any other editor and start working on the project or you could use VS Code to connect to the open container.

1. Open VS code and click on the green rectangle at the bottom left corner ![open VS code and click on the green rectangle](https://private-user-images.githubusercontent.com/9589542/267701918-cc9376f5-90b1-445b-853a-5225c4d2969b.png?jwt=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJnaXRodWIuY29tIiwiYXVkIjoicmF3LmdpdGh1YnVzZXJjb250ZW50LmNvbSIsImtleSI6ImtleTEiLCJleHAiOjE2OTQ2ODAwMDEsIm5iZiI6MTY5NDY3OTcwMSwicGF0aCI6Ii85NTg5NTQyLzI2NzcwMTkxOC1jYzkzNzZmNS05MGIxLTQ0NWItODUzYS01MjI1YzRkMjk2OWIucG5nP1gtQW16LUFsZ29yaXRobT1BV1M0LUhNQUMtU0hBMjU2JlgtQW16LUNyZWRlbnRpYWw9QUtJQUlXTkpZQVg0Q1NWRUg1M0ElMkYyMDIzMDkxNCUyRnVzLWVhc3QtMSUyRnMzJTJGYXdzNF9yZXF1ZXN0JlgtQW16LURhdGU9MjAyMzA5MTRUMDgyMTQxWiZYLUFtei1FeHBpcmVzPTMwMCZYLUFtei1TaWduYXR1cmU9NWZhNzVmMDYyMDNjOGE3ODc3MjFjNWFmY2YxZGUzZDM3YmRjYzU0ZWI5YTQ2ZTk3ODBlMmQ4NWNlZDk0Zjk2YiZYLUFtei1TaWduZWRIZWFkZXJzPWhvc3QmYWN0b3JfaWQ9MCZrZXlfaWQ9MCZyZXBvX2lkPTAifQ.IxnClY4epfr1oGOQBGbcP6GxkClIkywNGy3T0V4m27g)
2. Now click on "Attach to Running Container" ![Attach to running container](https://private-user-images.githubusercontent.com/9589542/267702042-ae8f659b-7ee4-4f71-8b84-f233c554f3fa.png?jwt=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJnaXRodWIuY29tIiwiYXVkIjoicmF3LmdpdGh1YnVzZXJjb250ZW50LmNvbSIsImtleSI6ImtleTEiLCJleHAiOjE2OTQ2ODAwNjEsIm5iZiI6MTY5NDY3OTc2MSwicGF0aCI6Ii85NTg5NTQyLzI2NzcwMjA0Mi1hZThmNjU5Yi03ZWU0LTRmNzEtOGI4NC1mMjMzYzU1NGYzZmEucG5nP1gtQW16LUFsZ29yaXRobT1BV1M0LUhNQUMtU0hBMjU2JlgtQW16LUNyZWRlbnRpYWw9QUtJQUlXTkpZQVg0Q1NWRUg1M0ElMkYyMDIzMDkxNCUyRnVzLWVhc3QtMSUyRnMzJTJGYXdzNF9yZXF1ZXN0JlgtQW16LURhdGU9MjAyMzA5MTRUMDgyMjQxWiZYLUFtei1FeHBpcmVzPTMwMCZYLUFtei1TaWduYXR1cmU9NDYzNTU3YmRjODVlOTFhMmMzZDlmYjM1YzU0ZTE3MzAwODJjOGJlYzk3OTc1NjE4ZTc5ZWZhZjY4MWI2N2FmNiZYLUFtei1TaWduZWRIZWFkZXJzPWhvc3QmYWN0b3JfaWQ9MCZrZXlfaWQ9MCZyZXBvX2lkPTAifQ.nS5egMapsKsPBnJuUgoyv_2OyJqcDiM8V_BEKb0ApDs)
3. Select the "hgnc-web-server" container ![Select container](https://private-user-images.githubusercontent.com/9589542/267702082-3ac0a8af-7dd5-4e91-ad8b-fdf05138d0e7.png?jwt=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJnaXRodWIuY29tIiwiYXVkIjoicmF3LmdpdGh1YnVzZXJjb250ZW50LmNvbSIsImtleSI6ImtleTEiLCJleHAiOjE2OTQ2ODAwNjEsIm5iZiI6MTY5NDY3OTc2MSwicGF0aCI6Ii85NTg5NTQyLzI2NzcwMjA4Mi0zYWMwYThhZi03ZGQ1LTRlOTEtYWQ4Yi1mZGYwNTEzOGQwZTcucG5nP1gtQW16LUFsZ29yaXRobT1BV1M0LUhNQUMtU0hBMjU2JlgtQW16LUNyZWRlbnRpYWw9QUtJQUlXTkpZQVg0Q1NWRUg1M0ElMkYyMDIzMDkxNCUyRnVzLWVhc3QtMSUyRnMzJTJGYXdzNF9yZXF1ZXN0JlgtQW16LURhdGU9MjAyMzA5MTRUMDgyMjQxWiZYLUFtei1FeHBpcmVzPTMwMCZYLUFtei1TaWduYXR1cmU9NzhmYjRkZTY1MGE5ZjUxOGZmNTVmMTFiNmJjYTY4MDNjMDcyMjE0Mjk0MTM3MWU2ZTcyMzBlYzlmMTdmMjM1OCZYLUFtei1TaWduZWRIZWFkZXJzPWhvc3QmYWN0b3JfaWQ9MCZrZXlfaWQ9MCZyZXBvX2lkPTAifQ.FlfDH8FWgmCjzrEeI7MzBsk6pCNGJj8QpM9pAP0ZnKg)
4. VS Code is now within the container. If it asks to open a directory then open /var/www.

The Apache server will not be running in this dev environment, so to check the code that you have changed in the hgnc directory run `gulp build-dev-docker` in the hgnc directory. Once complete you can view the project at [http://localhost:8079](http://localhost:8079). If all is well git commit and push the changes and run `gulp build-dist-docker`. This will be the cleaned and compressed version that will be ready to go live and can be viewed at [http://localhost:8080](http://localhost:8080). Again once happy, commit and push the changes found within the dist directory which will upload the live code to the cloud-live branch of the web code.

## HGNC production environment
To build the hgnc container for release you will need to build the image slightly differently to earlier by removing the "--build-arg SERVER_TYPE=DEV" argument.

`docker build -t hgnc-web-container --secret id=git-user,src=./git-user.secret --secret id=git-password,src=./git-password.secret .`

To run the live HGNC site you must then run the image as a daemon like so:

`docker run -d --name hgnc-web-server -p 8080:8080 hgnc-web-container`

You can now access the site via [http://localhost:8080](http://localhost:8080)
