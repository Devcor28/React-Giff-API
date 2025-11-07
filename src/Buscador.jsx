import React, { useState } from 'react';
export const Buscador = () => {
    const [valorInput, setValorInput] = useState('');

    const evento = (event) => {
        event.preventDefault();
        const input = document.querySelector('input');
        setValorInput(input.value);
        input.value = '';
    }
        return (
        <>  
        <div style={{marginBottom: '100px'}} >
            <input type='text' placeholder='escribe algo...' />
            <button onClick={evento}>Mostrar</button>

            <p>El valor del input es: {valorInput}</p>
            <button onClick={() => setValorInput('')}>Resetear</button>
        </div>
        </>
    )
}
export default Buscador;
