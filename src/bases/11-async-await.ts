import type { GiphyRandomResponse } from "../data/giphy.response";


const API_KEY = 'MzJcHpRmeQ3XPm6g0KLdlymYyV4YDg5t';

const myRequest = fetch(`https://api.giphy.com/v1/gifs/random?api_key=${ API_KEY }`);

const createImageInsideDOM = (url: string) => {
    const imgElement = document.createElement('img');
    imgElement.src = url;

    document.body.append(imgElement);
}



const getRandomGifURL = async () => {

    const response = await fetch(`https://api.giphy.com/v1/gifs/random?api_key=${ API_KEY }`);

    const {data}: GiphyRandomResponse = await response.json();
    return data.images.original.url;
}



getRandomGifURL().then(
    (url) => createImageInsideDOM(url)
)