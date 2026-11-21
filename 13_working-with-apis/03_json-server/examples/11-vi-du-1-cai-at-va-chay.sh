# Terminal 1: chạy server
cd 03_json-server
npx json-server --watch server.json --port 3000

# Terminal 2: test bằng curl
curl http://localhost:3000/courses
# [{"id":1,"name":"HTML",...}, ...]

curl http://localhost:3000/courses/1
# {"id":1,"name":"HTML",...}
