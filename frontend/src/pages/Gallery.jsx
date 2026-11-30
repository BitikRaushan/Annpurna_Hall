import { useEffect, useState } from "react";
import api from "../api/client";
import { DEFAULT_GALLERY_IMAGES } from "../data/defaults";
import SEOHead from "../components/SEOHead";
import Lightbox from "../components/Lightbox";

const CATEGORIES = [
  "All",
  "Wedding",
  "Birthday",
  "Anniversary",
  "Decoration",
  "Catering",
  "Corporate Events"
];

export default function Gallery() {
  const [images, setImages] = useState(DEFAULT_GALLERY_IMAGES);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const res = await api.get("/gallery");
        if (Array.isArray(res.data) && res.data.length > 0) {
          setImages(res.data);
        }
      } catch {
        // Fallback to sample gallery images
      }
    };
    fetchGallery();
  }, []);

  const filtered =
    selectedCategory === "All"
      ? images
      : images.filter(
          (img) =>
            img.category?.toLowerCase() === selectedCategory.toLowerCase()
        );

  const handlePrev = () => {
    setLightboxIndex((prev) =>
      prev === 0 ? filtered.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setLightboxIndex((prev) =>
      prev === filtered.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <div className="bg-ivory min-h-screen">
      <SEOHead
        title="Photo Gallery"
        description="Browse wedding stage decor, birthday party setups, vegetarian catering, and banquet hall photographs for Annapurna Hall."
        path="/gallery"
      />

      <section className="bg-burgundy text-cream py-14 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs uppercase tracking-[0.2em] text-gold font-semibold">
            Visual Showcase
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-bold mt-2">
            Event &amp; Venue Gallery
          </h1>
          <p className="mt-4 text-sm sm:text-base text-cream/85">
            Explore venue setups across weddings, birthdays, anniversaries, catering, decoration, and corporate events.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 mb-10">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedCategory === cat
                    ? "bg-burgundy text-gold border border-gold"
                    : "bg-white text-brown border border-gold/30 hover:border-gold"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-2xl gold-border-frame">
              <p className="text-brown-muted">
                No photographs found in the {selectedCategory} category yet.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((img, index) => (
                <button
                  key={img.id}
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  className="group text-left bg-white rounded-2xl overflow-hidden gold-border-frame focus:outline-none focus:ring-2 focus:ring-gold"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-cream/40">
                    <img
                      src={img.image_url}
                      alt={img.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4">
                    <span className="text-xs font-semibold text-gold-dark uppercase tracking-wider">
                      {img.category}
                    </span>
                    <h2 className="font-display text-base font-bold text-burgundy mt-0.5">
                      {img.title}
                    </h2>
                    {img.caption && (
                      <p className="text-xs text-brown-muted mt-1 line-clamp-2">
                        {img.caption}
                      </p>
                    )}
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      <Lightbox
        images={filtered}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </div>
  );
}
