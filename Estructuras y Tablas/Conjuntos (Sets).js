const arr =  [1,2,2,3,3]
const name1 = new Set(arr)
//anadir cosas
 //name1.add(1 )
console.log(name1)// imprimimos
// si encontramos 3 en una funcion llama busaueda nos  salta 1 y no -1 

function busaueda (name1 ,ob){
    //busqueda pra busquadarlo (ob) 
    if(name1.has(ob)){
        return 1
    }
    //no lo en cuentra 
    return -1
}
console.log(busaueda(name1,5))


// meter cojunto a array  limpio con sus elemtos
let pru = [...arr]
console.log(pru)

// meter con su estrucutra de cojuntos
pru = Array(arr)
console.log(JSON.stringify(pru))


console.log(' SISTEMA VERIFICAION DE COJUNTOS')

/* 
    sistema  de verificacion de input  para mira 
    si ya exite en el conjunto si exite
    arrojara un error  diciendo que ese data ya exite

    seguntdo paso  
    si no esta en cojunto lo add al cojunto
    y imprimimos  dato  hacer los caso de prueba

    tercer paso
    limite de  de tamano de de 14 o 15 
    imprimir en consola  limite con el 
    tamno actual
*/

//variables 
let conj =  new Set(
    [1,2,3,4,5]
)

//funcion
function Sistem_Vf (data,conjunto) {
     //verificaion de tamano poniendo su limite de data cojunto
    if (conjunto.size === 14 || conjunto.size === 15) {
        console.log("limite de tamno : " + conjunto.size)
        return true
    }
 //Verificacion de data  en el conjunto
 // se detiene si el dato lo encuentra en conjunto
        if (conjunto.has(data)){
            console.log('el dato ya esta en el conjunto: ' + data) // mensaje de comprobacion 
            return false
    }else{
        //imprimir el daro y los add al conjuto
        console.log('el data no esta: ' + data)
        conjunto.add(data)
    }
    //tamanox
    console.log('tamano: ' , conjunto.size)

    

}
// casos de prueba
Sistem_Vf(9,conj)
Sistem_Vf(9,conj)

Sistem_Vf(7,conj)
Sistem_Vf(8,conj)
Sistem_Vf(8,conj)
Sistem_Vf(2,conj)
Sistem_Vf(1,conj)
// casos de prueba
Sistem_Vf(5,conj)
Sistem_Vf(6,conj)
Sistem_Vf(7,conj)
Sistem_Vf(8,conj)
Sistem_Vf(9,conj)
Sistem_Vf(10,conj)
Sistem_Vf(11,conj)
Sistem_Vf(12,conj)
Sistem_Vf(13,conj)
Sistem_Vf(14,conj)
Sistem_Vf(15,conj)
Sistem_Vf(16,conj)
Sistem_Vf(17,conj)
Sistem_Vf(18,conj)
Sistem_Vf(19,conj)
