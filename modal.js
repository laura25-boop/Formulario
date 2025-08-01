export function showModal() {
  const modal = document.getElementById("modal-sucess");
  modal.classsList.remove = ('hidden');
}

export function hideModal() {
  const modal = document.getElementById("modal-sucess");
  modal.classList.add('hidden');
}