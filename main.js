import { showModal, hideModal} from "./modal";
import { sendFormData } from "./emailSendy";

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('FormulaeioAvanzado');
  const submitBtn = document.getElementById('submitBtn');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const formData = new FormData(form);

  try {
      await sendFormData(formData);
      showModal();


  } catch (error) {
      alert('Ocurrio un error enviado el formulario.Intenta mas tarde.')
    console.log(error);
    }
  });

  
  closeModalBtn.addEventListener('click', hideModal);
});

