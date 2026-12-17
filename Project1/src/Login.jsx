import React from "react";

export const users = [
    {
        username:"xx",
        password:"1"
    },
    {
        username : "yy",
        password :"2"
    }
]

function Login(){
    return(
        <div>
            <div>
                <p>Kullanıcı adınız</p>
                <input type="text"></input>
            </div>
            <div>
                <p>Şifreniz</p>
                <input type="password"></input>
            </div>
        </div>
    )
}

export default Login