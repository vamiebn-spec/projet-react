
function App() {
  return (
    <div className="min-h-screen bg-gray-50">

      {/* NAVBAR */}
      <nav className="bg-white shadow-md px-8 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-purple-700">
          ShopStyle
        </h1>

        <div className="flex gap-8 text-gray-600 font-medium">
          <a href="#" className="hover:text-purple-700">Accueil</a>
          <a href="#services" className="hover:text-purple-700">Services</a>
          <a href="#contact" className="hover:text-purple-700">Contact</a>
        </div>
      </nav>

      {/* SECTION PRINCIPALE */}
      <section className="bg-purple-700 text-white text-center py-24 px-6">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          Bienvenue chez ShopStyle
        </h2>

        <p className="text-lg text-purple-100 max-w-2xl mx-auto mb-8">
          Découvrez une nouvelle expérience d'achat.
          Retrouvez des produits de qualité aux meilleurs prix.
        </p>

        <button className="bg-white text-purple-700 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition">
          Découvrir nos produits
        </button>
      </section>

      {/* SECTION CARTES */}
      <section id="services" className="py-20 px-8">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
          Pourquoi choisir ShopStyle ?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">

          {/* CARTE 1 */}
          <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition">
            <div className="text-4xl mb-4">🛍️</div>
            <h3 className="text-xl font-bold mb-3 text-gray-800">
              Produits de qualité
            </h3>
            <p className="text-gray-600">
              Nous proposons une sélection de produits
              de qualité pour répondre à vos besoins.
            </p>
          </div>

          {/* CARTE 2 */}
          <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition">
            <div className="text-4xl mb-4">🚚</div>
            <h3 className="text-xl font-bold mb-3 text-gray-800">
              Livraison rapide
            </h3>
            <p className="text-gray-600">
              Recevez vos commandes rapidement et
              profitez d'un service de livraison fiable.
            </p>
          </div>

          {/* CARTE 3 */}
          <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition">
            <div className="text-4xl mb-4">💳</div>
            <h3 className="text-xl font-bold mb-3 text-gray-800">
              Paiement sécurisé
            </h3>
            <p className="text-gray-600">
              Effectuez vos achats en toute tranquillité
              grâce à nos solutions de paiement.
            </p>
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer id="contact" className="bg-gray-900 text-white text-center py-8">
        <h3 className="text-xl font-bold mb-2">ShopStyle</h3>

        <p className="text-gray-400">
          Votre satisfaction, notre priorité.
        </p>

        <p className="text-gray-500 text-sm mt-4">
          © 2026 ShopStyle. Tous droits réservés.
        </p>
      </footer>

    </div>
  );
}

export default App;
