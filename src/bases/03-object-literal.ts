interface Person {
    firstname: string;
    lastname: string;
    age: number;
    address: Address;
}

interface Address {
    postalcode: string;
    city: string;
}

const ironman: Person = {
    firstname: 'Tony',
    lastname: 'Stark',
    age: 45,
    address: {
        postalcode : 'ABC123',
        city: 'new york'
    }
};


console.log(ironman)

//const spiderman = structuredClone(ironman)

//spiderman.firstname = 'Peter';
///spiderman.lastname = 'Parker';
//spiderman.age = 22;
//spiderman.address.city = 'san josé'


//console.log(ironman, spiderman);