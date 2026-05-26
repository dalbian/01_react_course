import { heroes, type hero } from "../data/heroes.data"



const getHeroById = (id: number): hero|undefined => {

    const Hero = heroes.find((Hero) => {
        return Hero.id === id;
    });

    /*if( !Hero){
        throw new Error(`No existe un héroe con el id ${ id }`)
    }*/

    return Hero;
}

console.log(getHeroById(1));