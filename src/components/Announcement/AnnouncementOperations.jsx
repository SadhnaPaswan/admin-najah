import React, { useCallback, useEffect, useState } from "react";
import {
  AlertCircleIcon,
  AwardIcon,
  CalendarIcon,
  CheckCircleIcon,
  ClipboardListIcon,
  ClockIcon,
  CloseIcon,
  CoursesIcon,
  EditIcon,
  FileTextIcon,
  MegaphoneIcon,
  PlusIcon,
  SearchIcon,
  TrashIcon,
  UsersIcon,
  VideoIcon,
} from "../icons/AdminIcons";

const API_BASE = process.env.REACT_APP_API_URL || "https://server.najahacademy.in";
const ITEMS_PER_PAGE = 8;

const ANNOUNCEMENT_TYPES = [
  {
    value: "GENERAL",
    label: "General Notice",
    icon: <MegaphoneIcon size={13} />,
    color: "bg-teal-50 text-teal-700 border-teal-200",
  },
  {
    value: "LIVE_CLASS",
    label: "Live Class",
    icon: <VideoIcon size={13} />,
    color: "bg-blue-50 text-blue-700 border-blue-200",
  },
  {
    value: "TEST",
    label: "Exam / Test",
    icon: <ClipboardListIcon size={13} />,
    color: "bg-red-50 text-red-700 border-red-200",
  },
  {
    value: "PDF",
    label: "Notes / PDF",
    icon: <FileTextIcon size={13} />,
    color: "bg-orange-50 text-orange-700 border-orange-200",
  },
  {
    value: "SCHEDULE",
    label: "Schedule / Timetable",
    icon: <CalendarIcon size={13} />,
    color: "bg-purple-50 text-purple-700 border-purple-200",
  },
  {
    value: "RESULT",
    label: "Results",
    icon: <AwardIcon size={13} />,
    color: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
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
  const [editingItem, setEditingItem] = useState(null);
  const [formTitle, setFormTitle] = useState("");
  const [formDescription, setFormDescription] = useState("");
  const [formType, setFormType] = useState("GENERAL");
  const [formCourse, setFormCourse] = useState("");
  const [formIsActive, setFormIsActive] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState("");

  // Delete modal state
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const getToken = () => localStorage.getItem("token")?.trim() || "";

  const authHeaders = () => ({
    "Content-Type": "application/json",
    Authorization: `Bearer ${getToken()}`,
  });

  // ---------------- FETCH COURSES ----------------
  const fetchCourses = useCallback(async () => {
    setIsLoadingCourses(true);
    try {
      const res = await fetch(`${API_BASE}/api/course`, {
        method: "GET",
        headers: authHeaders(),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success !== false) {
        setCourses(Array.isArray(data.data) ? data.data : []);
      }
    } catch (e) {
      console.error("Failed to load courses:", e);
    } finally {
      setIsLoadingCourses(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ---------------- FETCH ANNOUNCEMENTS ----------------
  const fetchAnnouncements = useCallback(async () => {
    setIsLoading(true);
    setError("");
    try {
      const res = await fetch(`${API_BASE}/api/admin/announcements`, {
        method: "GET",
        headers: authHeaders(),
      });
      const data = await res.json().catch(() => ({}));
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    fetchAnnouncements();
    fetchCourses();
  }, [fetchAnnouncements, fetchCourses]);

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
      const data = await res.json().catch(() => ({}));

      if (res.ok && data.success !== false) {
        setSuccessMsg(
          editingItem
            ? "Announcement updated successfully"
            : "Announcement published successfully"
        );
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
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success !== false) {
        setAnnouncements((prev) =>
          prev.map((a) => (a._id === item._id ? { ...a, isActive: updatedStatus } : a))
        );
      } else {
        setError(data.message || "Failed to update announcement status");
      }
    } catch (err) {
      setError(err.message || "Error updating announcement status");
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
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success !== false) {
        setAnnouncements((prev) => prev.filter((a) => a._id !== deleteTarget._id));
        setDeleteTarget(null);
        setSuccessMsg("Announcement deleted successfully");
        setTimeout(() => setSuccessMsg(""), 3500);
      } else {
        setError(data.message || "Failed to delete announcement");
        setDeleteTarget(null);
      }
    } catch (err) {
      setError(err.message || "Error deleting announcement");
      setDeleteTarget(null);
    } finally {
      setIsDeleting(false);
    }
  };

  // ---------------- FILTERING & PAGINATION ----------------
  const filtered = announcements.filter((item) => {
    const query = searchQuery.toLowerCase();
    const matchesSearch =
      (item.title || "").toLowerCase().includes(query) ||
      (item.description || "").toLowerCase().includes(query) ||
      (item.course?.title || "").toLowerCase().includes(query);

    const matchesType =
      selectedTypeFilter === "ALL" ||
      (item.type || "").toUpperCase() === selectedTypeFilter.toUpperCase();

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
        icon: <MegaphoneIcon size={13} />,
        color: "bg-gray-100 text-gray-700 border-gray-200",
      }
    );
  };

  return (
    <div className="p-4 md:p-6 max-w-7xl mx-auto">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-5 mb-6 border-b border-gray-200">
        <div>
          <h1 className="text-xl md:text-2xl font-semibold text-gray-900">
            Announcements
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Publish notices, test alerts, live class reminders, and schedules for students.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-orange-500 hover:bg-orange-600 text-white text-sm font-medium rounded-lg shadow-xs transition-colors"
        >
          <PlusIcon size={16} />
          <span>New Announcement</span>
        </button>
      </div>

      {/* Success banner */}
      {successMsg && (
        <div className="mb-4 px-4 py-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-lg text-sm font-medium flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <CheckCircleIcon size={16} />
            <span>{successMsg}</span>
          </div>
          <button
            onClick={() => setSuccessMsg("")}
            className="text-emerald-600 hover:text-emerald-800 p-0.5 rounded"
            aria-label="Dismiss message"
          >
            <CloseIcon size={15} />
          </button>
        </div>
      )}

      {/* Error banner */}
      {error && (
        <div className="mb-4 px-4 py-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm font-medium flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <AlertCircleIcon size={16} />
            <span>{error}</span>
          </div>
          <button
            onClick={() => setError("")}
            className="text-red-500 hover:text-red-700 p-0.5 rounded"
            aria-label="Dismiss error"
          >
            <CloseIcon size={15} />
          </button>
        </div>
      )}

      {/* Search and Filters */}
      <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6 space-y-3.5">
        <div className="flex flex-col md:flex-row gap-3">
          {/* Search Bar */}
          <div className="flex-1 relative">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none flex">
              <SearchIcon size={16} />
            </span>
            <input
              type="text"
              placeholder="Search by title, description, or course..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full h-10 pl-10 pr-9 text-sm bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 flex"
                aria-label="Clear search"
              >
                <CloseIcon size={14} />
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
            className="h-10 px-3 text-sm bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400"
          >
            <option value="ALL">All Status</option>
            <option value="ACTIVE">Active Only</option>
            <option value="INACTIVE">Inactive Only</option>
          </select>
        </div>

        {/* Type Filter Badges */}
        <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-gray-100">
          <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider mr-1">
            Type
          </span>
          <button
            onClick={() => {
              setSelectedTypeFilter("ALL");
              setCurrentPage(1);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
              selectedTypeFilter === "ALL"
                ? "bg-gray-900 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            All ({announcements.length})
          </button>
          {ANNOUNCEMENT_TYPES.map((typeObj) => {
            const count = announcements.filter(
              (a) => (a.type || "").toUpperCase() === typeObj.value
            ).length;
            const isSelected = selectedTypeFilter === typeObj.value;
            return (
              <button
                key={typeObj.value}
                onClick={() => {
                  setSelectedTypeFilter(typeObj.value);
                  setCurrentPage(1);
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition ${
                  isSelected
                    ? "bg-orange-500 text-white border-orange-500"
                    : `${typeObj.color} hover:opacity-85`
                }`}
              >
                <span className="flex">{typeObj.icon}</span>
                <span>{typeObj.label}</span>
                <span className="opacity-75">({count})</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main List */}
      {isLoading ? (
        <div className="bg-white rounded-xl border border-gray-200 p-12 text-center text-gray-400">
          <div className="animate-spin inline-block w-7 h-7 border-3 border-orange-500 border-t-transparent rounded-full mb-3"></div>
          <p className="text-sm font-medium text-gray-500">Loading announcements...</p>
        </div>
      ) : paginatedList.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-200 p-12 text-center text-gray-400">
          <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-gray-100 text-gray-500 flex items-center justify-center">
            <MegaphoneIcon size={22} />
          </div>
          <h3 className="text-base font-semibold text-gray-800">No announcements found</h3>
          <p className="text-xs text-gray-500 mt-1 max-w-sm mx-auto">
            {searchQuery || selectedTypeFilter !== "ALL" || selectedStatusFilter !== "ALL"
              ? "Try adjusting your search or filter criteria."
              : "Click New Announcement to publish your first update."}
          </p>
          {(searchQuery || selectedTypeFilter !== "ALL" || selectedStatusFilter !== "ALL") && (
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedTypeFilter("ALL");
                setSelectedStatusFilter("ALL");
              }}
              className="mt-4 px-3.5 py-1.5 bg-gray-100 text-gray-700 text-xs font-medium rounded-lg hover:bg-gray-200"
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
                className={`bg-white rounded-xl border transition-shadow hover:shadow-sm p-5 flex flex-col justify-between ${
                  item.isActive ? "border-gray-200" : "border-gray-200 opacity-65 bg-gray-50/50"
                }`}
              >
                <div>
                  {/* Card Header: Type Badge & Active Toggle */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium border ${meta.color}`}
                    >
                      <span className="flex">{meta.icon}</span>
                      <span>{meta.label}</span>
                    </span>

                    <button
                      onClick={() => handleToggleActive(item)}
                      title="Click to toggle status"
                      className={`inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full font-medium transition ${
                        item.isActive
                          ? "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                          : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          item.isActive ? "bg-emerald-600" : "bg-gray-400"
                        }`}
                      />
                      <span>{item.isActive ? "Active" : "Inactive"}</span>
                    </button>
                  </div>

                  {/* Title */}
                  <h3 className="text-base font-semibold text-gray-900 mb-1.5 line-clamp-2">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-gray-600 mb-4 whitespace-pre-line line-clamp-3 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Footer Meta & Actions */}
                <div className="pt-3 border-t border-gray-100 space-y-3">
                  <div className="flex flex-wrap items-center justify-between text-xs text-gray-500 gap-2">
                    <div className="flex items-center gap-1.5 font-medium min-w-0">
                      {item.course ? (
                        <span className="inline-flex items-center gap-1.5 text-orange-700 bg-orange-50 px-2.5 py-0.5 rounded-md border border-orange-200 truncate">
                          <CoursesIcon size={12} />
                          <span className="truncate">{item.course.title || "Course Specific"}</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-slate-700 bg-slate-100 px-2.5 py-0.5 rounded-md border border-slate-200">
                          <UsersIcon size={12} />
                          <span>All Students</span>
                        </span>
                      )}
                    </div>

                    <span className="inline-flex items-center gap-1 text-gray-400 whitespace-nowrap">
                      <ClockIcon size={13} />
                      <span>{dateStr}</span>
                    </span>
                  </div>

                  {/* Action buttons */}
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={() => openEditModal(item)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-gray-700 bg-white border border-gray-300 hover:bg-gray-50 rounded-lg transition"
                    >
                      <EditIcon size={13} />
                      <span>Edit</span>
                    </button>
                    <button
                      onClick={() => setDeleteTarget(item)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-gray-600 bg-white border border-gray-200 hover:bg-red-50 hover:text-red-600 hover:border-red-200 rounded-lg transition"
                    >
                      <TrashIcon size={13} />
                      <span>Delete</span>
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
            Previous
          </button>
          <span className="text-xs text-gray-500">
            Page {currentPage} of {totalPages} ({filtered.length} total)
          </span>
          <button
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="px-3.5 py-1.5 text-sm font-medium text-gray-600 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 disabled:opacity-40"
          >
            Next
          </button>
        </div>
      )}

      {/* CREATE / EDIT MODAL */}
      {showFormModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl border border-gray-200 w-full max-w-lg p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100 mb-4">
              <h2 className="text-lg font-semibold text-gray-900">
                {editingItem ? "Edit Announcement" : "New Announcement"}
              </h2>
              <button
                onClick={closeFormModal}
                className="text-gray-400 hover:text-gray-600 w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-100"
                aria-label="Close modal"
              >
                <CloseIcon size={17} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Title */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                  Title <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Holiday Notice or Mock Test Schedule"
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
                  required
                />
              </div>

              {/* Type Select */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                  Announcement Type
                </label>
                <select
                  value={formType}
                  onChange={(e) => setFormType(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
                >
                  {ANNOUNCEMENT_TYPES.map((t) => (
                    <option key={t.value} value={t.value}>
                      {t.label}
                    </option>
                  ))}
                </select>
                <p className="text-[11px] text-gray-400 mt-1">
                  Controls the category badge shown to students.
                </p>
              </div>

              {/* Target Audience / Course */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                  Target Audience
                </label>
                <select
                  value={formCourse}
                  onChange={(e) => setFormCourse(e.target.value)}
                  disabled={isLoadingCourses}
                  className="w-full px-3 py-2 text-sm bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
                >
                  <option value="">All Students (Global Broadcast)</option>
                  {courses.map((c) => (
                    <option key={c._id} value={c._id}>
                      {c.title}
                    </option>
                  ))}
                </select>
                <p className="text-[11px] text-gray-400 mt-1">
                  Broadcast to all students or limit to a specific course.
                </p>
              </div>

              {/* Description */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                  Message Body <span className="text-red-500">*</span>
                </label>
                <textarea
                  rows={4}
                  placeholder="Write details, timings, instructions, or links..."
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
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
                <label
                  htmlFor="announcementActive"
                  className="text-sm font-medium text-gray-700 cursor-pointer"
                >
                  Publish immediately (Active)
                </label>
              </div>

              {/* Form Error */}
              {formError && (
                <div className="p-2.5 bg-red-50 border border-red-200 text-red-600 rounded-lg text-xs font-medium flex items-center gap-2">
                  <AlertCircleIcon size={15} />
                  <span>{formError}</span>
                </div>
              )}

              {/* Modal Buttons */}
              <div className="flex gap-3 pt-3 border-t border-gray-100">
                <button
                  type="button"
                  onClick={closeFormModal}
                  disabled={isSubmitting}
                  className="flex-1 py-2.5 border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 py-2.5 bg-orange-500 hover:bg-orange-600 text-white rounded-lg text-sm font-medium transition disabled:opacity-60"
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
          <div className="bg-white rounded-xl border border-gray-200 w-full max-w-sm p-6 shadow-xl text-center">
            <div className="w-12 h-12 mx-auto rounded-full bg-red-50 flex items-center justify-center mb-4 text-red-600">
              <TrashIcon size={22} />
            </div>
            <h2 className="text-lg font-semibold text-gray-900 mb-1">
              Delete Announcement?
            </h2>
            <p className="text-sm text-gray-500 mb-6 line-clamp-2">
              "{deleteTarget.title}" will be permanently removed from student dashboards.
            </p>

            <div className="flex gap-3">
              <button
                onClick={() => setDeleteTarget(null)}
                disabled={isDeleting}
                className="flex-1 py-2.5 border border-gray-300 text-gray-600 rounded-lg text-sm font-medium hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                disabled={isDeleting}
                className="flex-1 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm font-medium disabled:opacity-60"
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
