function ContactCard({ contact, onDelete }) {
  return (
    <div className="bg-white rounded-xl shadow p-5 hover:shadow-lg transition">
      <h2 className="text-xl font-bold">{contact.name}</h2>

      <p className="text-gray-600 mt-2">
        📧 {contact.email}
      </p>

      <p className="text-gray-600">
        📞 {contact.phone}
      </p>

      <button
        onClick={() => onDelete(contact.id)}
        className="mt-4 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
      >
        Delete
      </button>
    </div>
  );
}

export default ContactCard;