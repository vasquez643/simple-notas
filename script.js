//CREAR FUNCIONES

function agregarNota(){
    //variables
    const noteInput = document.getElementById('noteInput');
    const noteList = document.getElementById('noteList');

    if (noteInput.value.trim() !== "") {
        const newNote = document.createElement('li');
        //creamos un contenedor para el li 
        const noteContent = document.createElement('span');
        noteContent.textContent = noteInput.value;
        //creamos el boton de eliminar 
        const deletebutton = document .createElement('button');
        deletebutton.textContent = 'eliminar';
        deletebutton.classList.add('delete-button');
        deletebutton.onclick = function(){
            noteList.removeChild(newNote);
        }
        
        newNote.appendChild(noteContent);
        newNote.appendChild(deletebutton); 
        noteList.appendChild(newNote);
        noteInput.value = "";
    }                
    else   
    {
        alert('por favor, escriba una nota');
    } 
}               
                
    
            

