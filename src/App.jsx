import React, { useState, useEffect, useMemo } from 'react';
import { BookOpen, Star } from 'lucide-react';

// Sabit kitap listesi
const INITIAL_BOOKS = [
  { id: 1, baslik: 'React\'e Giriş', yazar: 'D. Usta', kategori: 'Web' },
  { id: 2, baslik: 'İleri JavaScript', yazar: 'S. Kılıç', kategori: 'Web' },
  { id: 3, baslik: 'Veri Yapıları', yazar: 'A. Demir', kategori: 'CS' },
  { id: 4, baslik: 'Algoritmalar', yazar: 'E. Kaya', kategori: 'CS' },
  { id: 5, baslik: 'UI/UX Temelleri', yazar: 'N. Akın', kategori: 'Tasarım' },
  { id: 6, baslik: 'Felsefeye Başlangıç', yazar: 'Z. Soylu', kategori: 'Felsefe' },
  { id: 7, baslik: 'Gelişmiş CSS Teknikleri', yazar: 'H. Can', kategori: 'Web' },
];

// Tüm benzersiz kategorileri al
const allCategories = ['Tümü', ...new Set(INITIAL_BOOKS.map(b => b.kategori))];

// -------------------------------------------------------------------------
// 1. KategoriFiltre Bileşeni
// -------------------------------------------------------------------------

const KategoriFiltre = ({ kategori, setKategori, kategoriler }) => (
  <select
    value={kategori}
    onChange={(e) => setKategori(e.target.value)}
    className="kategori-select"
  >
    {kategoriler.map(cat => (
      <option key={cat} value={cat}>
        {cat === 'Tümü' ? 'Tümü' : cat}
      </option>
    ))}
  </select>
);

// -------------------------------------------------------------------------
// 2. AramaCubugu Bileşeni
// -------------------------------------------------------------------------

const AramaCubugu = ({ aramaMetni, setAramaMetni }) => (
  <div className="arama-cubugu-container">
    <input
      type="text"
      placeholder="Başlık veya yazar ara..."
      value={aramaMetni}
      onChange={(e) => setAramaMetni(e.target.value)}
      className="arama-input"
    />
    
  </div>
);

// -------------------------------------------------------------------------
// 3. KitapKartı Bileşeni
// Prop Destructuring Kullanımı Zorunludur
// -------------------------------------------------------------------------

const KitapKartı = ({ baslik, yazar, kategori, id, favorideMi, onFavoriToggle }) => {
  const isFavorite = favorideMi.includes(id);

  const buttonClass = isFavorite 
    ? "favori-cikar-btn" 
    : "favori-ekle-btn";

  const buttonText = isFavorite ? '★ Favoride' : '☆ Favori Ekle';

  return (
    <div className="kitap-kartı">
      <div className="kitap-bilgi">
        <p className="kitap-baslik">{baslik}</p>
        <p className="kitap-yazar-kategori">
          {yazar} - <span className="kitap-kategori">{kategori}</span>
        </p>
      </div>
      <button
        onClick={() => onFavoriToggle(id)}
        className={`kitap-favori-btn ${buttonClass}`}
      >
        
        {buttonText}
      </button>
    </div>
  );
};

// -------------------------------------------------------------------------
// 4. KitapListe Bileşeni
// -------------------------------------------------------------------------

const KitapListe = ({ kitaplar, favoriler, onFavoriToggle }) => {
  if (kitaplar.length === 0) {
    return (
      <div className="kitap-liste-bos">
        <p className="kitap-liste-bos-mesaj">Filtreye uyan kitap bulunamadı.</p>
        <p className="kitap-liste-bos-alt-mesaj">Lütfen arama metnini veya kategoriyi kontrol edin.</p>
      </div>
    );
  }

  return (
    <div className="kitap-liste-container">
      {kitaplar.map(kitap => (
        <KitapKartı
          key={kitap.id}
          id={kitap.id}
          baslik={kitap.baslik}
          yazar={kitap.yazar}
          kategori={kitap.kategori}
          favorideMi={favoriler}
          onFavoriToggle={onFavoriToggle}
        />
      ))}
    </div>
  );
};

// -------------------------------------------------------------------------
// 5. FavoriPaneli Bileşeni
// -------------------------------------------------------------------------

const FavoriPaneli = ({ favoriKitaplar, onFavoriToggle }) => {
  const count = favoriKitaplar.length;

  return (
    <div className="favori-panel">
      <h3 className="favori-panel-baslik">
        Favoriler ({count})
      </h3>
      
      {count === 0 ? (
        <p className="favori-panel-bos">Henüz favorilere eklenmiş kitap yok.</p>
      ) : (
        <ul className="favori-liste">
          {favoriKitaplar.map(kitap => (
            <li key={kitap.id} className="favori-liste-item">
              <span className="favori-kitap-baslik">{kitap.baslik}</span>
              <button
                onClick={() => onFavoriToggle(kitap.id)}
                className="favori-kaldir-btn"
              >
                Kaldır
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

// -------------------------------------------------------------------------
// 6. App Bileşeni (Ana Bileşen)
// Durum yönetimi ve Filtreleme
// -------------------------------------------------------------------------

const LOCAL_STORAGE_KEY_FAVORITES = 'mini_kitaplik_favoriler';
const LOCAL_STORAGE_KEY_SEARCH = 'mini_kitaplik_arama';

function App() {
  // Durumların Yerel Depolamadan Başlatılması
  const [aramaMetni, setAramaMetni] = useState(() => {
    return localStorage.getItem(LOCAL_STORAGE_KEY_SEARCH) || '';
  });
  
  const [kategori, setKategori] = useState('Tümü');
  
  const [favoriler, setFavoriler] = useState(() => {
    const storedFavorites = localStorage.getItem(LOCAL_STORAGE_KEY_FAVORITES);
    return storedFavorites ? JSON.parse(storedFavorites) : [];
  });

  // Kalıcılık (Persistence) için useEffect
  useEffect(() => {
    // Favorileri kaydet
    localStorage.setItem(LOCAL_STORAGE_KEY_FAVORITES, JSON.stringify(favoriler));
  }, [favoriler]);

  useEffect(() => {
    // Arama metnini kaydet
    localStorage.setItem(LOCAL_STORAGE_KEY_SEARCH, aramaMetni);
  }, [aramaMetni]);

  // Favori Ekleme/Çıkarma İşlevi
  const handleFavoriToggle = (kitapId) => {
    setFavoriler(prevFavoriler => {
      if (prevFavoriler.includes(kitapId)) {
        // Çıkar
        return prevFavoriler.filter(id => id !== kitapId);
      } else {
        // Ekle
        return [...prevFavoriler, kitapId];
      }
    });
  };

  // Kitapları Filtreleme Mantığı (useMemo ile performans optimizasyonu)
  const filteredBooks = useMemo(() => {
    // 1. Kategoriye Göre Filtreleme
    const categoryFiltered = kategori === 'Tümü'
      ? INITIAL_BOOKS
      : INITIAL_BOOKS.filter(kitap => kitap.kategori === kategori);

    // 2. Arama Metnine Göre Filtreleme (Başlık veya Yazar)
    const lowerCaseArama = aramaMetni.toLowerCase().trim();
    
    if (!lowerCaseArama) {
      return categoryFiltered;
    }

    return categoryFiltered.filter(kitap =>
      kitap.baslik.toLowerCase().includes(lowerCaseArama) ||
      kitap.yazar.toLowerCase().includes(lowerCaseArama)
    );
  }, [aramaMetni, kategori]);

  // Favori ID'lerinden tam kitap nesnelerini bulma
  const favoriKitaplar = useMemo(() => {
    return INITIAL_BOOKS.filter(kitap => favoriler.includes(kitap.id));
  }, [favoriler]);
  
  return (
    <div className="app-container">
      <div className="main-content-wrapper">
        <header className="app-header">
          <h1 className="app-title">Mini Kitaplık</h1>
        </header>

        {/* Filtre ve Arama Alanı */}
        <div className="filtre-arama-alani">
          <AramaCubugu 
            aramaMetni={aramaMetni} 
            setAramaMetni={setAramaMetni} 
          />
          <KategoriFiltre
            kategori={kategori}
            setKategori={setKategori}
            kategoriler={allCategories}
          />
        </div>

        {/* Ana İçerik: Kitap Listesi ve Favori Paneli */}
        <div className="ana-icerik">
          
          {/* Kitap Listesi (Sol Taraf) */}
          <div className="kitap-liste-sol">
            <h2 className="kitap-liste-baslik">Kitap Listesi ({filteredBooks.length})</h2>
            <KitapListe
              kitaplar={filteredBooks}
              favoriler={favoriler}
              onFavoriToggle={handleFavoriToggle}
            />
          </div>

          {/* Favori Paneli (Sağ Taraf) */}
          <FavoriPaneli
            favoriKitaplar={favoriKitaplar}
            onFavoriToggle={handleFavoriToggle}
          />

        </div>
      </div>
    </div>
  );
}

export default App;
