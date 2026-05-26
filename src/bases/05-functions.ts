

function greet(name: string){
    return `Hola ${name}`
}

const greet2 = (name: string): string => `Hola ${name}`;

const message = greet('goku');
const message2 = greet2('vegeta');

console.log(message, message2);

interface User {
    uid: string,
    username: string
}

function getUser(): User{
    return {
        uid: '123ABC',
        username: 'El_papi23'
    };
}

const getUser2 = () => 
    ({
        uid: '123ABC',
        username: 'El_papi23'
    });


const user = getUser();
const user2 = getUser2();

console.log(user, user2);

const mynumbers: number[] = [1, 2, 3, 4, 5];

mynumbers.forEach((value) => { console.log({ value }) });