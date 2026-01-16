let rowToEdit = null;
let users = JSON.parse(localStorage.getItem('users')) || [];
send = document.querySelector('#save');

send.addEventListener('click', function(){

    input_name = document.getElementById('name_input')
    input_last_name = document.getElementById('last_name_input')
    input_email = document.getElementById('email_input')

    if(input_name.value !="" && input_last_name.value !="" && input_email.value !=""){
        

        input_name.classList.add('is-valid')
        input_last_name.classList.add('is-valid')
        input_email.classList.add('is-valid')
        input_name.classList.remove('is-invalid')
        input_last_name.classList.remove('is-invalid')
        input_email.classList.remove('is-invalid')
        Swal.fire({
        position: "top-end",
        icon: "success",
        title: "Se guardo la informacion",
        showConfirmButton: false,
        timer: 1500
        });

        setTimeout(() => {
            input_name.classList.remove('is-valid')
            input_last_name.classList.remove('is-valid')
            input_email.classList.remove('is-valid')
            
        }, 1500);

        const getting_Name = document.querySelector('#name_input').value
        const getting_Last_Name = document.querySelector('#last_name_input').value
        const gettin_email = document.querySelector('#email_input').value



        const new_Row = document.createElement('tr');

        const cell_id = document.createElement('td');
        const cell_name = document.createElement('td');
        const cell_last_name = document.createElement('td');
        const cell_email = document.createElement('td');
        const cell_action = document.createElement('td');

        const uniqueId = Date.now(); 

        cell_id.textContent = uniqueId;

        cell_name.textContent = getting_Name;           
        cell_last_name.textContent = getting_Last_Name; 
        cell_email.textContent = gettin_email

        const delete_Button = document.createElement('button');
        const edit_button = document.createElement('button')
        const details_button = document.createElement('button')
        delete_Button.textContent ='Eliminar';
        edit_button.textContent ='Editar'
        details_button.textContent='Detalles'
        delete_Button.classList.add('btn', 'btn-danger','btn-sm');
        edit_button.classList.add('btn', 'btn-warning','btn-sm');
        details_button.classList.add('btn', 'btn-success','btn-sm');

        cell_action.appendChild(delete_Button);
        cell_action.appendChild(edit_button);
        cell_action.appendChild(details_button);

        new_Row.appendChild(cell_id);
        new_Row.appendChild(cell_name);
        new_Row.appendChild(cell_last_name);
        new_Row.appendChild(cell_email);
        new_Row.appendChild(cell_action);


        document.querySelector('#table_Body').appendChild(new_Row)
        const newUser = {
        id: uniqueId, // Usamos el mismo ID que pusiste en la celda
        name: getting_Name,
        lastName: getting_Last_Name,
        email: gettin_email
    };
        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));
    }

    else{
        input_name.classList.add('is-invalid')
        input_last_name.classList.add('is-invalid')
        input_email.classList.add('is-invalid')
        input_name.classList.remove('is-valid')
        input_last_name.classList.remove('is-valid')
        input_email.classList.add('is-valid')

        Swal.fire({
        position: "top-end",
        icon: "error",
        title: "!Llene todos los campos!",
        showConfirmButton: false,
        timer: 1500
        });

    }
});

document.querySelector('#table_Body').addEventListener('click',function(e){
    if (e.target.classList.contains('btn-danger')) {
        const row = e.target.closest('tr');

        const idToDelete = row.querySelectorAll('td')[0].innerText;
        users = users.filter(user => user.id != idToDelete);
        localStorage.setItem('users', JSON.stringify(users));

        row.remove();
    }   
})  

document.querySelector('#table_Body').addEventListener('click',function(e){
    // CASO 2: DETALLES (Botón Amarillo)
    if (e.target.classList.contains('btn-warning')) {
        
        const row = e.target.closest('tr');
        rowToEdit = row;
        const cells = row.querySelectorAll('td');
        
        document.querySelector('#change_Name').value = cells[1].innerText
        document.querySelector('#change_Last_Name').value = cells[2].innerText
        document.querySelector('#change_Email').value = cells[3].innerText

        const modalElement = document.querySelector('#exampleModal');
        const myModal = new bootstrap.Modal(modalElement);
        myModal.show();
    }
    }   
)

    document.querySelector('#button_Edit').addEventListener('click', function(){
        const cells = rowToEdit.querySelectorAll('td')
        
        const edited_Name = document.querySelector('#change_Name').value;
        const edited_Last_Name =document.querySelector('#change_Last_Name').value;
        const edited_Email = document.querySelector('#change_Email').value;

        cells[1].innerText = edited_Name
        cells[2].innerText = edited_Last_Name
        cells[3].innerText = edited_Email

        const idToEdit = cells[0].innerText;
        const index = users.findIndex(user => user.id == idToEdit);
        if (index !== -1) {
        users[index].name = edited_Name;
        users[index].lastName = edited_Last_Name;
        users[index].email = edited_Email;
        localStorage.setItem('users', JSON.stringify(users));
        
        const modalElement = document.querySelector('#exampleModal');
        const modalInstance  =bootstrap.Modal.getInstance(modalElement);
        modalInstance.hide();  
        
        Swal.fire({
        position: "top-end",
        icon: "success",
        title: "datos atualizados correctamente!",
        showConfirmButton: false,
        timer: 2000
        });

    }})

document.querySelector('#table_Body').addEventListener('click',function(e){
    if (e.target.classList.contains('btn-success')) {
        const row = e.target.closest('tr');

        

        const cells = row.querySelectorAll('td');

        
        // 1. Llenamos los datos (Fíjate que los IDs coincidan con tu HTML)
        document.querySelector('#id_Modal').innerText =  "ID: " + cells[0].innerText;
        document.querySelector('#name_Modal').innerText = "NOMBRES: " + cells[1].innerText; 
        document.querySelector('#last_Name_Modal').innerText = "APELLIDOS: " + cells[2].innerText;
        document.querySelector('#email_Modal').innerText = "CORREO: " + cells[3].innerText;

        // 2. Abrimos el modal de Bootstrap
        const modalElement = document.querySelector('#staticBackdrop');
        const myModal = new bootstrap.Modal(modalElement);
        myModal.show();
        
        
    }   
})  

    users.forEach(user => {
    const new_Row = document.createElement('tr');

    const cell_id = document.createElement('td');
    const cell_name = document.createElement('td');
    const cell_last_name = document.createElement('td');
    const cell_email = document.createElement('td');
    const cell_action = document.createElement('td');

    cell_id.textContent = user.id;
    cell_name.textContent = user.name;
    cell_last_name.textContent = user.lastName;
    cell_email.textContent = user.email;

    const delete_Button = document.createElement('button');
    const edit_button = document.createElement('button');
    const details_button = document.createElement('button');
    
    delete_Button.textContent ='Eliminar';
    edit_button.textContent ='Editar';
    details_button.textContent='Detalles';
    
    delete_Button.classList.add('btn', 'btn-danger','btn-sm');
    edit_button.classList.add('btn', 'btn-warning','btn-sm');
    details_button.classList.add('btn', 'btn-success','btn-sm');

    cell_action.appendChild(delete_Button);
    cell_action.appendChild(edit_button);
    cell_action.appendChild(details_button);

    new_Row.appendChild(cell_id);
    new_Row.appendChild(cell_name);
    new_Row.appendChild(cell_last_name);
    new_Row.appendChild(cell_email);
    new_Row.appendChild(cell_action);

    document.querySelector('#table_Body').appendChild(new_Row);
});