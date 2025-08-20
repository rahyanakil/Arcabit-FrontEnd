function Footer() {
  return (
    <footer className="pl-32 bg-[#0c0d0f] text-white">
      <div className="mx-auto max-w-8xl px-6 py-14 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-4">
          <div>
            <h3 className="space-y-2 text-sm font-semibold tracking-wide text-white/70 mb-4">PRODUCT</h3>
            <ul className="space-y-2 text-sm font-semibold tracking-wide text-white/70">
              <li>HOME SECURITY</li>
              <li>INTERNET SECURITY</li>
              <li>ENDPOINT SECURITY</li>
              <li>BEZPIECZNA SZKOŁA</li>
              <li>OCHRONA SERWERA</li>
              <li>WERSJE OEM</li>
              <li>ANDROID ANTIVIRUS</li>
            </ul>
          </div>
          <div>
            <h3 className="space-y-2 text-sm font-semibold tracking-wide text-white/70 mb-4">MENU</h3>
            <ul className="space-y-2 text-sm font-semibold tracking-wide text-white/70">
              <li>WSPARCIE</li>
              <li>KONTAKT</li>
              <li>KARIERA</li>
              <li>BLOG</li>
              <li>PARTNERZY</li>
              <li>PORÓWNANIE PRODUKTÓW</li>
              <li>POLITYKA PRYWATNOŚCI</li>
            </ul>
          </div>
          <div className="md:col-span-2">
            <h3 className="mb-4 text-sm font-semibold tracking-wide text-white/70">KONTAKT</h3>
            <div className="space-y-2 text-sm text-white/90">
              <p>Arcabit Sp. z o.o.</p>
              <p>05-082 Blizne Łaszczyńskiego,<br/>ul. Graniczna 50 Warszawa/Bemowo</p>
              <p>tel. (22) 532 69 00<br/>fax (22) 201 21 62</p>
            </div>
          </div>
        </div>
      </div>
      <div className="  border-t-4 border-white/10 py-4 text-start text-xs text-white/60">© 2025 Arcabit.</div>
    </footer>
  );
}

export default Footer;