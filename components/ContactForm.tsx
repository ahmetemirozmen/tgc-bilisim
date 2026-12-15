export default function ContactForm() {
  return (
    <form className="space-y-5">
      <div>
        <label htmlFor="name" className="block font-medium">Adınız Soyadınız</label>
        <input id="name" name="name" type="text" className="mt-2 w-full border border-gray-300 rounded-lg px-4 py-2" />
      </div>

      <div>
        <label htmlFor="company" className="block font-medium">Şirket</label>
        <input id="company" name="company" type="text" className="mt-2 w-full border border-gray-300 rounded-lg px-4 py-2" />
      </div>

      <div>
        <label htmlFor="email" className="block font-medium">E-posta</label>
        <input id="email" name="email" type="email" className="mt-2 w-full border border-gray-300 rounded-lg px-4 py-2" />
      </div>

      <div>
        <label htmlFor="message" className="block font-medium">Mesajınız</label>
        <textarea id="message" name="message" rows={5} className="mt-2 w-full border border-gray-300 rounded-lg px-4 py-2" />
      </div>

      <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700">
        Gönder
      </button>
    </form>
  );
}