export const authConfig = {
    authority: "http://localhost:9000",
    client_id: "react-client",
    redirect_uri: "http://localhost:8090/callback",
    response_type: "code",
    scope: "openid",
    post_logout_redirect_uri: "http://localhost:8090"
};