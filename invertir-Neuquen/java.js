let carrito = []

function agregar(nombre){
  carrito.push(nombre)
  document.getElementById("contador").innerText = carrito.length
  render()
}

function render(){
  const lista = document.getElementById("lista")
  lista.innerHTML = ""

  carrito.forEach(producto=>{
    const li = document.createElement("li")
    li.textContent = producto
    lista.appendChild(li)
  })
}

function toggleCart(){
  document.getElementById("carrito").classList.toggle("open")
}

function enviarWhatsApp(){
  if(carrito.length === 0) return

  const texto = "Hola quiero pedir: " + carrito.join(", ")

  const numero = "5492995189053"

  window.open(`https://wa.me/${numero}?text=${encodeURIComponent(texto)}`)
}