import React, { useEffect, useState } from "react";

const API_BASE = process.env.REACT_APP_API_URL || "https://server.najahacademy.in";
const ITEMS_PER_PAGE = 8;

const ANNOUNCEMENT_TYPES = [
  { value: "GENERAL", label: "General Notice", icon: "📢", color: "bg-teal-50 text-teal-700 border-teal-200" },
  { value: "LIVE_CLASS", label: "Live Class", icon: "🎥", color: "bg-blue-50 text-blue-700 border-blue-200" },
  { value: "TEST", label: "Exam / Test", icon: "📝", color: "bg-red-50 text-red-700 border-red-200" },
  { value: "PDF", label: "Notes / PDF", icon: "📄", color: "bg-orange-50 text-orange-700 border-orange-200" },
  { value: "SCHEDULE", label: "Schedule / Timetable", icon: "📅", color: "bg-purple-50 text-purple-700 border-purple-200" },
  { value: "RESULT", label: "Results", icon: "🏆", color: "bg-emerald-50 text-emerald-700 border-emerald-200" },
];

export default function AnnouncementOperations() {
  const [announcements, setAnnouncements] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTypeFilter, setSelectedTypeFilter] = useState("ALL");
  const [selectedStatusFilter, setSelectedStatusFilter] = useState("ALL");
  const [currentPage, setCurrentPage] = useState(1);

  // Courses list for dropdown
  const [courses, setCourses] = useState([]);
  const [isLoadingCourses, setIsLoadingCourses] = useState(false);

  // Create / Edit modal state
  const [showFormModal, setShowFormModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null); // null = create mode
  const [formTitle, setFormTitle] = useState("");
  const [formDescription, setFormDescription] = useState("");
  const [formType, setFormType] = useState("GENERAL");
  const [formCourse, setFormCourse] = useState(""); // empty string = all students
  const [formIsActive, setFormIsActive] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState("");

  // Delete modal state
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const getToken = () => localStorage.getItem("token");

  const authHeaders = () => ({
    "Content-Type": "application/json",
    Authorization: `Bearer ${getToken()}`,
  });

  // ---------------- FETCH COURSES ----------------
  const fetchCourses = async () => {
    setIsLoadingCourses(true);
    try {
      const res = await fetch(`${API_BASE}/api/course`, {
        method: "GET",
        headers: authHeaders(),
      });
      const data = await res.json();
      if (res.ok && data.success !== false) {
        setCourses(Array.isArray(data.data) ? data.data : []);
      }
    } catch (e) {
      console.error("Failed to load courses:", e);
    } finally {
      setIsLoadingCourses(false);
    }
  };

  // ---------------- FETCH ANNOUNCEMENTS ----------------
  const fetchAnnouncements = async () => {
    setIsLoading(true);
    setError("");
    try {
      const res = await fetch(`${API_BASE}/api/admin/announcements`, {
        method: "GET",
        headers: authHeaders(),
      });
      const data = await res.json();
      if (res.ok && data.success !== false) {
        const list = data.data || [];
        setAnnouncements(Array.isArray(list) ? list : []);
      } else {
        setError(data.message || "Failed to load announcements");
      }
    } catch (e) {
      setError(e.message || "Network error loading announcements");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAnnouncements();
    fetchCourses();
  }, []);

  // ---------------- MODAL CONTROLS ----------------
  const openCreateModal = () => {
    setEditingItem(null);
    setFormTitle("");
    setFormDescription("");
    setFormType("GENERAL");
    setFormCourse("");
    setFormIsActive(true);
    setFormError("");
    setShowFormModal(true);
  };

  const openEditModal = (item) => {
    setEditingItem(item);
    setFormTitle(item.title || "");
    setFormDescription(item.description || "");
    setFormType(item.type || "GENERAL");
    setFormCourse(item.course?._id || item.course || "");
    setFormIsActive(typeof item.isActive === "boolean" ? item.isActive : true);
    setFormError("");
    setShowFormModal(true);
  };

  const closeFormModal = () => {
    setShowFormModal(false);
    setEditingItem(null);
    setFormError("");
  };

  // ---------------- FORM SUBMIT (CREATE OR UPDATE) ----------------
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formTitle.trim()) {
      setFormError("Title is required");
      return;
    }
    if (!formDescription.trim()) {
      setFormError("Description is required");
      return;
    }

    setIsSubmitting(true);
    setFormError("");

    const payload = {
      title: formTitle.trim(),
      description: formDescription.trim(),
      type: formType,
      course: formCourse.trim() === "" ? null : formCourse,
      isActive: formIsActive,
    };

    try {
      const url = editingItem
        ? `${API_BASE}/api/admin/announcements/${editingItem._id}`
        : `${API_BASE}/api/admin/announcements`;
      const method = editingItem ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: authHeaders(),
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (res.ok && data.success !== false) {
        setSuccessMsg(editingItem ? "Announcement updated successfully!" : "Announcement published successfully!");
        setTimeout(() => setSuccessMsg(""), 3500);
        closeFormModal();
        fetchAnnouncements();
      } else {
        setFormError(data.message || "Operation failed");
      }
    } catch (err) {
      setFormError(err.message || "Failed to submit announcement");
    } finally {
      setIsSubmitting(false);
    }
  };

  // ---------------- QUICK TOGGLE ACTIVE STATUS ----------------
  const handleToggleActive = async (item) => {
    try {
      const updatedStatus = !item.isActive;
      const res = await fetch(`${API_BASE}/api/admin/announcements/${item._id}`, {
        method: "PUT",
        headers: authHeaders(),
        body: JSON.stringify({ isActive: updatedStatus }),
      });
      const data = await res.json();
      if (res.ok && data.success !== false) {
        setAnnouncements((prev) =>
          prev.map((a) => (a._id === item._id ? { ...a, isActive: updatedStatus } : a))
        );
      } else {
        alert(data.message || "Failed to toggle status");
      }
    } catch (err) {
      alert("Error toggling status: " + err.message);
    }
  };

  // ---------------- DELETE ANNOUNCEMENT ----------------
  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    try {
      const res = await fetch(`${API_BASE}/api/admin/announcements/${deleteTarget._id}`, {
        method: "DELETE",
        headers: authHeaders(),
      });
      const data = await res.json();
      if (res.ok && data.success !== false) {
        setAnnouncements((prev) => prev.filter((a) => a._id !== deleteTarget._id));
        setDeleteTarget(null);
        setSuccessMsg("Announcement deleted successfully!");
        setTimeout(() => setSuccessMsg(""), 3500);
      } else {
        alert(data.message || "Failed to delete");
      }
    } catch (err) {
      alert("Error deleting announcement: " + err.message);
    } finally {
      setIsDeleting(false);
    }
  };

  // ---------------- FILTERING & PAGINATION ----------------
  const filtered = announcements.filter((item) => {
    const matchesSearch =
      (item.title || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.description || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.course?.title || "").toLowerCase().includes(searchQuery.toLowerCase());

    const matchesType =
      selectedTypeFilter === "ALL" || (item.type || "").toUpperCase() === selectedTypeFilter.toUpperCase();

    const matchesStatus =
      selectedStatusFilter === "ALL" ||
      (selectedStatusFilter === "ACTIVE" && item.isActive) ||
      (selectedStatusFilter === "INACTIVE" && !item.isActive);

    return matchesSearch && matchesType && matchesStatus;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const paginatedList = filtered.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const getTypeMeta = (typeStr) => {
    return (
      ANNOUNCEMENT_TYPES.find((t) => t.value === (typeStr || "").toUpperCase()) || {
        value: typeStr || "GENERAL",
        label: typeStr || "General",
        icon: "📢",
        color: "bg-gray-100 text-gray-700 border-gray-200",
      }
    );
  };

  return (
    <div className="p-4 md:p-6 max-w-7xl mx-auto">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
            <span>📢</span> Announcements Management
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Broadcast notices, test alerts, live class reminders & schedules to students across all courses.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-orange-500 hover:bg-orange-600 active:scale-95 text-white font-medium rounded-xl shadow-sm transition-all"
        >
          <span className="text-lg leading-none">+</span>
          <span>New Announcement</span>
        </button>
      </div>

      {/* Success banner */}
      {successMsg && (
        <div className="mb-4 p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-sm font-medium flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span>✅</span>
            <span>{successMsg}</span>
          </div>
          <button onClick={() => setSuccessMsg("")} className="text-emerald-500 hover:text-emerald-700">✕</button>
        </div>
      )}

      {/* Error banner */}
      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-xl text-sm font-medium flex items-center justify-between">
          <span>⚠️ {error}</span>
          <button onClick={() => setError("")} className="text-red-500 hover:text-red-700">✕</button>
        </div>
      )}

      {/* Search and Filters */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 mb-6 space-y-4">
        <div className="flex flex-col md:flex-row gap-3">
          {/* Search Bar */}
          <div className="flex-1 relative">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
            <input
              type="text"
              placeholder="Search by title, description, course..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-400 transition"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-sm"
              >
                ✕
              </button>
            )}
          </div>

          {/* Status Filter */}
          <select
            value={selectedStatusFilter}
            onChange={(e) => {
              setSelectedStatusFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="px-3 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-400"
          >
            <option value="ALL">All Status</option>
            <option value="ACTIVE">Active Only</option>
            <option value="INACTIVE">Inactive Only</option>
          </select>
        </div>

        {/* Type Filter Badges */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-gray-100">
          <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider mr-1">Type:</span>
          <button
            onClick={() => {
              setSelectedTypeFilter("ALL");
              setCurrentPage(1);
            }}
            className={`px-3 py-1 rounded-full text-xs font-medium transition ${
              selectedTypeFilter === "ALL"
                ? "bg-gray-800 text-white shadow-sm"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            All ({announcements.length})
          </button>
          {ANNOUNCEMENT_TYPES.map((typeObj) => {
            const count = announcements.filter((a) => (a.type || "").toUpperCase() === typeObj.value).length;
            const isSelected = selectedTypeFilter === typeObj.value;
            return (
              <button
                key={typeObj.value}
                onClick={() => {
                  setSelectedTypeFilter(typeObj.value);
                  setCurrentPage(1);
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border transition ${
                  isSelected
                    ? "bg-orange-500 text-white border-orange-500 shadow-sm"
                    : `${typeObj.color} hover:opacity-80`
                }`}
              >
                <span>{typeObj.icon}</span>
                <span>{typeObj.label}</span>
                <span className="opacity-75">({count})</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main List / Table */}
      {isLoading ? (
        <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center text-gray-400">
          <div className="animate-spin inline-block w-8 h-8 border-4 border-orange-400 border-t-transparent rounded-full mb-3"></div>
          <p className="text-sm font-medium">Loading announcements...</p>
        </div>
      ) : paginatedList.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center text-gray-400">
          <div className="text-5xl mb-3">📢</div>
          <h3 className="text-base font-semibold text-gray-700">No Announcements Found</h3>
          <p className="text-xs text-gray-500 mt-1 max-w-sm mx-auto">
            {searchQuery || selectedTypeFilter !== "ALL"
              ? "No announcements matched your search filters."
              : "No announcements created yet. Click 'New Announcement' to publish one."}
          </p>
          {(searchQuery || selectedTypeFilter !== "ALL" || selectedStatusFilter !== "ALL") && (
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedTypeFilter("ALL");
                setSelectedStatusFilter("ALL");
              }}
              className="mt-4 px-3 py-1.5 bg-gray-100 text-gray-700 text-xs font-medium rounded-lg hover:bg-gray-200"
            >
              Reset Filters
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {paginatedList.map((item) => {
            const meta = getTypeMeta(item.type);
            const dateStr = item.createdAt
              ? new Date(item.createdAt).toLocaleString("en-IN", {
                  dateStyle: "medium",
                  timeStyle: "short",
                })
              : "Just now";

            return (
              <div
                key={item._id}
                className={`bg-white rounded-2xl border transition-all hover:shadow-md p-5 flex flex-col justify-between ${
                  item.isActive ? "border-gray-200" : "border-gray-200 opacity-60 bg-gray-50/50"
                }`}
              >
                <div>
                  {/* Card Header: Type Badge & Active Toggle */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold border ${meta.color}`}
                    >
                      <span>{meta.icon}</span>
                      <span>{meta.label}</span>
                    </span>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleToggleActive(item)}
                        title="Click to toggle Active status"
                        className={`text-xs px-2.5 py-0.5 rounded-full font-medium transition ${
                          item.isActive
                            ? "bg-green-100 text-green-700 hover:bg-green-200"
                            : "bg-gray-200 text-gray-600 hover:bg-gray-300"
                        }`}
                      >
                        {item.isActive ? "● Active" : "○ Inactive"}
                      </button>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-base font-bold text-gray-800 mb-1.5 line-clamp-2">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-gray-600 mb-4 whitespace-pre-line line-clamp-3 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Footer Meta & Actions */}
                <div className="pt-3 border-t border-gray-100 space-y-2.5">
                  {/* Audience & Date Info */}
                  <div className="flex flex-wrap items-center justify-between text-xs text-gray-500 gap-1">
                    <div className="flex items-center gap-1 font-medium">
                      <span>🎯</span>
                      {item.course ? (
                        <span className="text-orange-600 bg-orange-50 px-2 py-0.5 rounded border border-orange-200 line-clamp-1">
                          {item.course.title || "Course Specific"}
                        </span>
                      ) : (
                        <span className="text-teal-700 bg-teal-50 px-2 py-0.5 rounded border border-teal-200">
                          All Students (Free & Enrolled)
                        </span>
                      )}
                    </div>

                    <span className="text-gray-400">🕒 {dateStr}</span>
                  </div>

                  {/* Action buttons */}
                  <div className="flex items-center justify-end gap-2 pt-1">
                    <button
                      onClick={() => openEditModal(item)}
                      className="px-3 py-1.5 text-xs font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition"
                    >
                      ✏️ Edit
                    </button>
                    <button
                      onClick={() => setDeleteTarget(item)}
                      className="px-3 py-1.5 text-xs font-medium text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition"
                    >
                      🗑️ Delete
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-200">
          <button
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="px-3.5 py-1.5 text-sm font-medium text-gray-600 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 disabled:opacity-40"
          >
            ← Previous
          </button>
          <span className="text-xs text-gray-500">
            Page {currentPage} of {totalPages} ({filtered.length} total)
          </span>
          <button
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="px-3.5 py-1.5 text-sm font-medium text-gray-600 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 disabled:opacity-40"
          >
            Next →
          </button>
        </div>
      )}

      {/* CREATE / EDIT MODAL */}
      {showFormModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100 mb-4">
              <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                <span>{editingItem ? "✏️ Edit Announcement" : "📢 Publish New Announcement"}</span>
              </h2>
              <button
                onClick={closeFormModal}
                className="text-gray-400 hover:text-gray-600 text-lg w-7 h-7 flex items-center justify-center rounded-lg hover:bg-gray-100"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Title */}
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                  Title <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Republic Day Holiday or Physics Test 2 Available"
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400"
                  required
                />
              </div>

              {/* Type Select */}
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                  Announcement Type
                </label>
                <select
                  value={formType}
                  onChange={(e) => setFormType(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-white border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400"
                >
                  {ANNOUNCEMENT_TYPES.map((t) => (
                    <option key={t.value} value={t.value}>
                      {t.icon} {t.label}
                    </option>
                  ))}
                </select>
                <p className="text-[11px] text-gray-400 mt-1">
                  Controls the colored badge and icon displayed in the student mobile app.
                </p>
              </div>

              {/* Target Audience / Course */}
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                  Target Audience / Course
                </label>
                <select
                  value={formCourse}
                  onChange={(e) => setFormCourse(e.target.value)}
                  disabled={isLoadingCourses}
                  className="w-full px-3 py-2 text-sm bg-white border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400"
                >
                  <option value="">📢 All Students (Global Broadcast - Free & Purchased)</option>
                  {courses.map((c) => (
                    <option key={c._id} value={c._id}>
                      📚 {c.title}
                    </option>
                  ))}
                </select>
                <p className="text-[11px] text-gray-400 mt-1">
                  Select "All Students" to broadcast to every user, or choose a specific course.
                </p>
              </div>

              {/* Description */}
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                  Description / Message Body <span className="text-red-500">*</span>
                </label>
                <textarea
                  rows={4}
                  placeholder="Write full details, timings, instructions or links..."
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400"
                  required
                />
              </div>

              {/* Active Toggle */}
              <div className="flex items-center gap-3 pt-1">
                <input
                  type="checkbox"
                  id="announcementActive"
                  checked={formIsActive}
                  onChange={(e) => setFormIsActive(e.target.checked)}
                  className="w-4 h-4 text-orange-500 rounded border-gray-300 focus:ring-orange-400 cursor-pointer"
                />
                <label htmlFor="announcementActive" className="text-sm font-medium text-gray-700 cursor-pointer">
                  Publish immediately (Active)
                </label>
              </div>

              {/* Form Error */}
              {formError && (
                <div className="p-2.5 bg-red-50 border border-red-200 text-red-600 rounded-xl text-xs font-medium">
                  ⚠️ {formError}
                </div>
              )}

              {/* Modal Buttons */}
              <div className="flex gap-3 pt-3 border-t border-gray-100">
                <button
                  type="button"
                  onClick={closeFormModal}
                  disabled={isSubmitting}
                  className="flex-1 py-2.5 border border-gray-300 text-gray-700 rounded-xl text-sm font-medium hover:bg-gray-50 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 py-2.5 bg-orange-500 hover:bg-orange-600 text-white rounded-xl text-sm font-medium transition disabled:opacity-60"
                >
                  {isSubmitting
                    ? "Saving..."
                    : editingItem
                    ? "Update Announcement"
                    : "Publish Announcement"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* DELETE CONFIRMATION MODAL */}
      {deleteTarget && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-sm p-6 shadow-xl text-center">
            <div className="w-14 h-14 mx-auto rounded-full bg-red-50 flex items-center justify-center mb-4 text-red-500 text-2xl">
              🗑️
            </div>
            <h2 className="text-lg font-bold text-gray-800 mb-1">Delete Announcement?</h2>
            <p className="text-sm text-gray-500 mb-6 line-clamp-2">
              "{deleteTarget.title}" will be permanently removed from all student dashboards.
            </p>

            <div className="flex gap-3">
              <button
                onClick={() => setDeleteTarget(null)}
                disabled={isDeleting}
                className="flex-1 py-2.5 border border-gray-300 text-gray-600 rounded-xl text-sm font-medium hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                disabled={isDeleting}
                className="flex-1 py-2.5 bg-red-500 hover:bg-red-600 text-white rounded-xl text-sm font-medium disabled:opacity-60"
              >
                {isDeleting ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
