
document.addEventListener("DOMContentLoaded", () => {
  const plusBtns = document.querySelectorAll(".fa-plus-circle");
  const minusBtns = document.querySelectorAll(".fa-minus-circle");
  const deleteBtns = document.querySelectorAll(".fa-trash-alt");
  const likeBtns = document.querySelectorAll(".fa-heart");
  const totalDisplay = document.querySelector(".total");

  // Recalculer le total
  function updateTotal() {
    let total = 0;
    // On prend toutes les cartes complètes
    const cards = document.querySelectorAll(".list-products .card");
    cards.forEach(card => {
      const price = parseFloat(card.querySelector(".unit-price").textContent);
      const qty = parseInt(card.querySelector(".quantity").textContent);
      total += price * qty;
    });
    totalDisplay.textContent = total + " $";
  }

  // Bouton +
  plusBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const qtyElement = btn.parentElement.querySelector(".quantity");
      let qty = parseInt(qtyElement.textContent);
      qty++;
      qtyElement.textContent = qty;
      updateTotal();
    });
  });

  // Bouton -
  minusBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const qtyElement = btn.parentElement.querySelector(".quantity");
      let qty = parseInt(qtyElement.textContent);
      if (qty > 0) {
        qty--;
        qtyElement.textContent = qty;
        updateTotal();
      }
    });
  });

  // Bouton supprimer
  deleteBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      // On supprime la carte complète
      const card = btn.closest(".card");
      card.remove();
      updateTotal();
    });
  });

  // Bouton like
  likeBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      btn.classList.toggle("text-danger");
    });
  });

  updateTotal();
});
