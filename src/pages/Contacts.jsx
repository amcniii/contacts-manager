import { useState } from "react";
import Navbar from "../components/Navbar";
import ContactCard from "../components/ContactCard";

function Contacts() {

  const [contacts, setContacts] = useState([
    {
      id: 1,
      name: "Carla",
      email: "carla@email.com",
      phone: "9876543210",
    },
  ]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  function addContact(e) {

    e.preventDefault();

    if (!name || !email || !phone) return;

    const newContact = {
      id: Date.now(),
      name,
      email,
      phone,
    };

    setContacts([...contacts, newContact]);

    setName("");
    setEmail("");
    setPhone("");
  }

  function deleteContact(id) {
    setContacts(
      contacts.filter(contact => contact.id !== id)
    );
  }

  return (
    <>
      <Navbar />

      <div className="max-w-6xl mx-auto p-8">

        <h1 className="text-4xl font-bold mb-8">
          Contacts
        </h1>

        <form
          onSubmit={addContact}
          className="bg-white shadow rounded-xl p-6 mb-8"
        >

          <h2 className="text-2xl font-bold mb-4">
            Add Contact
          </h2>

          <div className="grid md:grid-cols-3 gap-4">

            <input
              type="text"
              placeholder="Name"
              className="border p-3 rounded"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <input
              type="email"
              placeholder="Email"
              className="border p-3 rounded"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              type="text"
              placeholder="Phone"
              className="border p-3 rounded"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />

          </div>

          <button
            className="mt-5 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg"
          >
            Add Contact
          </button>

        </form>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          {contacts.map(contact => (
            <ContactCard
              key={contact.id}
              contact={contact}
              onDelete={deleteContact}
            />
          ))}

        </div>

      </div>
    </>
  );
}

export default Contacts;