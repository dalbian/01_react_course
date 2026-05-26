

const myPromise = new Promise( (resolve, reject ) => {
    setTimeout(() => {
        //resolve(100);
        reject('mi amigo se perdió');
    }, 2000);
});


myPromise.then(
    (myMoney) => {
        console.log(`TENGO MI DINERO ${myMoney}`);
    }
).catch((reason => {
    console.warn(reason);
}));