let IS_PROD = true;
const server = IS_PROD ?
    "https://zoom-video-call-backend-k4vn.onrender.com/" :
    "http://localhost:8000"


export default server;
