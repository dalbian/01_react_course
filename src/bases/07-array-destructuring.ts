
const characterNames = ['goku', 'vegeta', 'trunks'];

const [ , , trunks] = characterNames;

console.log({ trunks })

const returnsArrayFn = () => {
    return ['ABC', 123] as const
}

/*function useState(palabra: string){
    const getUser2 = () => 
    ({
        uid: '123ABC',
        username: 'El_papi23'
    });
    return [] as const
}*/

const useState = (value: string) => {

    return [
        value, 
        (newvalue: string) => { 
            console.log(newvalue) 
        } 
    ] as const
}

const [name, setName] = useState('Goku');
console.log(name);       // Goku
setName('Vegeta');       // Imprime "Vegeta"