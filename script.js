var nameInput = document.getElementById("nameInput");
var phoneInput = document.getElementById("phoneInput");
var emailInput = document.getElementById("emailInput");
var addressInput = document.getElementById("addressInput");
var contactBody = document.getElementById("contactBody");
var groupInput = document.getElementById("groupInput");
var totalContacts = document.getElementById("totalContacts");
var totalFav = document.getElementById("totalFav");
var totalEmg = document.getElementById("totalEmg");
var addBtn = document.getElementById("addBtn");
var favBody = document.getElementById("favBody");
var favoriteInput = document.getElementById("favoriteCheck");
var emergencyBody = document.getElementById("emergencyBody");
var searchInput = document.getElementById("searchInput");
var emergencyInput = document.getElementById("emergencyCheck");
var contactArr = [];
var currentIndex;
var phoneRegex = /^(010|011|012|015)\d{8}$/;
var emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{2,}$/;

if (localStorage.getItem("contactArr") != null) {
  contactArr = JSON.parse(localStorage.getItem("contactArr"));
  displayContacts();
  displayFavorites();
  displayEmergrncy();
}
function addContact() {
  var contact = {
    name: nameInput.value,
    phone: phoneInput.value,
    email: emailInput.value,
    address: addressInput.value,
    group: groupInput.value,
    isFavorite: favoriteInput.checked,
    isEmergency: emergencyInput.checked,
  };
  if (nameInput.value.trim() == "") {
    showError("Missing Name", "Please enter a name!");
    return;
  }
  if (phoneInput.value.trim() == "") {
    showError("Missing phone", "Please enter a phone number!");
    return;
  }
  if (emailInput.value.trim() == "") {
    showError("Missing email", "Please enter an email!");
    return;
  }
  if (addressInput.value.trim() == "") {
    showError("Missing address", "Please enter an address!");
    return;
  }
  if (groupInput.value.trim() == "") {
    showError("Missing group", "Please enter a group!");
    return;
  }
  if (!phoneRegex.test(phoneInput.value)) {
    showError("Invalid Phone", "Please enter a valid Egyptian phone number!");
    return;
  }

  if (!emailRegex.test(emailInput.value)) {
    showError("Invalid Email", "Please enter a valid email address!");
    return;
  }
  addContactSuccessAlert();
  contactArr.push(contact);
  var modal = bootstrap.Modal.getInstance(
    document.getElementById("exampleModal"),
  );
  modal.hide();
  localStorage.setItem("contactArr", JSON.stringify(contactArr));
  resetForm();
  displayContacts();
  displayFavorites();
  displayEmergrncy();
}
function displayContacts() {
  var contactCard = "";

  for (var i = 0; i < contactArr.length; i++) {
    var starClass;
    if (contactArr[i].isFavorite == true) {
      starClass = "fa-solid text-warning";
    } else {
      starClass = "fa-regular";
    }
    var emgClass;
    if (contactArr[i].isEmergency == true) {
      emgClass = "fa-solid fa-heart-pulse text-danger";
    } else {
      emgClass = "fa-regular fa-heart";
    }
    var fullName;
    var namePart;
    fullName = contactArr[i].name.split(" ");
    if (fullName.length < 2) {
      namePart = fullName[0][0];
    } else {
      namePart = fullName[0][0] + fullName[fullName.length - 1][0];
    }
    contactCard += `<div class="col-12 col-md-6">
              <div class="inner-card p-3 rounded-4 bg-white shadow">
                <div class="wrapper d-flex align-items-center gap-2">
                  <p class="p-3 rounded-3 bg-danger text-white">${namePart}</p>
                  <div class="wrapper d-flex flex-column">
                    <p class="m-0 text-black fw-bold">${contactArr[i].name}</p>
                    <div class="wrapper d-flex align-items-center gap-2">
                      <i
                        style="font-size: x-small"
                        class="fa-solid fa-phone text-primary bg-primary-subtle p-1 rounded-2"
                      ></i>
                      <p class="m-0">${contactArr[i].phone}</p>
                    </div>
                  </div>
                </div>
                <div class="wrapper d-flex align-items-center gap-2 mb-2">
                  <i
                    style="font-size: small"
                    class="fa-solid fa-envelope text-secondary bg-secondary-subtle p-1 rounded-2"
                  ></i>
                  <p class="m-0">${contactArr[i].email}</p>
                </div>
                <div class="wrapper d-flex align-items-center gap-2">
                  <i
                    style="font-size: small"
                    class="fa-solid fa-location-dot text-success bg-success-subtle p-1 rounded-2"
                  ></i>
                  <p class="m-0">${contactArr[i].address}</p>
                </div>
                <p
                  class="family bg-primary-subtle text-primary p-1 rounded-2 fw-bold mt-2"
                >
                  ${contactArr[i].group}
                </p>
                <div
                  class="wrapper d-flex align-items-center justify-content-between pt-2 border-top"
                >
                  <div class="wrapper d-flex align-items-center gap-2">
                    <i
                      class="fa-solid fa-phone text-success bg-success-subtle p-2 rounded-2"
                    ></i>
                    <i
                      class="fa-solid fa-envelope text-secondary bg-secondary-subtle p-2 rounded-2"
                    ></i>
                  </div>
                  <div class="wrapper d-flex align-items-center gap-4">
                    <i class="${starClass} fa-star" onclick="toggleFavorite(${i})"></i>
                    <i class="${emgClass}" onclick="toggleEmergency(${i})"></i>
                    <i class="fa-solid fa-pen" onclick="updateContact(${i})"></i>
                    <i class="fa-solid fa-trash" onclick="deleteContact(${i})"></i>
                  </div>
                </div>
              </div>
            </div>`;
  }
  contactBody.innerHTML = contactCard;
  totalContacts.innerHTML = contactArr.length;
}
function search() {
  var searchTerm = searchInput.value;
  var contactCard = "";

  for (var i = 0; i < contactArr.length; i++) {
    if (
      contactArr[i].name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contactArr[i].email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contactArr[i].phone.toLowerCase().includes(searchTerm.toLowerCase())
    ) {
      var starClass;
      if (contactArr[i].isFavorite == true) {
        starClass = "fa-solid text-warning";
      } else {
        starClass = "fa-regular";
      }
      var emgClass;
      if (contactArr[i].isEmergency == true) {
        emgClass = "fa-solid fa-heart-pulse text-danger";
      } else {
        emgClass = "fa-regular fa-heart";
      }
      var fullName;
      var namePart;
      fullName = contactArr[i].name.split(" ");
      if (fullName.length < 2) {
        namePart = fullName[0][0];
      } else {
        namePart = fullName[0][0] + fullName[fullName.length - 1][0];
      }
      contactCard += `<div class="col-12 col-md-6">
              <div class="inner-card p-3 rounded-4 bg-white shadow">
                <div class="wrapper d-flex align-items-center gap-2">
                  <p class="p-3 rounded-3 bg-danger text-white">${namePart}</p>
                  <div class="wrapper d-flex flex-column">
                    <p class="m-0 text-black fw-bold">${contactArr[i].name}</p>
                    <div class="wrapper d-flex align-items-center gap-2">
                      <i
                        style="font-size: x-small"
                        class="fa-solid fa-phone text-primary bg-primary-subtle p-1 rounded-2"
                      ></i>
                      <p class="m-0">${contactArr[i].phone}</p>
                    </div>
                  </div>
                </div>
                <div class="wrapper d-flex align-items-center gap-2 mb-2">
                  <i
                    style="font-size: small"
                    class="fa-solid fa-envelope text-secondary bg-secondary-subtle p-1 rounded-2"
                  ></i>
                  <p class="m-0">${contactArr[i].email}</p>
                </div>
                <div class="wrapper d-flex align-items-center gap-2">
                  <i
                    style="font-size: small"
                    class="fa-solid fa-location-dot text-success bg-success-subtle p-1 rounded-2"
                  ></i>
                  <p class="m-0">${contactArr[i].address}</p>
                </div>
                <p
                  class="family bg-primary-subtle text-primary p-1 rounded-2 fw-bold mt-2"
                >
                  ${contactArr[i].group}
                </p>
                <div
                  class="wrapper d-flex align-items-center justify-content-between pt-2 border-top"
                >
                  <div class="wrapper d-flex align-items-center gap-2">
                    <i
                      class="fa-solid fa-phone text-success bg-success-subtle p-2 rounded-2"
                    ></i>
                    <i
                      class="fa-solid fa-envelope text-secondary bg-secondary-subtle p-2 rounded-2"
                    ></i>
                  </div>
                  <div class="wrapper d-flex align-items-center gap-4">
                    <i class="${starClass} fa-star" onclick="toggleFavorite(${i})"></i>
                    <i class="${emgClass}" onclick="toggleEmergency(${i})"></i>
                    <i class="fa-solid fa-pen" onclick="updateContact(${i})"></i>
                    <i class="fa-solid fa-trash" onclick="deleteContact(${i})"></i>
                  </div>
                </div>
              </div>
            </div>`;
    }
  }
  contactBody.innerHTML = contactCard;
  // totalContacts.innerHTML = contactArr.length;
}
function toggleFavorite(index) {
  if (contactArr[index].isFavorite == false) {
    contactArr[index].isFavorite = true;
  } else {
    contactArr[index].isFavorite = false;
  }
  localStorage.setItem("contactArr", JSON.stringify(contactArr));

  displayContacts();
  displayFavorites();
}
function toggleEmergency(index) {
  if (contactArr[index].isEmergency == false) {
    contactArr[index].isEmergency = true;
  } else {
    contactArr[index].isEmergency = false;
  }
  localStorage.setItem("contactArr", JSON.stringify(contactArr));
  displayContacts();
  displayEmergrncy();
}
function displayEmergrncy() {
  var emg = "";
  var emgCounter = 0;
  for (var i = 0; i < contactArr.length; i++) {
    if (contactArr[i].isEmergency == true) {
      emgCounter++;
      var fullName = contactArr[i].name.split(" ");
      var namePart;
      if (fullName.length < 2) {
        namePart = fullName[0][0];
      } else {
        namePart = fullName[0][0] + fullName[fullName.length - 1][0];
      }
      emg += ` <div
        class="d-flex justify-content-between align-items-center bg-body-tertiary rounded-4 p-3"
      >
        <div class="d-flex align-items-center gap-3">
          <div
            class="bg-success text-white fw-bold fs-6 rounded-4 d-flex justify-content-center align-items-center"
            style="width: 45px; height: 45px"
          >
            ${namePart}
          </div>

          <div>
            <p class="fw-bold m-0 text-black">${contactArr[i].name}</p>
            <p class="m-0">${contactArr[i].phone}</p>
          </div>
        </div>

        <button class="btn btn-success-subtle text-success rounded-3">
          <i class="fa-solid fa-phone"></i>
        </button>
      </div>`;
    }
  }
  emergencyBody.innerHTML = emg;
  totalEmg.innerHTML = emgCounter;
}
function displayFavorites() {
  var fav = "";
  var favCounter = 0;
  for (var i = 0; i < contactArr.length; i++) {
    if (contactArr[i].isFavorite == true) {
      favCounter++;
      var fullName = contactArr[i].name.split(" ");
      var namePart;
      if (fullName.length < 2) {
        namePart = fullName[0][0];
      } else {
        namePart = fullName[0][0] + fullName[fullName.length - 1][0];
      }
      fav += `<div
                class="d-flex justify-content-between align-items-center bg-body-tertiary rounded-4 p-3"
              >
                <div class="d-flex align-items-center gap-3">
                  <div
                    class="bg-success text-white fw-bold fs-6 rounded-4 d-flex justify-content-center align-items-center"
                    style="width: 45px; height: 45px"
                  >
                    ${namePart}
                  </div>

                  <div>
                    <p class="fw-bold m-0 text-black">${contactArr[i].name}</p>
                    <p class="m-0">${contactArr[i].phone}</p>
                  </div>
                </div>

                <button class="btn btn-success-subtle text-success rounded-3">
                  <i class="fa-solid fa-phone"></i>
                </button>
              </div>`;
    }
  }
  favBody.innerHTML = fav;
  totalFav.innerHTML = favCounter;
}
function updateContact(index) {
  currentIndex = index;
  nameInput.value = contactArr[index].name;
  phoneInput.value = contactArr[index].phone;
  emailInput.value = contactArr[index].email;
  addressInput.value = contactArr[index].address;
  groupInput.value = contactArr[index].group;
  favoriteInput.checked = contactArr[index].isFavorite;
  emergencyInput.checked = contactArr[index].isEmergency;
  addBtn.innerHTML = "Save Updates!!";
  addBtn.onclick = saveUpdates;
  var modal = new bootstrap.Modal(document.getElementById("exampleModal"));
  modal.show();
}
function saveUpdates() {
  contactArr[currentIndex].name = nameInput.value;
  contactArr[currentIndex].phone = phoneInput.value;
  contactArr[currentIndex].email = emailInput.value;
  contactArr[currentIndex].address = addressInput.value;
  contactArr[currentIndex].group = groupInput.value;
  contactArr[currentIndex].isFavorite = favoriteInput.checked;
  contactArr[currentIndex].isEmergency = emergencyInput.checked;
  localStorage.setItem("contactArr", JSON.stringify(contactArr));

  displayContacts();
  displayFavorites();
  displayEmergrncy();
  resetForm();
  addBtn.innerHTML = "Save Contact";
  addBtn.onclick = addContact;
  var modal = bootstrap.Modal.getInstance(
    document.getElementById("exampleModal"),
  );
  modal.hide();
}
function resetForm() {
  nameInput.value = "";
  phoneInput.value = "";
  emailInput.value = "";
  addressInput.value = "";
  groupInput.value = "";
  favoriteInput.checked = false;
  emergencyInput.checked = false;
}
function deleteContact(index) {
  Swal.fire({
    title: "Delete Contact?",
    text: "Are you sure that you want to delete ${contactArr[index].name}? this acyion cannot be undone",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#f53939",
    cancelButtonColor: "rgb(136, 134, 134)",
    confirmButtonText: "Yes, delete it!",
  }).then((result) => {
    if (result.isConfirmed) {
      contactArr.splice(index, 1);
      localStorage.setItem("contactArr", JSON.stringify(contactArr));

      displayContacts();
      displayFavorites();
      displayEmergrncy();
      Swal.fire({
        title: "Deleted!",
        text: "Your file has been deleted.",
        icon: "success",
      });
    }
  });
}
// auto Success alert
function addContactSuccessAlert() {
  Swal.fire({
    position: "center-center",
    icon: "success",
    title: "Added!",
    text: "Contact has been added successfully .",
    showConfirmButton: false,
    timer: 1500,
  });
}
// Error alert (Validation)
function showError(title, text) {
  Swal.fire({
    icon: "error",
    title: title,
    text: text,
    confirmButtonText: "OK",
  });
}
