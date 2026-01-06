let cart = [];

function addCart(name, price) {
  cart.push({name, price});
  alert(name + " ditambahkan");
}

function filterMenu(category) {
  document.querySelectorAll('.item').forEach(item => {
    item.style.display = item.classList.contains(category) ? 'block' : 'none';
  });
}

function checkoutWA() {
  let pesan = "Halo, saya mau pre-order:%0A%0A";
  let total = 0;

  cart.forEach(item => {
    pesan += `- ${item.name} = Rp${item.price}%0A`;
    total += item.price;
  });

  pesan += `%0ATotal: Rp${total}`;

  window.open("https://wa.me/628XXXXXXXXXX?text=" + pesan);
}
