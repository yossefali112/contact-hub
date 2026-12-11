var fullName = document.getElementById("fullName");
var phoneNumber = document.getElementById("phoneNumber");
var emailAddress = document.getElementById("emailAddress");
var address = document.getElementById("address");
var group = document.getElementById("group");
var notes = document.getElementById("notes");
var isFavorite = document.getElementById("isFavorite");
var isEmergency = document.getElementById("isEmergency");
var saveContactBtn = document.getElementById("saveContactBtn");
var updateContactBtn = document.getElementById("updateContactBtn");
var rowData = document.getElementById("rowData");
var searchInput = document.getElementById("searchInput");
var totalContacts = document.getElementById("totalContacts");
var favoritesCount = document.getElementById("favoritesCount");
var emergencyCount = document.getElementById("emergencyCount");
var contactsCount = document.getElementById("contactsCount");
var favoritesList = document.getElementById("favoritesList");
var emergencyList = document.getElementById("emergencyList");

var contacts = [];
var editingId = null;

if (localStorage.getItem("contacts") !== null) {
  contacts = JSON.parse(localStorage.getItem("contacts"));
}

// Make sure every saved contact has an id
for (var k = 0; k < contacts.length; k++) {
  if (contacts[k].id === undefined || contacts[k].id === null) {
    contacts[k].id = Date.now() + k;
  }
}

function saveToStorage() {
  localStorage.setItem("contacts", JSON.stringify(contacts));
}

function clearForm() {
  fullName.value = "";
  phoneNumber.value = "";
  emailAddress.value = "";
  address.value = "";
  group.value = "";
  notes.value = "";
  isFavorite.checked = false;
  isEmergency.checked = false;
}

function closeModal() {
  saveContactBtn.classList.remove("d-none");
  updateContactBtn.classList.add("d-none");
  editingId = null;
  var modal = bootstrap.Modal.getInstance(document.getElementById("addContactModal"));
  if (modal !== null) {
    modal.hide();
  }
}

function checkForm() {
  if (fullName.value.trim() === "") {
    fullName.setCustomValidity("Enter the contact name");
  } else {
    fullName.setCustomValidity("");
  }

  if (phoneNumber.value.trim() === "") {
    phoneNumber.setCustomValidity("Enter the phone number");
  } else {
    phoneNumber.setCustomValidity("");
  }

  return document.getElementById("contactForm").reportValidity();
}

function addContact() {
  if (checkForm() === false) {
    return;
  }

  var contact = {
    id: Date.now(),
    name: fullName.value,
    phone: phoneNumber.value,
    email: emailAddress.value,
    address: address.value,
    group: group.value,
    notes: notes.value,
    favorite: isFavorite.checked,
    emergency: isEmergency.checked
  };

  contacts.push(contact);
  saveToStorage();
  displayAll();
  clearForm();
  closeModal();
}

function editContact(id) {
  for (var i = 0; i < contacts.length; i++) {
    if (String(contacts[i].id) === String(id)) {
      fullName.value = contacts[i].name;
      phoneNumber.value = contacts[i].phone;
      emailAddress.value = contacts[i].email;
      address.value = contacts[i].address;
      group.value = contacts[i].group;
      notes.value = contacts[i].notes;
      isFavorite.checked = contacts[i].favorite;
      isEmergency.checked = contacts[i].emergency;
    }
  }

  editingId = id;
  saveContactBtn.classList.add("d-none");
  updateContactBtn.classList.remove("d-none");

  var modal = bootstrap.Modal.getInstance(document.getElementById("addContactModal"));
  if (modal === null) {
    modal = new bootstrap.Modal(document.getElementById("addContactModal"));
  }
  modal.show();
}

function updateContact() {
  if (checkForm() === false) {
    return;
  }

  for (var i = 0; i < contacts.length; i++) {
    if (String(contacts[i].id) === String(editingId)) {
      contacts[i].name = fullName.value;
      contacts[i].phone = phoneNumber.value;
      contacts[i].email = emailAddress.value;
      contacts[i].address = address.value;
      contacts[i].group = group.value;
      contacts[i].notes = notes.value;
      contacts[i].favorite = isFavorite.checked;
      contacts[i].emergency = isEmergency.checked;
    }
  }

  saveToStorage();
  displayAll();
  clearForm();
  closeModal();
}

function toggleFavorite(id) {
  for (var i = 0; i < contacts.length; i++) {
    if (String(contacts[i].id) === String(id)) {
      if (contacts[i].favorite === true) {
        contacts[i].favorite = false;
      } else {
        contacts[i].favorite = true;
      }
    }
  }

  saveToStorage();
  displayAll();
}

function deleteContact(id) {
  if (confirm("متأكد؟ الكونتاكت هيتمسح خالص") === false) {
    return;
  }

  var newContacts = [];
  for (var i = 0; i < contacts.length; i++) {
    if (String(contacts[i].id) !== String(id)) {
      newContacts.push(contacts[i]);
    }
  }
  contacts = newContacts;
  saveToStorage();
  displayAll();
}

function initials(name) {
  var parts = name.split(" ");
  var text = "";
  if (parts[0] !== undefined) {
    text = parts[0].charAt(0);
  }
  if (parts[1] !== undefined) {
    text = text + parts[1].charAt(0);
  }
  return text.toUpperCase();
}

function updateStats() {
  var favs = 0;
  var emgs = 0;

  for (var i = 0; i < contacts.length; i++) {
    if (contacts[i].favorite === true) {
      favs = favs + 1;
    }
    if (contacts[i].emergency === true) {
      emgs = emgs + 1;
    }
  }

  totalContacts.textContent = contacts.length;
  contactsCount.textContent = contacts.length;
  favoritesCount.textContent = favs;
  emergencyCount.textContent = emgs;
}

function sidebarCard(contact) {
  return '<div class="sidebar-contact-card">' +
    '<div class="sidebar-contact-avatar" style="background:#3b82f6">' + initials(contact.name) + '</div>' +
    '<div class="sidebar-contact-info"><h5>' + contact.name + '</h5><p>' + contact.phone + '</p></div>' +
    '<a href="tel:' + contact.phone + '" class="sidebar-call-btn"><i class="fas fa-phone"></i></a>' +
    '</div>';
}

function displaySidebar() {
  var favBox = "";
  var emgBox = "";

  for (var i = 0; i < contacts.length; i++) {
    if (contacts[i].favorite === true) {
      favBox += sidebarCard(contacts[i]);
    }
    if (contacts[i].emergency === true) {
      emgBox += sidebarCard(contacts[i]);
    }
  }

  if (favBox === "") {
    favBox = '<p style="color:#94a3b8; font-size:14px;">مفيش كونتاكت في الفيفوريت</p>';
  }
  if (emgBox === "") {
    emgBox = '<p style="color:#94a3b8; font-size:14px;">مفيش كونتاكت في الإميرجنسي</p>';
  }

  favoritesList.innerHTML = favBox;
  emergencyList.innerHTML = emgBox;
}

function displayContacts() {
  var term = searchInput.value.toLowerCase();
  var box = "";

  for (var i = 0; i < contacts.length; i++) {
    var nameMatch = contacts[i].name.toLowerCase().indexOf(term) !== -1;
    var phoneMatch = contacts[i].phone.indexOf(term) !== -1;

    if (term !== "" && nameMatch === false && phoneMatch === false) {
      continue;
    }

    var starClass = "far fa-star";
    if (contacts[i].favorite === true) {
      starClass = "fas fa-star";
    }

    var heart = "";
    if (contacts[i].emergency === true) {
      heart = '<i class="fas fa-heartbeat" style="color:#ef4444; margin-left:8px;"></i>';
    }

    box += '<div class="col-md-6"><div class="contact-card">' +
      '<div class="contact-header"><div class="contact-avatar bg-primary">' + contacts[i].name.charAt(0).toUpperCase() + '</div>' +
      '<div class="contact-info"><h4>' + contacts[i].name + heart + '</h4></div></div>' +
      '<div class="contact-details">' +
      '<div class="contact-detail phone"><i class="fas fa-phone"></i><span>' + contacts[i].phone + '</span></div>' +
      '<div class="contact-detail email"><i class="fas fa-envelope"></i><span>' + contacts[i].email + '</span></div>' +
      '<div class="contact-detail address"><i class="fas fa-map-marker-alt"></i><span>' + contacts[i].address + '</span></div>' +
      '</div>' +
      '<div style="display:flex; gap:8px; margin-top:12px;">' +
      '<a href="tel:' + contacts[i].phone + '" class="btn btn-sm btn-primary"><i class="fas fa-phone"></i></a>' +
      '<a href="mailto:' + contacts[i].email + '" class="btn btn-sm btn-primary"><i class="fas fa-envelope"></i></a>' +
      '<button onclick="toggleFavorite(' + contacts[i].id + ')" class="btn btn-sm btn-warning"><i class="' + starClass + '"></i></button>' +
      '<button onclick="toggleEmergency(' + contacts[i].id + ')" class="btn btn-sm btn-danger"><i class="fas fa-heartbeat"></i></button>' +
      '<button onclick="editContact(' + contacts[i].id + ')" class="btn btn-sm btn-info"><i class="fas fa-pen"></i></button>' +
      '<button onclick="deleteContact(' + contacts[i].id + ')" class="btn btn-sm btn-danger"><i class="fas fa-trash"></i></button>' +
      '</div>' +
      '</div></div>';
  }

  if (box === "") {
    box = '<p class="alert alert-danger text-center">No contacts found</p>';
  }

  rowData.innerHTML = box;
}
function displayAll() {
  updateStats();
  displayContacts();
  displaySidebar();
}

// saveContactBtn.addEventListener("click", addContact);
// updateContactBtn.addEventListener("click", updateContact);
// searchInput.addEventListener("input", displayContacts);

displayAll();

function toggleEmergency(id) {
  for (var i = 0; i < contacts.length; i++) {
    if (String(contacts[i].id) === String(id)) {
      if (contacts[i].emergency === true) {
        contacts[i].emergency = false;
      } else {
        contacts[i].emergency = true;
      }
    }
  }
  saveToStorage();
  displayAll();
}




