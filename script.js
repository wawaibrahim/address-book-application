
// Store contacts in an array
let contacts = [];

// Generate a unique ID
let nextId = 1;

// Get HTML elements
const contactForm = document.getElementById("contactForm");
const contactList = document.getElementById("contactList");
const searchInput = document.getElementById("searchInput");

// ADD CONTACT
contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const contact = {
        id: nextId++,
        name: document.getElementById("name").value.trim(),
        phone: document.getElementById("phone").value.trim(),
        email: document.getElementById("email").value.trim(),
        address: {
            street: document.getElementById("street").value.trim(),
            state: document.getElementById("state").value.trim(),
            postcode: document.getElementById("postcode").value.trim()
        },
        description: document.getElementById("description").value.trim()
    };

    contacts.push(contact);

    contactForm.reset();

    displayContacts(contacts);
});

// VIEW CONTACTS
function displayContacts(contactArray) {
    contactList.replaceChildren();

    if (contactArray.length === 0) {
        const message = document.createElement("p");
        message.className = "empty-message";
        message.textContent = "No contacts found.";
        contactList.appendChild(message);
        return;
    }

    contactArray.forEach(function(contact) {
        const card = document.createElement("div");
        card.className = "contact-card";

        const name = document.createElement("h3");
        name.textContent = contact.name;

        const details = document.createElement("p");
        details.textContent = "Phone: " + contact.phone;

        const email = document.createElement("p");
        email.textContent = "Email: " + contact.email;

        const address = document.createElement("p");
        address.textContent =
            "Address: " + contact.address.street + ", " +
            contact.address.state + " " +
            contact.address.postcode;

        const description = document.createElement("p");
        description.textContent =
            "Description: " + (contact.description || "N/A");

        const id = document.createElement("p");
        id.textContent = "ID: " + contact.id;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function() {
            deleteContact(contact.id);
        });

        card.append(
            name,
            id,
            details,
            email,
            address,
            description,
            deleteButton
        );

        contactList.appendChild(card);
    });
}

// SEARCH CONTACT BY NAME
searchInput.addEventListener("input", function() {
    const keyword = searchInput.value.toLowerCase().trim();

    const results = contacts.filter(function(contact) {
        return contact.name.toLowerCase().includes(keyword);
    });

    displayContacts(results);
});

// DELETE CONTACT USING ID
function deleteContact(id) {
    contacts = contacts.filter(function(contact) {
        return contact.id !== id;
    });

    displayContacts(
        contacts.filter(function(contact) {
            return contact.name.toLowerCase().includes(
                searchInput.value.toLowerCase().trim()
            );
        })
    );
}

// Display initial contact list
displayContacts(contacts);
