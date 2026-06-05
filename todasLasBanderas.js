let banderas =document.querySelector("#banderas")
banderas.innerHTML= `<p>hola</p>`//aca reemplazamos todo el contenido
banderas.innerHTML += `<p>hola</p>`// agrega como elemeto

async function traerBandera() {
    try{
        let response=await fetch("./data (1) (json")
        let data = response.json()
        return data


    }catch(error){
    console.error("ups",error)
    }
}
let dataBanderas =await traerBandera()
traerBandera()
console.log(dataBanderas)

// console.log(banderas)
banderas.innerHTML += 
`<div class="max-w-75 md:-max-w-72 bg-white dark:bg-[#2b3743] rounded-md overflow-hidden shadow h-100">
          <img class="object-3/2" src=${dataBanderas[0].flag} alt="Germany" />

          <div class="px-6 py-10">
            <p class="text-3xl font-bold mb-4">${dataBanderas[0].capital}</p>
            <p><span class=" text-xl "> Population:</span> 81,770,900</p>
            <p><span class=" text-xl "> Region: </span>Europe</p>
            <p><samp class=" text-xl "> Capital:</samp> Berlin</p>
          </div>
        </div>`
        function mostrarPaises(){
       for (let i = 1; i <dataBanderas.length; i++) {
            banderas.innerHTML+= `<div class="max-w-75 md:-max-w-72 bg-white dark:bg-[#2b3743] rounded-md overflow-hidden shadow h-100">
          <img class="object-3/2" src=${dataBanderas[i].flag} alt="Germany" />

          <div class="px-6 py-10">
            <p class="text-3xl font-bold mb-4">${dataBanderas[i].capital}</p>
            <p><span class=" text-xl "> Population:</span> ${dataBanderas[i].population}</p>
            <p><span class=" text-xl "> Region: </span>${dataBanderas[i].region}</p>
            <p><samp class=" text-xl "> Capital:</samp> ${dataBanderas[i].capital}</p>
          </div>
        </div>`
            
        }
      }
      mostrarPaises()

      let paisesAfrica = dataBanderas.filter(pais=>pais.region === "Africa")
      mostrarPaises(paisesAfrica)

      
