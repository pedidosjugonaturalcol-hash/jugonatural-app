let carrito = [];

const precios = {
  jugoBase: 5500,
  leche: 1000,
  lecheDeslactosada: 1500,
  miloFrio: 8500,
  miloCaliente: 8500,
  sandwichIngrediente: 1000
};

function calcularProducto() {
  let total = precios.jugoBase;
  let descripcion = [];

  let fruta = document.getElementById("fruta").value;
  let base = document.getElementById("base").value;
  let azucar = document.getElementById("azucar").value;
  let milo = document.getElementById("milo").value;

  descripcion.push(`🧃 Jugo de ${fruta}`);
  descripcion.push(`Base: ${base}`);
  descripcion.push(`Azúcar: ${azucar}`);

  if (base === "Leche normal") total += precios.leche;
  if (base === "Leche deslactosada") total += precios.lecheDeslactosada;

  if (milo === "Milo frío") {
    total += precios.miloFrio;
    descripcion.push(`☕ Milo frío`);
  }
  if (milo === "Milo caliente") {
    total += precios.miloCaliente;
    descripcion.push(`☕ Milo caliente`);
  }

  let ingredientes = [];
  document.querySelectorAll("input[type=checkbox]:checked").forEach(e => {
    ingredientes.push(e.value);
    total += precios.sandwichIngrediente;
  });

  if (ingredientes.length > 0) {
    descripcion.push(`🥪 Ingredientes: ${ingredientes.join(", ")}`);
  }

  return { descripcion, total };
}

function agregarAlCarrito() {
  let producto = calcularProducto();
  carrito.push(producto);
  renderCarrito();
}

function renderCarrito() {
  let lista = document.getElementById("listaCarrito");
  lista.innerHTML = "";

  let totalGeneral = 0;

  carrito.forEach((item, index) => {
    totalGeneral += item.total;

    let li = document.createElement("li");
    li.innerHTML = `
      ${item.descripcion.join("<br>")}
      <br><strong>$${item.total.toLocaleString()}</strong>
      <button onclick="eliminarProducto(${index})">❌</button>
      <hr>
    `;
    lista.appendChild(li);
  });

  document.getElementById("total").innerText = totalGeneral.toLocaleString();
}

function eliminarProducto(index) {
  carrito.splice(index, 1);
  renderCarrito();
}

function enviarWhatsApp() {
  let pago = document.getElementById("pago").value;
  let entrega = document.getElementById("entrega").value;

  let mensaje = `Hola 👋 JuGo! Natural\n\n🧾 *PEDIDO COMPLETO*\n\n`;
  let totalGeneral = 0;

  carrito.forEach((item, i) => {
    mensaje += `Pedido ${i + 1}:\n${item.descripcion.join("\n")}\n💰 $${item.total.toLocaleString()}\n\n`;
    totalGeneral += item.total;
  });

  mensaje += `💳 Pago: ${pago}\n🚚 Entrega: ${entrega}\n\n💰 *TOTAL GENERAL: $${totalGeneral.toLocaleString()}*\n\nGracias 😊`;

  let telefono = "573204806969";
  let url = `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;
  window.open(url, "_blank");
}
