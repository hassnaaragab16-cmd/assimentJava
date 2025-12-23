  var contactNameInput = document.getElementById("fullName")
  var contactPhoneInput = document.getElementById("phoneNum")
  var contactEmailInput = document.getElementById("exampleEmail1")
  var contactAddressInput = document.getElementById("exAddress")
  var contactGroupInput = document.getElementById("selectCon")
  var contactNotesInput = document.getElementById("exampleNote")
  var favoriteInput = document.getElementById("exampleCheck1")
  var emergencyInput = document.getElementById("exampleCheck2")
  
var contactsArr = JSON.parse(localStorage.getItem("contacts")) ?? [];
 displayContact()


  



  
  function addContact(){

    
    var firstName = contactNameInput.value
    .trim("")
    .charAt(0)
    .toUpperCase();
  var contact = {
    name: contactNameInput.value,
    avatar: firstName,
    phone: contactPhoneInput.value,
    email: contactEmailInput.value,
    address: contactAddressInput.value,
    group: contactGroupInput.value,
    notes: contactNotesInput.value,
    favorite: favoriteInput.checked,
    emergency: emergencyInput.checked,
  }
  
  var errors = validateContactValue(contact.name , contact.phone , contact.email)
  

  if(errors.contactName == undefined && errors.contactPhone == undefined && errors.contactEmail == undefined){
    contactsArr.push(contact)
    localStorage.setItem("contacts" , JSON.stringify(contactsArr))
    displayContact()
    resetForm()

    Swal.fire({
    icon: 'success',
    title: 'Done 🎉',
    text: 'Contact added successfully'

  
  });
  
} else {
    Swal.fire({
    icon: 'error',
    title: 'Oops 😢',
    text: 'Please fix the errors below'
  });
}
  
}


function displayContact() {
  
  
  document.getElementById("numTotal").innerHTML ="";
  document.getElementById("numIndex").innerHTML ="";
  document.getElementById("contactGrid").innerHTML = "";
  for(var i = 0 ; i < contactsArr.length; i++){
      document.getElementById("numIndex").innerHTML =`
      <span id="numIndex">`+(i+1)+`</span>`
      document.getElementById("numTotal").innerHTML = `
      <P class="num-crad" id="numTotal">`+(i+1)+`</P>`  
      document.getElementById("contactGrid").innerHTML += `
      <div class="card-cont col-6 mt-4">
                  <div class="inner-card p-3 pb-2">
                  <div class="d-flex align-items-start gap-3">
                  <div class="big-icon position-relative">
                 <div class="letter" id="letBiger">${contactsArr[i].avatar}</div>
                <div class="abs-star position-absolute">${contactsArr[i].favorite ?`<i class="fa-solid fa-star fa-2xs" style="color: #fff;"></i>`:``}</div>
                <div class="abs-heart position-absolute">${contactsArr[i].emergency ?`<i class="fa-solid fa-heart-pulse fa-2xs" style="color: #fff;"></i>`:``}</div>
                </div>
                <div class="mix-name pt-1">
                  <h3 class="lolo">${contactsArr[i].name}</h3>
                  <div class="d-flex align-items-center gap-2 mt-1">
                    <div class="icon-ph d-flex align-items-center justify-content-center">
                      <i class="fa-solid fa-phone fa-xs" style="color: #155dfc;"></i>
                    </div>
                    <span class="java">${contactsArr[i].phone}</span>
                  </div>
                </div>
                </div>
                <div class="mt-3">
                  <div class="d-flex align-items-center gap-2 mb-2">
                    <div class="icon-ml d-flex align-items-center justify-content-center">
                      <i class="fa-solid fa-envelope fa-xs" style="color: #7f22fe;"></i>
                    </div>
                    <span class="java">${contactsArr[i].email}</span>

                  </div>
                   <div class="d-flex align-items-center gap-2">
                    <div class="icon-ml1 d-flex align-items-center justify-content-center">
                      <i class="fa-solid fa-location-dot fa-xs" style="color: #009966;"></i>
                    </div>
                    <span class="java">${contactsArr[i].address}</span>
                  </div>
                </div>
                <div class="group-col d-flex mt-3 gap-1 ">
                  <span class="two-color d-inline-flex align-items-center gap-1">${contactsArr[i].group}</span>
                  <span class="two-color1 d-inline-flex align-items-center gap-1">
                    ${contactsArr[i].emergency?`<i class="fa-solid fa-heart-pulse" style="color: #ff2949;"></i> Emergency`:``}
                  </span>
                </div>
                </div>
                <div class="foot-card d-flex align-items-center justify-content-between p-3 px-4 py-2">
                  <div class="d-flex align-items-center gap-2">
                    <a href="tel:01060376382" class="phone-foot d-flex align-items-center justify-content-center" title="Call">
                       <i class="fa-solid fa-phone" style="color: #009966;"></i>
                    </a>
                    <button onclick="emailContact('hassnaa.ragab16@gmail.com')" class="mess-foot d-flex align-items-center justify-content-center" title="Email">
                       <i class="fa-solid fa-envelope" style="color: #7f22fe;"></i>
                    </button>
                  </div>
                  <div class="d-flex align-items-center gap-2">
                    <button onclick="toggleFavorite('hassnaa.ragab16@gmail.com')" class="mess-foot1 d-flex align-items-center justify-content-center" title="Favorite">
                       ${contactsArr[i].favorite ?`<i class="fa-solid fa-star" style="color: #ffb900;"></i>`:``}
                    </button>
                    <button onclick="toggleEmergency('hassnaa.ragab16@gmail.com')" class="mess-foot1 d-flex align-items-center justify-content-center" title="Emergency">
                       ${contactsArr[i].emergency ?`<i class="fa-solid fa-heart-pulse" style="color: #ff2056;"></i>`:``}
                    </button>
                    <button onclick="editContact('hassnaa.ragab16@gmail.com')" class="mess-foot2 d-flex align-items-center justify-content-center" title="Edit">
                       <i class="fa-solid fa-pen" style="color: #6a7282;"></i>
                    </button>
                    <button onclick="deleteContact(${i})" class="mess-foot2 d-flex align-items-center justify-content-center" title="Delete">
                       <i class="fa-solid fa-trash" style="color: #6a7282;"></i>
                    </button>
                  </div>
                </div>
              </div>
      `
           
  }


}

function resetForm() {
  contactNameInput.value = "";
  contactPhoneInput.value = "";
  contactEmailInput.value = "";
  contactAddressInput.value = "";
  contactGroupInput.value = "";
  contactNotesInput.value = "";
  favoriteInput.checked = "";
  emergencyInput.checked = "";
}

function deleteContact(contactIndex){
   contactsArr.splice(contactIndex, 1)
   displayContact()
   localStorage.setItem("contacts" , JSON.stringify(contactsArr))

}


function search() {
  var searchInput = document.getElementById("searchInput")
  var searchTerm = searchInput.value;
  

  document.getElementById("contactGrid").innerHTML = "";
  for (var i = 0; i < contactsArr.length; i++){
    if(contactsArr[i].name.toLowerCase().includes(searchTerm.toLowerCase())) {
       document.getElementById("numIndex").innerHTML =`
      <span id="numIndex">`+(i+1)+`</span>`
      document.getElementById("numTotal").innerHTML = `
      <P class="num-crad" id="numTotal">`+(i+1)+`</P>`  
      document.getElementById("contactGrid").innerHTML += `
      <div class="card-cont col-6 mt-4">
                  <div class="inner-card p-3 pb-2">
                  <div class="d-flex align-items-start gap-3">
                  <div class="big-icon position-relative">
                 <div class="letter" id="letBiger">${contactsArr[i].avatar}</div>
                <div class="abs-star position-absolute">${contactsArr[i].favorite ?`<i class="fa-solid fa-star fa-2xs" style="color: #fff;"></i>`:``}</div>
                <div class="abs-heart position-absolute">${contactsArr[i].emergency ?`<i class="fa-solid fa-heart-pulse fa-2xs" style="color: #fff;"></i>`:``}</div>
                </div>
                <div class="mix-name pt-1">
                  <h3 class="lolo">${contactsArr[i].name}</h3>
                  <div class="d-flex align-items-center gap-2 mt-1">
                    <div class="icon-ph d-flex align-items-center justify-content-center">
                      <i class="fa-solid fa-phone fa-xs" style="color: #155dfc;"></i>
                    </div>
                    <span class="java">${contactsArr[i].phone}</span>
                  </div>
                </div>
                </div>
                <div class="mt-3">
                  <div class="d-flex align-items-center gap-2 mb-2">
                    <div class="icon-ml d-flex align-items-center justify-content-center">
                      <i class="fa-solid fa-envelope fa-xs" style="color: #7f22fe;"></i>
                    </div>
                    <span class="java">${contactsArr[i].email}</span>

                  </div>
                   <div class="d-flex align-items-center gap-2">
                    <div class="icon-ml1 d-flex align-items-center justify-content-center">
                      <i class="fa-solid fa-location-dot fa-xs" style="color: #009966;"></i>
                    </div>
                    <span class="java">${contactsArr[i].address}</span>
                  </div>
                </div>
                <div class="group-col d-flex mt-3 gap-1 ">
                  <span class="two-color d-inline-flex align-items-center gap-1">${contactsArr[i].group}</span>
                  <span class="two-color1 d-inline-flex align-items-center gap-1">
                    ${contactsArr[i].emergency?`<i class="fa-solid fa-heart-pulse" style="color: #ff2949;"></i> Emergency`:``}
                  </span>
                </div>
                </div>
                <div class="foot-card d-flex align-items-center justify-content-between p-3 px-4 py-2">
                  <div class="d-flex align-items-center gap-2">
                    <a href="tel:01060376382" class="phone-foot d-flex align-items-center justify-content-center" title="Call">
                       <i class="fa-solid fa-phone" style="color: #009966;"></i>
                    </a>
                    <button onclick="emailContact('hassnaa.ragab16@gmail.com')" class="mess-foot d-flex align-items-center justify-content-center" title="Email">
                       <i class="fa-solid fa-envelope" style="color: #7f22fe;"></i>
                    </button>
                  </div>
                  <div class="d-flex align-items-center gap-2">
                    <button onclick="toggleFavorite('hassnaa.ragab16@gmail.com')" class="mess-foot1 d-flex align-items-center justify-content-center" title="Favorite">
                       ${contactsArr[i].favorite ?`<i class="fa-solid fa-star" style="color: #ffb900;"></i>`:``}
                    </button>
                    <button onclick="toggleEmergency('hassnaa.ragab16@gmail.com')" class="mess-foot1 d-flex align-items-center justify-content-center" title="Emergency">
                       ${contactsArr[i].emergency ?`<i class="fa-solid fa-heart-pulse" style="color: #ff2056;"></i>`:``}
                    </button>
                    <button onclick="editContact('hassnaa.ragab16@gmail.com')" class="mess-foot2 d-flex align-items-center justify-content-center" title="Edit">
                       <i class="fa-solid fa-pen" style="color: #6a7282;"></i>
                    </button>
                    <button onclick="deleteContact(${i})" class="mess-foot2 d-flex align-items-center justify-content-center" title="Delete">
                       <i class="fa-solid fa-trash" style="color: #6a7282;"></i>
                    </button>
                  </div>
                </div>
              </div>`
    }
  }
}



function validateContactValue(contactName , contactPhone ,contactEmail ){
  var nameRegex = /^[A-Za-z ]{2,50}$/;
  var numRegex = /^01[0-2,5]{1}[0-9]{8}$/;
  var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

  var errors = {}
  if(!nameRegex.test(contactName)){
    errors.contactName = "Name should contain only letters and spaces (2-50 characters)"
  }
  if(!numRegex.test(contactPhone)){
    errors.contactPhone = "Please enter a valid Egyptian phone number"
  }
  if(!emailRegex.test(contactEmail)){
    errors.contactEmail = "Please enter a valid email address"
  }
  
  return errors;
}

