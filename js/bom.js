document.addEventListener('DOMContentLoaded', () => {
    const btnEntrar = document.getElementById('entrar');
    const inputs = document.querySelectorAll('input');

    // Remove estado de erro ao digitar (feedback imediato)
    inputs.forEach(input => {
        input.addEventListener('input', () => {
            input.style.borderColor = '';
        });
    });

    btnEntrar.addEventListener('click', () => {
        let isValid = true;

        inputs.forEach(input => {
            if (!input.value.trim()) {
                input.style.borderColor = '#e74c3c'; // Vermelho erro
                isValid = false;
            }
        });

        if (isValid) {
            alert('Login simulado com sucesso!');
        }
    });
});