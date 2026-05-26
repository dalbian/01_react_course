import type { GiphyRandomResponse } from "../data/giphy.response";


const API_KEY = 'MzJcHpRmeQ3XPm6g0KLdlymYyV4YDg5t';

const myRequest = fetch(`https://api.giphy.com/v1/gifs/random?api_key=${ API_KEY }`);

const createImageInsideDOM = (url: string) => {
    const imgElement = document.createElement('img');
    imgElement.src = url;

    document.body.append(imgElement);
}


myRequest.then( (response) => response.json())
.then(({ data }: GiphyRandomResponse) => {
    const imageUrl = data.images.original.url;
    console.log(imageUrl);

    createImageInsideDOM(imageUrl);    
})
.catch( (error) => {
    console.log(error);
} );