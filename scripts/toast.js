const toastContainer = document.querySelector('#toast-container'); 

function mostrarToast (mensagem , tipo) { 
    const toast = document.createElement('div'); 
    toast.textContent = mensagem;
    toast.classList.add('toast'); 
    toast.classList.add(tipo); 

    toastContainer.appendChild(toast); 

    setTimeout(() => {
        toast.remove(); 
    }, 3000);
}

