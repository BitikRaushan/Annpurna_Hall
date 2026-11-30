import { useEffect, useState } from "react";
import {
  LogOut,
  Search,
  Plus,
  Trash2,
  Edit3,
  MessageCircle,
  CheckCircle2,
  AlertCircle
} from "lucide-react";
import api from "../../api/client";
import { useAuth } from "../../context/AuthContext";
import { useSettings } from "../../context/SettingsContext";
import { buildWhatsAppUrl } from "../../utils/whatsapp";
import SEOHead from "../../components/SEOHead";

const ENQUIRY_STATUSES = [
  "New",
  "Contacted",
  "Quotation Sent",
  "Confirmed",
  "Cancelled"
];

const GALLERY_CATEGORIES = [
  "Wedding",
  "Birthday",
  "Anniversary",
  "Decoration",
  "Catering",
  "Corporate Events"
];

const TABS = [
  { id: "enquiries", label: "Booking Enquiries" },
  { id: "services", label: "Services" },
  { id: "packages", label: "Packages" },
  { id: "gallery", label: "Gallery" },
  { id: "testimonials", label: "Testimonials" },
  { id: "settings", label: "Business & Home" }
];

export default function AdminDashboard() {
  const { adminUser, logout } = useAuth();
  const { settings, refreshSettings } = useSettings();
  const [activeTab, setActiveTab] = useState("enquiries");
  const [notice, setNotice] = useState({ type: "", text: "" });

  // Overview & Enquiries
  const [summary, setSummary] = useState({
    total_enquiries: 0,
    new_enquiries: 0,
    confirmed_bookings: 0,
    upcoming_confirmed: 0
  });
  const [enquiries, setEnquiries] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [eventFilter, setEventFilter] = useState("All");

  // Services
  const [services, setServices] = useState([]);
  const [serviceForm, setServiceForm] = useState({
    id: null,
    category: "",
    title: "",
    description: "",
    items: "",
    is_active: true
  });

  // Packages
  const [packages, setPackages] = useState([]);
  const [packageForm, setPackageForm] = useState({
    id: null,
    name: "",
    description: "",
    starting_price: "Contact us for customized pricing",
    included_services: "",
    guest_capacity: "",
    is_active: true
  });

  // Gallery
  const [gallery, setGallery] = useState([]);
  const [galleryForm, setGalleryForm] = useState({
    title: "",
    category: "Wedding",
    image_url: "",
    caption: ""
  });

  // Testimonials
  const [testimonials, setTestimonials] = useState([]);
  const [testimonialForm, setTestimonialForm] = useState({
    author_name: "",
    event_type: "",
    quote: "",
    is_active: true
  });

  // Business Settings
  const [settingsForm, setSettingsForm] = useState(settings);

  const showNotice = (type, text) => {
    setNotice({ type, text });
    setTimeout(() => setNotice({ type: "", text: "" }), 4000);
  };

  const loadAllData = async () => {
    try {
      const [sumRes, enqRes, srvRes, pkgRes, galRes, testRes, setRes] =
        await Promise.all([
          api.get("/enquiries/summary"),
          api.get("/enquiries"),
          api.get("/services"),
          api.get("/packages"),
          api.get("/gallery"),
          api.get("/testimonials?include_inactive=true"),
          api.get("/settings")
        ]);
      setSummary(sumRes.data);
      setEnquiries(enqRes.data);
      setServices(srvRes.data);
      setPackages(pkgRes.data);
      setGallery(galRes.data);
      setTestimonials(testRes.data);
      if (setRes.data) setSettingsForm(setRes.data);
    } catch {
      showNotice("error", "Could not load dashboard data. Please check backend connection.");
    }
  };

  useEffect(() => {
    loadAllData();
  }, []);

  // Enquiry status update
  const handleStatusChange = async (id, status) => {
    try {
      await api.patch(`/enquiries/${id}/status`, { status });
      showNotice("success", "Enquiry status updated.");
      loadAllData();
    } catch {
      showNotice("error", "Failed to update enquiry status.");
    }
  };

  // Service CRUD
  const handleSaveService = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        category: serviceForm.category,
        title: serviceForm.title,
        description: serviceForm.description,
        items: serviceForm.items
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        is_active: serviceForm.is_active
      };
      if (serviceForm.id) {
        await api.put(`/services/${serviceForm.id}`, payload);
        showNotice("success", "Service updated.");
      } else {
        await api.post("/services", payload);
        showNotice("success", "Service added.");
      }
      setServiceForm({
        id: null,
        category: "",
        title: "",
        description: "",
        items: "",
        is_active: true
      });
      loadAllData();
    } catch {
      showNotice("error", "Failed to save service.");
    }
  };

  const handleDeleteService = async (id) => {
    try {
      await api.delete(`/services/${id}`);
      showNotice("success", "Service deleted.");
      loadAllData();
    } catch {
      showNotice("error", "Failed to delete service.");
    }
  };

  // Package CRUD
  const handleSavePackage = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        name: packageForm.name,
        description: packageForm.description,
        starting_price:
          packageForm.starting_price || "Contact us for customized pricing",
        included_services: packageForm.included_services,
        guest_capacity: packageForm.guest_capacity,
        is_active: packageForm.is_active
      };
      if (packageForm.id) {
        await api.put(`/packages/${packageForm.id}`, payload);
        showNotice("success", "Package updated.");
      } else {
        await api.post("/packages", payload);
        showNotice("success", "Package added.");
      }
      setPackageForm({
        id: null,
        name: "",
        description: "",
        starting_price: "Contact us for customized pricing",
        included_services: "",
        guest_capacity: "",
        is_active: true
      });
      loadAllData();
    } catch {
      showNotice("error", "Failed to save package.");
    }
  };

  const handleDeletePackage = async (id) => {
    try {
      await api.delete(`/packages/${id}`);
      showNotice("success", "Package deleted.");
      loadAllData();
    } catch {
      showNotice("error", "Failed to delete package.");
    }
  };

  // Gallery CRUD
  const handleAddGallery = async (e) => {
    e.preventDefault();
    try {
      await api.post("/gallery", galleryForm);
      setGalleryForm({ title: "", category: "Wedding", image_url: "", caption: "" });
      showNotice("success", "Gallery image added.");
      loadAllData();
    } catch {
      showNotice("error", "Failed to add gallery image.");
    }
  };

  const handleDeleteGallery = async (id) => {
    try {
      await api.delete(`/gallery/${id}`);
      showNotice("success", "Gallery image deleted.");
      loadAllData();
    } catch {
      showNotice("error", "Failed to delete gallery image.");
    }
  };

  // Testimonials CRUD
  const handleAddTestimonial = async (e) => {
    e.preventDefault();
    try {
      await api.post("/testimonials", testimonialForm);
      setTestimonialForm({ author_name: "", event_type: "", quote: "", is_active: true });
      showNotice("success", "Testimonial added.");
      loadAllData();
    } catch {
      showNotice("error", "Failed to add testimonial.");
    }
  };

  const handleDeleteTestimonial = async (id) => {
    try {
      await api.delete(`/testimonials/${id}`);
      showNotice("success", "Testimonial removed.");
      loadAllData();
    } catch {
      showNotice("error", "Failed to delete testimonial.");
    }
  };

  // Settings Update
  const handleSaveSettings = async (e) => {
    e.preventDefault();
    try {
      await api.put("/settings", settingsForm);
      await refreshSettings();
      showNotice("success", "Business & homepage settings saved.");
    } catch {
      showNotice("error", "Failed to save settings.");
    }
  };

  const filteredEnquiries = enquiries.filter((item) => {
    const matchesSearch =
      !searchTerm ||
      item.customer_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.phone.includes(searchTerm);
    const matchesStatus = statusFilter === "All" || item.status === statusFilter;
    const matchesEvent = eventFilter === "All" || item.event_type === eventFilter;
    return matchesSearch && matchesStatus && matchesEvent;
  });

  const uniqueEvents = ["All", ...new Set(enquiries.map((e) => e.event_type))];

  return (
    <div className="min-h-screen bg-ivory">
      <SEOHead title="Admin Dashboard" description="Manage Annapurna Hall" path="/admin" />

      {/* Top Bar */}
      <div className="bg-burgundy text-cream border-b border-gold/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div>
            <h1 className="font-display text-xl sm:text-2xl font-bold text-gold">
              Annapurna Hall Admin
            </h1>
            <p className="text-xs text-cream/80">
              Signed in as {adminUser?.username || "Admin"}
            </p>
          </div>
          <button
            type="button"
            onClick={logout}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-burgundy-dark border border-gold/40 text-xs font-semibold text-cream hover:text-gold"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {notice.text && (
          <div
            className={`p-4 rounded-xl text-sm flex items-center gap-2 border ${
              notice.type === "success"
                ? "bg-green-50 border-green-200 text-green-800"
                : "bg-red-50 border-red-200 text-red-800"
            }`}
          >
            {notice.type === "success" ? (
              <CheckCircle2 className="w-4 h-4 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 shrink-0" />
            )}
            <span>{notice.text}</span>
          </div>
        )}

        {/* Overview Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "Total Enquiries", value: summary.total_enquiries },
            { label: "New Enquiries", value: summary.new_enquiries },
            { label: "Confirmed Bookings", value: summary.confirmed_bookings },
            { label: "Upcoming Confirmed", value: summary.upcoming_confirmed }
          ].map((stat, idx) => (
            <div key={idx} className="bg-white rounded-2xl p-5 gold-border-frame">
              <div className="text-xs uppercase tracking-wider text-brown-muted font-semibold">
                {stat.label}
              </div>
              <div className="font-display text-3xl font-bold text-burgundy mt-1">
                {stat.value}
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-gold/30 pb-3">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors ${
                activeTab === tab.id
                  ? "bg-burgundy text-gold"
                  : "bg-white text-brown border border-gold/30 hover:border-gold"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* TAB 1: ENQUIRIES */}
        {activeTab === "enquiries" && (
          <div className="space-y-4">
            <div className="bg-white rounded-2xl p-4 gold-border-frame grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="relative">
                <Search className="w-4 h-4 text-brown-muted absolute left-3 top-3" />
                <input
                  type="text"
                  placeholder="Search name or phone..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 rounded-xl border border-gold/30 text-sm bg-ivory"
                />
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-2 rounded-xl border border-gold/30 text-sm bg-ivory"
              >
                <option value="All">All Statuses</option>
                {ENQUIRY_STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
              <select
                value={eventFilter}
                onChange={(e) => setEventFilter(e.target.value)}
                className="px-3 py-2 rounded-xl border border-gold/30 text-sm bg-ivory"
              >
                {uniqueEvents.map((ev) => (
                  <option key={ev} value={ev}>
                    {ev === "All" ? "All Event Types" : ev}
                  </option>
                ))}
              </select>
            </div>

            {filteredEnquiries.length === 0 ? (
              <div className="bg-white rounded-2xl p-10 text-center gold-border-frame text-brown-muted text-sm">
                No matching booking enquiries found.
              </div>
            ) : (
              <div className="space-y-3">
                {filteredEnquiries.map((enq) => (
                  <div
                    key={enq.id}
                    className="bg-white rounded-2xl p-5 gold-border-frame flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-display text-lg font-bold text-burgundy">
                          {enq.customer_name}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full bg-cream text-burgundy text-xs font-semibold">
                          {enq.event_type}
                        </span>
                      </div>
                      <div className="text-sm text-brown">
                        Phone: <span className="font-semibold">{enq.phone}</span> · Event Date:{" "}
                        <span className="font-semibold">{enq.event_date}</span> · Guests:{" "}
                        <span className="font-semibold">{enq.guest_count}</span>
                      </div>
                      <div className="text-xs text-brown-muted">
                        Catering: {enq.catering_required ? "Yes" : "No"} · Decoration:{" "}
                        {enq.decoration_required ? "Yes" : "No"}
                        {enq.preferred_services ? ` · Notes: ${enq.preferred_services}` : ""}
                      </div>
                      {enq.message && (
                        <p className="text-xs text-brown bg-ivory p-2 rounded-lg border border-gold/20 mt-1">
                          {enq.message}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <select
                        value={enq.status}
                        onChange={(e) => handleStatusChange(enq.id, e.target.value)}
                        className="px-3 py-2 rounded-xl border border-gold/40 bg-ivory text-sm font-medium"
                      >
                        {ENQUIRY_STATUSES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                      <a
                        href={buildWhatsAppUrl(
                          enq.phone,
                          `Namaste ${enq.customer_name}, regarding your ${enq.event_type} enquiry on ${enq.event_date} at Annapurna Hall:`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#25D366] text-white text-xs font-semibold hover:bg-[#1ebe5d]"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: SERVICES */}
        {activeTab === "services" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <form
              onSubmit={handleSaveService}
              className="bg-white rounded-2xl p-6 gold-border-frame space-y-4 h-fit"
            >
              <h2 className="font-display text-lg font-bold text-burgundy">
                {serviceForm.id ? "Edit Service" : "Add New Service"}
              </h2>
              <input
                type="text"
                required
                placeholder="Category (e.g., Catering Services)"
                value={serviceForm.category}
                onChange={(e) => setServiceForm({ ...serviceForm, category: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-gold/40 text-sm bg-ivory"
              />
              <input
                type="text"
                required
                placeholder="Service Title"
                value={serviceForm.title}
                onChange={(e) => setServiceForm({ ...serviceForm, title: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-gold/40 text-sm bg-ivory"
              />
              <textarea
                rows="3"
                required
                placeholder="Description"
                value={serviceForm.description}
                onChange={(e) => setServiceForm({ ...serviceForm, description: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-gold/40 text-sm bg-ivory"
              />
              <input
                type="text"
                placeholder="Items (comma-separated)"
                value={serviceForm.items}
                onChange={(e) => setServiceForm({ ...serviceForm, items: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-gold/40 text-sm bg-ivory"
              />
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-burgundy text-cream text-sm font-semibold"
              >
                <Plus className="w-4 h-4 text-gold" />
                <span>{serviceForm.id ? "Update Service" : "Add Service"}</span>
              </button>
            </form>

            <div className="lg:col-span-2 space-y-3">
              {services.map((srv) => (
                <div
                  key={srv.id}
                  className="bg-white rounded-2xl p-5 gold-border-frame flex items-start justify-between gap-4"
                >
                  <div>
                    <span className="text-xs font-semibold text-gold-dark">{srv.category}</span>
                    <h3 className="font-display text-base font-bold text-burgundy">{srv.title}</h3>
                    <p className="text-xs text-brown-muted mt-1">{srv.description}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        setServiceForm({
                          ...srv,
                          items: Array.isArray(srv.items) ? srv.items.join(", ") : srv.items
                        })
                      }
                      className="p-2 rounded-lg bg-cream text-burgundy hover:bg-gold/30"
                      aria-label="Edit service"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteService(srv.id)}
                      className="p-2 rounded-lg bg-red-50 text-red-700 hover:bg-red-100"
                      aria-label="Delete service"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: PACKAGES */}
        {activeTab === "packages" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <form
              onSubmit={handleSavePackage}
              className="bg-white rounded-2xl p-6 gold-border-frame space-y-4 h-fit"
            >
              <h2 className="font-display text-lg font-bold text-burgundy">
                {packageForm.id ? "Edit Package" : "Add Package"}
              </h2>
              <input
                type="text"
                required
                placeholder="Package Name"
                value={packageForm.name}
                onChange={(e) => setPackageForm({ ...packageForm, name: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-gold/40 text-sm bg-ivory"
              />
              <textarea
                rows="3"
                required
                placeholder="Description"
                value={packageForm.description}
                onChange={(e) => setPackageForm({ ...packageForm, description: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-gold/40 text-sm bg-ivory"
              />
              <input
                type="text"
                placeholder="Starting Price (or 'Contact us for customized pricing')"
                value={packageForm.starting_price}
                onChange={(e) =>
                  setPackageForm({ ...packageForm, starting_price: e.target.value })
                }
                className="w-full px-3 py-2 rounded-xl border border-gold/40 text-sm bg-ivory"
              />
              <input
                type="text"
                placeholder="Included Services (comma-separated)"
                value={packageForm.included_services}
                onChange={(e) =>
                  setPackageForm({ ...packageForm, included_services: e.target.value })
                }
                className="w-full px-3 py-2 rounded-xl border border-gold/40 text-sm bg-ivory"
              />
              <input
                type="text"
                placeholder="Guest Count / Note"
                value={packageForm.guest_capacity}
                onChange={(e) =>
                  setPackageForm({ ...packageForm, guest_capacity: e.target.value })
                }
                className="w-full px-3 py-2 rounded-xl border border-gold/40 text-sm bg-ivory"
              />
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-burgundy text-cream text-sm font-semibold"
              >
                <Plus className="w-4 h-4 text-gold" />
                <span>{packageForm.id ? "Update Package" : "Add Package"}</span>
              </button>
            </form>

            <div className="lg:col-span-2 space-y-3">
              {packages.map((pkg) => (
                <div
                  key={pkg.id}
                  className="bg-white rounded-2xl p-5 gold-border-frame flex items-start justify-between gap-4"
                >
                  <div>
                    <h3 className="font-display text-base font-bold text-burgundy">{pkg.name}</h3>
                    <p className="text-xs font-semibold text-gold-dark mt-0.5">
                      {pkg.starting_price}
                    </p>
                    <p className="text-xs text-brown-muted mt-1">{pkg.description}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setPackageForm(pkg)}
                      className="p-2 rounded-lg bg-cream text-burgundy hover:bg-gold/30"
                      aria-label="Edit package"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeletePackage(pkg.id)}
                      className="p-2 rounded-lg bg-red-50 text-red-700 hover:bg-red-100"
                      aria-label="Delete package"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: GALLERY */}
        {activeTab === "gallery" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <form
              onSubmit={handleAddGallery}
              className="bg-white rounded-2xl p-6 gold-border-frame space-y-4 h-fit"
            >
              <h2 className="font-display text-lg font-bold text-burgundy">
                Add Gallery Photo
              </h2>
              <input
                type="text"
                required
                placeholder="Photo Title"
                value={galleryForm.title}
                onChange={(e) => setGalleryForm({ ...galleryForm, title: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-gold/40 text-sm bg-ivory"
              />
              <select
                value={galleryForm.category}
                onChange={(e) => setGalleryForm({ ...galleryForm, category: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-gold/40 text-sm bg-ivory"
              >
                {GALLERY_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
              <input
                type="url"
                required
                placeholder="Image URL (https://...)"
                value={galleryForm.image_url}
                onChange={(e) => setGalleryForm({ ...galleryForm, image_url: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-gold/40 text-sm bg-ivory"
              />
              <input
                type="text"
                placeholder="Caption (optional)"
                value={galleryForm.caption}
                onChange={(e) => setGalleryForm({ ...galleryForm, caption: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-gold/40 text-sm bg-ivory"
              />
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-burgundy text-cream text-sm font-semibold"
              >
                Add Image
              </button>
            </form>

            <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {gallery.map((img) => (
                <div
                  key={img.id}
                  className="bg-white rounded-2xl overflow-hidden gold-border-frame flex flex-col justify-between"
                >
                  <img
                    src={img.image_url}
                    alt={img.title}
                    className="h-40 w-full object-cover"
                  />
                  <div className="p-4 flex items-center justify-between gap-2">
                    <div>
                      <span className="text-xs font-semibold text-gold-dark">{img.category}</span>
                      <div className="font-display text-sm font-bold text-burgundy">
                        {img.title}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteGallery(img.id)}
                      className="p-2 rounded-lg bg-red-50 text-red-700 hover:bg-red-100"
                      aria-label="Delete image"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: TESTIMONIALS */}
        {activeTab === "testimonials" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <form
              onSubmit={handleAddTestimonial}
              className="bg-white rounded-2xl p-6 gold-border-frame space-y-4 h-fit"
            >
              <h2 className="font-display text-lg font-bold text-burgundy">
                Add Verified Testimonial
              </h2>
              <input
                type="text"
                required
                placeholder="Guest / Family Name"
                value={testimonialForm.author_name}
                onChange={(e) =>
                  setTestimonialForm({ ...testimonialForm, author_name: e.target.value })
                }
                className="w-full px-3 py-2 rounded-xl border border-gold/40 text-sm bg-ivory"
              />
              <input
                type="text"
                placeholder="Event Type (e.g., Wedding)"
                value={testimonialForm.event_type}
                onChange={(e) =>
                  setTestimonialForm({ ...testimonialForm, event_type: e.target.value })
                }
                className="w-full px-3 py-2 rounded-xl border border-gold/40 text-sm bg-ivory"
              />
              <textarea
                rows="3"
                required
                placeholder="Customer feedback..."
                value={testimonialForm.quote}
                onChange={(e) =>
                  setTestimonialForm({ ...testimonialForm, quote: e.target.value })
                }
                className="w-full px-3 py-2 rounded-xl border border-gold/40 text-sm bg-ivory"
              />
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-burgundy text-cream text-sm font-semibold"
              >
                Save Testimonial
              </button>
            </form>

            <div className="lg:col-span-2 space-y-3">
              {testimonials.length === 0 ? (
                <div className="bg-white rounded-2xl p-8 text-center gold-border-frame text-sm text-brown-muted">
                  No testimonials added yet. Add real guest feedback to display on the homepage.
                </div>
              ) : (
                testimonials.map((t) => (
                  <div
                    key={t.id}
                    className="bg-white rounded-2xl p-5 gold-border-frame flex items-start justify-between gap-4"
                  >
                    <div>
                      <div className="font-display font-bold text-burgundy">{t.author_name}</div>
                      {t.event_type && (
                        <div className="text-xs text-gold-dark">{t.event_type}</div>
                      )}
                      <p className="text-sm text-brown mt-1">{t.quote}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteTestimonial(t.id)}
                      className="p-2 rounded-lg bg-red-50 text-red-700 hover:bg-red-100"
                      aria-label="Delete testimonial"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* TAB 6: BUSINESS & HOMEPAGE SETTINGS */}
        {activeTab === "settings" && (
          <form
            onSubmit={handleSaveSettings}
            className="bg-white rounded-2xl p-6 sm:p-8 gold-border-frame space-y-5"
          >
            <h2 className="font-display text-xl font-bold text-burgundy">
              Business Contact &amp; Homepage Content
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-burgundy mb-1">
                  Proprietor Name
                </label>
                <input
                  type="text"
                  value={settingsForm.proprietor_name || ""}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, proprietor_name: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-gold/40 text-sm bg-ivory"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-burgundy mb-1">
                  Phone Number
                </label>
                <input
                  type="text"
                  value={settingsForm.phone || ""}
                  onChange={(e) => setSettingsForm({ ...settingsForm, phone: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-gold/40 text-sm bg-ivory"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-burgundy mb-1">
                  WhatsApp Number
                </label>
                <input
                  type="text"
                  value={settingsForm.whatsapp_number || ""}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, whatsapp_number: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-gold/40 text-sm bg-ivory"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-burgundy mb-1">
                  Google Maps Link
                </label>
                <input
                  type="url"
                  value={settingsForm.google_maps_url || ""}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, google_maps_url: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-gold/40 text-sm bg-ivory"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-burgundy mb-1">
                  Address
                </label>
                <input
                  type="text"
                  value={settingsForm.address || ""}
                  onChange={(e) => setSettingsForm({ ...settingsForm, address: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-gold/40 text-sm bg-ivory"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-burgundy mb-1">
                  Hero Heading (Hindi)
                </label>
                <input
                  type="text"
                  value={settingsForm.hero_heading_hindi || ""}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, hero_heading_hindi: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-gold/40 text-sm bg-ivory"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-burgundy mb-1">
                  Hero Heading (English)
                </label>
                <input
                  type="text"
                  value={settingsForm.hero_heading_english || ""}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, hero_heading_english: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-gold/40 text-sm bg-ivory"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-burgundy mb-1">
                  About Introduction
                </label>
                <textarea
                  rows="3"
                  value={settingsForm.about_intro || ""}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, about_intro: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-gold/40 text-sm bg-ivory"
                />
              </div>
            </div>

            <button
              type="submit"
              className="px-6 py-3 rounded-xl bg-burgundy text-cream font-semibold text-sm hover:bg-burgundy-light"
            >
              Save Changes
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
