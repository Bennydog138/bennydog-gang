// Simple modal popup system
function openModal(text) {
  const modal = document.getElementById("popupModal");
  const modalText = document.getElementById("modalText");
  modalText.innerText = text;
  modal.style.display = "flex";
}

function closeModal() {
  document.getElementById("popupModal").style.display = "none";
}

// Close modal if clicked outside
window.onclick = function(event) {
  const modal = document.getElementById("popupModal");
  if (event.target === modal) {
    closeModal();
  }
}
