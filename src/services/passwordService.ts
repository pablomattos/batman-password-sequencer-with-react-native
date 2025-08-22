export default function generatePass(){
    let password: string = '';
    let characters: string = 'Aa@$#123456789abcdefghijklmNOPQRSTUVWXYZ';
    let passwordlength = 8;

    for( let index = 0; index < passwordlength; index++){
        password += characters.charAt(
            Math.floor(Math.random() * characters.length)
        )
    }
    return password;
}