#delet if avail
sudo docker container rm -f grocery-api
sudo docker image rm -f grocery-api

#build & run
docker build --tag grocery-api .
docker run -d --name grocery-api -p 5000:5000 grocery-api

