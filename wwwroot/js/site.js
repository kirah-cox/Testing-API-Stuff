window.onload = function(){
    getPokemon();
}

async function getPokemon() {
try {
        const res = await fetch("https://pokeapi.co/api/v2/pokemon/pikachu");
        const data = await res.json();
        document.getElementById('result').innerHTML = `
                <h1>${data.name}</h1>
                <img src='${data.sprites.front_default}' alt='${data.name}'
                <p>Height: ${data.height}</p>
                <p>Weight: ${data.weight}</p>
                <p>Type: ${data.types[0].type.name}</p>
            `;
    } catch (err) {
        console.error("Fetch error:", err);
    }
}

// function getPokemon(){
//     let xhr = new XMLHttpRequest();
//     let url = 'https://pokeapi.co/api/v2/pokemon/pikachu';

//     xhr.open('GET', url, true);

//     xhr.onload = function () {
//         if (xhr.status == 200){

//             let data = JSON.parse(xhr.responseText);

//             document.getElementById('result').innerHTML = `
//                 <h1>${data.name}</h1>
//                 <img src='${data.sprites.front_default}' alt='${data.name}'
//                 <p>Height: ${data.height}</p>
//                 <p>Weight: ${data.weight}</p>
//                 <p>Type: ${data.types[0].type.name}</p>
//             `;
//         }
//         else {
//             document.getElementById('result').innerHTML = 'Error: ' + xhr.status;
//         }
//     }
//     xhr.send();
// }