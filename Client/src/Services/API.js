const BASE_URL= `http://localhost:4000/api/`

// authentication endpoints 
export const EndPoints = {
    SIGNUP_API : BASE_URL + "Auth/signup",
    LOGIN_API : BASE_URL + "Auth/login"
}

// post endpoints
export const PostEndPoints = {
    GET_ALLPOST_API : BASE_URL + "Posts/feed",
    CREATE_POST_API : BASE_URL + "Posts/createPost"
}