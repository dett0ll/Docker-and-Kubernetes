#node image is present on the docker hub
FROM node 
#tells docker all commands should run in this app folder
WORKDIR /app
#src = . means current folder where Dockerfile is as well as subfolder will be copied to /app folder in our new image
COPY . /app
#image should have all dependencies for running node server
RUN npm install
#nodeserver runs on port 3000
EXPOSE 3000
#it will execute as a command once image is run. Hence the running image which is container will haev nodejs server running   
CMD ["node", "server.js"]
