const apiUrl = 'http://localhost:3000/details';
//   const th = document.getElementById('th')
//    th.style.display = 'none'

    //  Get
    getEmploye() 
    async function getEmploye() {
         document.getElementById('demo').innerHTML = '';
         document.getElementById('demo1').innerHTML = '';
         document.getElementById('demo2').innerHTML = '';
         document.getElementById('demo3').innerHTML = '';
        try {
            const res = await axios.get(apiUrl);
            console.log(res.data)
            const res1 = res.data
            const th = document.getElementById('th')
            th.style.display = 'block'
            const employeList = document.getElementById('employeList');
            const card = document.getElementById('card')
            // document.getElementById('show').style.display = 'none'
            // employeList.innerHTML = '';
            let str ="";
            let str1 ="";
            console.log(res1)
            res1.forEach(employe => {
                console.log("employe",employe)
                str += `<tr>
                        <td>${employe.name}</td>
                        <td>${employe.email}</td>
                        <td>${employe.mobile}</td>
                        <td>${employe.status}</td>
                        <td><button class="btn btn-warning p-1 ms-1" onclick="editEmploye('${employe.id}','${employe.name}', '${employe.email}', '${employe.mobile}', '${employe.status}')"><i class="bi bi-pencil-square"></i></button> </td> 
                        <td><button class="btn btn-danger p-1 ms-2" onclick="deleteEmploye('${employe.id}')"><i class="bi bi-trash3-fill"></i></button></td>
                    </tr>`;
                str1 += `<div class="card d-sm-block d-lg-none mb-2" style="width: 300px;">
                        <div class="card-header">
                            <span class="text-danger">Name: </span>${employe.name}
                         </div>
                       <ul class="list-group list-group-flush">
                       <li class="list-group-item">  <span class="text-danger">Email: </span>${employe.email}</li>
                       <li class="list-group-item">  <span class="text-danger">Mobile: </span>${employe.mobile}</li>
                       <li class="list-group-item">  <span class="text-danger">Status:  </span>${employe.status}</li>
                       </ul>
                       <div class="d-flex justify-content-center">
                       <button class="btn btn-warning m-2 p-1" onclick="editEmploye('${employe.id}','${employe.name}', '${employe.email}', '${employe.mobile}', '${employe.status}')"><i class="bi bi-pencil-square"></i></button> 
                       <button class="btn btn-danger ms-1 m-2 p-1" onclick="deleteEmploye('${employe.id}')"><i class="bi bi-trash3-fill"></i></button>
                       </div>
                       </div>`    
            });
             employeList.innerHTML = str;
             card.innerHTML = str1;
          }
         catch (err) { console.error("Error fetching employe", err); }
    }

    // CREATE 
    async function createEmploye() {
        // alert('hai')
        const data = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            mobile: document.getElementById('mobile').value,
            status: document.getElementById('status').value
        };
        console.log(data.name)
         let temp = 4
   //name js
    let name = document.getElementById('name').value ;

    if((name.trim() === '') || (name.trim() === null) ){
        document.getElementById('demo').innerHTML = 'name block should not be empty ';
        return;
    }
    else if(name.charAt(0) !== name.charAt(0).toUpperCase() ){
        document.getElementById('demo').innerHTML = 'First letter of name must be capital';
        return;    
    }
    else if(!(/^[A-Z a-z]+$/.test(name))){
        document.getElementById('demo').innerHTML =  'Must Contain only letters ';
        return;
    }
     else if(name.length < 3){
     document.getElementById('demo').innerHTML =  "name should contain atleast 3 characters";
        return;
    }
    else{
        document.getElementById('demo').innerHTML = '';
        temp--;
    }

   //email js
    let email = document.getElementById('email').value;

    let emailregex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/ ;

    if(email.length <= 0){
          document.getElementById('demo1').innerHTML = 'email Field should not be empty ';
        return;      
    }
    else if(!emailregex.test(email)){
        document.getElementById('demo1').innerHTML = 'email should contain @example.com ';
        return;
    }
    else{
        document.getElementById('demo1').innerHTML = ' '; 
        temp--;
    }
   // mobile mobile js  
    let mobile =  document.getElementById('mobile').value ;
    
    
      if((mobile === null) ||  (mobile === '') ){
         document.getElementById('demo2').innerHTML = 'mobile block should not be empty ';
        return;
       }
   
    else if(mobile.charAt(0) < 6){
         document.getElementById('demo2').innerHTML = 'starting mobile should  contain 6 and more than 6 ';
        return;  
    }
    else if((mobile.length < 10) || (mobile.length > 10) ){
          document.getElementById('demo2').innerHTML =  'Must contain  10 digits' ;
        return;    
    } 
    else{
         document.getElementById('demo2').innerHTML = ' ';
         temp--;
    }
     //status

    let status = document.getElementById('status').value;

    if(status === " "){
        document.getElementById('demo3').innerHTML = 'Must select one value'
        return;
    }
    else{
        document.getElementById('demo3').innerHTML = ' '
         temp--
    }
   
         if(temp==0){
           try {
            await axios.post(apiUrl, data);
            clearForm();
            getEmploye();
            } 
        catch (err) { console.error("Error creating employe", err); }
        }
    }

    // DELETE 
    async function deleteEmploye(id) {
        if(confirm("Are you sure?")) {
            try {
                await axios.delete(`${apiUrl}/${id}`);
                getEmploye();
              }
             catch (err) { console.error("Error deleting employe", err); }
        }
    }

    // Edit
    function editEmploye(id,name, email, mobile, status) {
        document.getElementById('id').value = id;
        document.getElementById('name').value = name;
        document.getElementById('email').value = email;
        document.getElementById('mobile').value = mobile;
        document.getElementById('status').value = status;
        document.getElementById('addBtn').style.display = 'none';
        document.getElementById('updateBtn').style.display = 'inline-block';
    }

    // UPDATE 
    async function updateEmploye() {
       let id = document.getElementById('id').value;
        const data = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            mobile: document.getElementById('mobile').value,
            status: document.getElementById('status').value
        };
        try {
            await axios.put(`${apiUrl}/${id}`, data);
            clearForm();
            getEmploye();
        } catch (err) { console.error("Error updating job", err); }
    }
    // CLEAR
    function clearForm() {
        document.getElementById('id').value = '';
        document.getElementById('mobile').value='';
        document.getElementById('name').value = '';
        document.getElementById('email').value = '';
        document.getElementById('status').value = '';
        document.getElementById('addBtn').style.display = 'inline-block';
        document.getElementById('updateBtn').style.display = 'none';
        document.getElementById('demo').innerHTML = '';
        document.getElementById('demo1').innerHTML = '';
        document.getElementById('demo2').innerHTML = '';
        document.getElementById('demo3').innerHTML = '';
    }
