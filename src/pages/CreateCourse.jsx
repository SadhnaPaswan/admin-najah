import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { clearAuthAndRedirect } from '../utils/auth';

const BASE_URL = 'https://server.najahacademy.in/api';

// ==================== AUTH HELPERS ====================
const getToken = () => {
  const token = localStorage.getItem('token');
  if (!token) {
    console.warn('No token found in localStorage');
    return null;
  }
  return token;
};

const authHeaders = () => {
  const token = getToken();
  return {
    Authorization: token ? `Bearer ${token}` : '',
  };
};

// ==================== AXIOS INSTANCE ====================
const api = axios.create({
  baseURL: BASE_URL,
});

api.interceptors.request.use(
  (config) => {
    const token = getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    if (config.data instanceof FormData) {
      if (typeof config.headers?.delete === 'function') {
        config.headers.delete('Content-Type');
      } else if (config.headers) {
        delete config.headers['Content-Type'];
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      clearAuthAndRedirect();
    }
    return Promise.reject(error);
  }
);

// ==================== ICONS ====================
const PlusIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

const SearchIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

const EditIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
  </svg>
);

const TrashIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
    <path d="M10 11v6M14 11v6" />
    <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
  </svg>
);

const CloseIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const CheckIcon = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const ImageIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
    <circle cx="8.5" cy="8.5" r="1.5" />
    <polyline points="21 15 16 10 5 21" />
  </svg>
);

const UploadIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="17 8 12 3 7 8" />
    <line x1="12" y1="3" x2="12" y2="15" />
  </svg>
);

const BookIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
  </svg>
);

const FileTextIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="16" y1="13" x2="8" y2="13" />
    <line x1="16" y1="17" x2="8" y2="17" />
  </svg>
);

const SlidersIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="4" y1="21" x2="4" y2="14" />
    <line x1="4" y1="10" x2="4" y2="3" />
    <line x1="12" y1="21" x2="12" y2="12" />
    <line x1="12" y1="8" x2="12" y2="3" />
    <line x1="20" y1="21" x2="20" y2="16" />
    <line x1="20" y1="12" x2="20" y2="3" />
    <line x1="1" y1="14" x2="7" y2="14" />
    <line x1="9" y1="8" x2="15" y2="8" />
    <line x1="17" y1="16" x2="23" y2="16" />
  </svg>
);

const LayersIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 2 7 12 12 22 7 12 2" />
    <polyline points="2 17 12 22 22 17" />
    <polyline points="2 12 12 17 22 12" />
  </svg>
);

const HelpCircleIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
  </svg>
);

const StepImageIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
    <circle cx="8.5" cy="8.5" r="1.5" />
    <polyline points="21 15 16 10 5 21" />
  </svg>
);

const TABS = [
  { id: 'basic', label: 'Basic Info', icon: <FileTextIcon /> },
  { id: 'media', label: 'Media', icon: <StepImageIcon /> },
  { id: 'details', label: 'Details', icon: <SlidersIcon /> },
  { id: 'syllabus', label: 'Syllabus', icon: <LayersIcon /> },
  { id: 'faqs', label: 'FAQs', icon: <HelpCircleIcon /> },
];

const MEDIA_FIELDS = [
  { name: 'thumbnail', label: 'Course Thumbnail', accept: 'image/*', hint: 'Recommended 16:9 JPG or PNG' },
  { name: 'bannerImage', label: 'Banner Image', accept: 'image/*', hint: 'Wide header banner for course page' },
  { name: 'video', label: 'Intro Video', accept: 'video/*', hint: 'MP4 or WebM preview video' },
  { name: 'instituteLogo', label: 'Institute Logo', accept: 'image/*', hint: 'Square PNG with transparent background' },
  { name: 'certificateSampleImage', label: 'Certificate Sample', accept: 'image/*', hint: 'Preview image of course certificate' },
];

// ==================== MAIN COMPONENT ====================
const CreateCourse = () => {
  const [categories, setCategories] = useState([]);
  const [subcategories, setSubcategories] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [activeTab, setActiveTab] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(null);
  const [submitError, setSubmitError] = useState('');
  const [toast, setToast] = useState(null);

  const [form, setForm] = useState({
    title: '',
    subtitle: '',
    description: '',
    about: '',
    category: '',
    subcategory: '',
    level: '',
    instituteName: '',
    duration: '',
    emi: '',
    admissionDeadline: '',
    rating: '',
    totalRatings: '',
    totalStudents: '',
    isPublished: false,
  });

  const [highlights, setHighlights] = useState([]);
  const [newHighlight, setNewHighlight] = useState('');
  const [steps, setSteps] = useState([]);
  const [faqs, setFaqs] = useState([]);
  const [files, setFiles] = useState({});
  const [fileNames, setFileNames] = useState({});
  const [existingMedia, setExistingMedia] = useState({});

  const highlightInputRef = useRef(null);
  const modalBodyRef = useRef(null);
  const tabRefs = useRef([]);
  const toastTimerRef = useRef(null);

  const showToast = (message, type = 'success') => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast({ message, type });
    toastTimerRef.current = setTimeout(() => setToast(null), type === 'error' ? 7000 : 3500);
  };

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!modalOpen) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && !isSubmitting) {
        closeModal();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [modalOpen, isSubmitting]);

  useEffect(() => {
    if (modalOpen && tabRefs.current[activeTab]) {
      tabRefs.current[activeTab].scrollIntoView({
        behavior: 'smooth',
        inline: 'center',
        block: 'nearest',
      });
    }
  }, [activeTab, modalOpen]);

  // ==================== FETCH DATA ====================
  useEffect(() => {
    fetchCategories();
    fetchCourses();
  }, []);

  useEffect(() => {
    if (form.category) {
      const category = categories.find((c) => c._id === form.category);
      if (category && category.children) {
        setSubcategories(category.children);
      } else {
        setSubcategories([]);
      }
    } else {
      setSubcategories([]);
    }
  }, [form.category, categories]);

  const unwrapCategoryList = (payload) => {
    if (Array.isArray(payload)) return payload;
    if (Array.isArray(payload?.tree)) return payload.tree;
    if (Array.isArray(payload?.categories)) return payload.categories;
    if (Array.isArray(payload?.data)) return payload.data;
    return [];
  };

  const fetchCategories = async () => {
    try {
      const res = await api.get('/categories/tree');
      setCategories(unwrapCategoryList(res.data));
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  const fetchCourses = async () => {
    try {
      setLoading(true);
      const res = await api.get('/course');
      setCourses(res.data.data || []);
    } catch (error) {
      console.error('Error fetching courses:', error);
      showToast('Failed to load courses', 'error');
    } finally {
      setLoading(false);
    }
  };

  // ==================== FORM HANDLERS ====================
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleCategoryChange = (e) => {
    const categoryId = e.target.value;
    setForm((prev) => ({
      ...prev,
      category: categoryId,
      subcategory: '',
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const name = e.target.name;
    setFiles((prev) => ({ ...prev, [name]: file }));
    setFileNames((prev) => ({ ...prev, [name]: file.name }));
  };

  const handleTopicFileChange = (stepIndex, topicIndex, file) => {
    if (!file) return;
    const updatedSteps = [...steps];
    updatedSteps[stepIndex].topics[topicIndex].videoFile = file;
    setSteps(updatedSteps);
  };

  // ==================== HIGHLIGHTS ====================
  const addHighlight = () => {
    if (!newHighlight.trim()) return;
    setHighlights((prev) => [...prev, newHighlight.trim()]);
    setNewHighlight('');
    highlightInputRef.current?.focus();
  };

  const removeHighlight = (index) => {
    setHighlights((prev) => prev.filter((_, i) => i !== index));
  };

  // ==================== STEPS / MODULES ====================
  const addStep = () => {
    setSteps((prev) => [
      ...prev,
      {
        title: '',
        duration: '',
        isSpecialization: false,
        topics: [],
      },
    ]);
  };

  const updateStep = (index, field, value) => {
    const updated = [...steps];
    updated[index][field] = value;
    setSteps(updated);
  };

  const removeStep = (index) => {
    if (!window.confirm('Remove this module?')) return;
    setSteps((prev) => prev.filter((_, i) => i !== index));
  };

  // ==================== TOPICS ====================
  const addTopic = (stepIndex) => {
    const updated = [...steps];
    updated[stepIndex].topics.push({
      title: '',
      description: '',
      isPreview: false,
      isLive: false,
      meetDateTime: '',
      meetDuration: '60',
      videoFile: null,
      video: '',
      meetLink: '',
      meetingId: '',
    });
    setSteps(updated);
  };

  const updateTopic = (stepIndex, topicIndex, field, value) => {
    const updated = [...steps];
    updated[stepIndex].topics[topicIndex][field] = value;
    setSteps(updated);
  };

  const removeTopic = (stepIndex, topicIndex) => {
    if (!window.confirm('Remove this topic?')) return;
    const updated = [...steps];
    updated[stepIndex].topics = updated[stepIndex].topics.filter((_, i) => i !== topicIndex);
    setSteps(updated);
  };

  // ==================== FAQS ====================
  const addFaq = () => {
    setFaqs((prev) => [...prev, { question: '', answer: '' }]);
  };

  const updateFaq = (index, field, value) => {
    const updated = [...faqs];
    updated[index][field] = value;
    setFaqs(updated);
  };

  const removeFaq = (index) => {
    setFaqs((prev) => prev.filter((_, i) => i !== index));
  };

  // ==================== STEP COMPLETION & NAVIGATION ====================
  const isStepCompleted = (stepIndex) => {
    switch (stepIndex) {
      case 0:
        return Boolean(form.title.trim() && form.category);
      case 1:
        return Boolean(
          form.instituteName.trim() ||
            MEDIA_FIELDS.some(({ name }) => Boolean(files[name] || existingMedia[name]))
        );
      case 2:
        return Boolean(
          form.emi.trim() ||
            form.admissionDeadline ||
            form.rating !== '' ||
            form.totalStudents !== '' ||
            form.totalRatings !== '' ||
            form.isPublished
        );
      case 3:
        return steps.length > 0 && steps.every((step) => Boolean(step.title?.trim()));
      case 4:
        return (
          faqs.length > 0 &&
          faqs.every((faq) => Boolean(faq.question?.trim() && faq.answer?.trim()))
        );
      default:
        return false;
    }
  };

  const goToTab = (index) => {
    setActiveTab(index);
    modalBodyRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const nextTab = () => {
    if (activeTab === 0) {
      if (!form.title.trim()) {
        showToast('Please enter Course Title before continuing', 'error');
        return;
      }
      if (!form.category) {
        showToast('Please select a Category before continuing', 'error');
        return;
      }
    }
    if (activeTab < TABS.length - 1) goToTab(activeTab + 1);
  };

  const prevTab = () => {
    if (activeTab > 0) goToTab(activeTab - 1);
  };

  const extractErrorMessage = (error, fallback = 'Failed to save course') => {
    const status = error.response?.status;
    if (status === 413) {
      return 'Uploaded file is too large for the server (413). Please compress or choose a smaller file.';
    }
    const data = error.response?.data;
    let detail = '';
    if (typeof data === 'string' && data.trim() && !data.trim().startsWith('<')) {
      detail = data.trim();
    } else if (data?.message) {
      detail = data.message;
    } else if (data?.error) {
      detail = typeof data.error === 'string' ? data.error : JSON.stringify(data.error);
    } else if (Array.isArray(data?.errors) && data.errors.length > 0) {
      detail = data.errors.map((err) => err?.msg || err?.message || String(err)).join(', ');
    } else if (error.message) {
      detail = error.message;
    }

    if (status && detail) return `(${status}) ${detail}`;
    return detail || fallback;
  };

  // ==================== SUBMIT ====================
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (e.nativeEvent?.submitter?.type !== 'submit' && activeTab < TABS.length - 1) {
      nextTab();
      return;
    }

    setSubmitError('');

    if (!form.title.trim()) {
      const msg = 'Course title is required';
      setSubmitError(msg);
      showToast(msg, 'error');
      goToTab(0);
      return;
    }
    if (!form.category) {
      const msg = 'Category is required';
      setSubmitError(msg);
      showToast(msg, 'error');
      goToTab(0);
      return;
    }

    setIsSubmitting(true);
    setUploadProgress(0);
    const formData = new FormData();

    Object.keys(form).forEach((key) => {
      if (form[key] !== '' && form[key] !== undefined && form[key] !== null) {
        if (key === 'isPublished') {
          formData.append(key, form[key] ? 'true' : 'false');
        } else {
          formData.append(key, typeof form[key] === 'string' ? form[key].trim() : form[key]);
        }
      }
    });

    const cleanedHighlights = highlights.map((h) => h.trim()).filter(Boolean);
    const cleanedFaqs = faqs
      .filter((faq) => faq.question?.trim() || faq.answer?.trim())
      .map((faq) => ({
        question: (faq.question || '').trim(),
        answer: (faq.answer || '').trim(),
      }));

    formData.append('highlights', JSON.stringify(cleanedHighlights));
    formData.append('faqs', JSON.stringify(cleanedFaqs));

    const topicFilesToUpload = [];
    const processedSteps = steps
      .filter((step) => step.title?.trim() || (step.topics && step.topics.length > 0))
      .map((step) => {
        const cleanedTopics = (step.topics || [])
          .filter(
            (topic) =>
              topic.title?.trim() ||
              topic.description?.trim() ||
              topic.videoFile ||
              topic.video
          )
          .map((topic) => {
            if (topic.videoFile) {
              topicFilesToUpload.push(topic.videoFile);
            }
            return {
              title: (topic.title || '').trim(),
              description: topic.description || '',
              isPreview: Boolean(topic.isPreview),
              isLive: Boolean(topic.isLive),
              meetDateTime: topic.meetDateTime || '',
              meetDuration: topic.meetDuration || '60',
              video: topic.video || '',
              meetLink: topic.meetLink || '',
              meetingId: topic.meetingId || '',
            };
          });

        return {
          title: (step.title || '').trim(),
          duration: step.duration || '',
          isSpecialization: Boolean(step.isSpecialization),
          topics: cleanedTopics,
        };
      });

    formData.append('steps', JSON.stringify(processedSteps));

    Object.keys(files).forEach((key) => {
      if (files[key]) {
        formData.append(key, files[key]);
      }
    });

    topicFilesToUpload.forEach((videoFile) => {
      formData.append('topicVideos', videoFile);
    });

    try {
      const config = {
        headers: authHeaders(),
        onUploadProgress: (progressEvent) => {
          if (progressEvent.total) {
            const pct = Math.round((progressEvent.loaded * 100) / progressEvent.total);
            setUploadProgress(pct);
          }
        },
      };

      let response;
      if (editId) {
        response = await api.put(`/admin/course/${editId}`, formData, config);
      } else {
        response = await api.post('/admin/course', formData, config);
      }

      if (response.data?.success === false) {
        const msg = response.data?.message || 'Failed to save course';
        setSubmitError(msg);
        showToast(msg, 'error');
        return;
      }

      const wasEdit = Boolean(editId);
      closeModal();
      fetchCourses();
      showToast(wasEdit ? 'Course updated successfully' : 'Course created successfully');
    } catch (error) {
      console.error('Error saving course:', error.response?.status, error.response?.data || error);
      if (error.response?.status === 401) {
        clearAuthAndRedirect();
      } else {
        const msg = extractErrorMessage(error, 'Failed to save course');
        setSubmitError(msg);
        showToast(msg, 'error');
        modalBodyRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } finally {
      setIsSubmitting(false);
      setUploadProgress(null);
    }
  };

  // ==================== MODAL CONTROLS ====================
  const openCreate = () => {
    resetForm();
    setModalOpen(true);
  };

  const openEdit = (course) => {
    setEditId(course._id);
    setForm({
      title: course.title || '',
      subtitle: course.subtitle || '',
      description: course.description || '',
      about: course.about || '',
      category: course.category?._id || course.category || '',
      subcategory: course.subcategory?._id || course.subcategory || '',
      level: course.level || '',
      instituteName: course.instituteName || '',
      duration: course.duration || '',
      emi: course.emi || '',
      admissionDeadline: course.admissionDeadline ? course.admissionDeadline.split('T')[0] : '',
      rating: course.rating || '',
      totalRatings: course.totalRatings || '',
      totalStudents: course.totalStudents || '',
      isPublished: course.isPublished || false,
    });
    setHighlights(course.highlights || []);
    setSteps((course.steps || []).map((s) => ({ ...s, topics: s.topics || [] })));
    setFaqs(course.faqs || []);
    setFiles({});
    setFileNames({});
    setSubmitError('');
    setExistingMedia({
      thumbnail: course.thumbnail?.url || '',
      bannerImage: course.bannerImage?.url || '',
      video: course.video?.url || '',
      instituteLogo: course.instituteLogo?.url || '',
      certificateSampleImage: course.certificateSampleImage?.url || '',
    });
    setModalOpen(true);
    setActiveTab(0);
  };

  const resetForm = () => {
    setForm({
      title: '',
      subtitle: '',
      description: '',
      about: '',
      category: '',
      subcategory: '',
      level: '',
      instituteName: '',
      duration: '',
      emi: '',
      admissionDeadline: '',
      rating: '',
      totalRatings: '',
      totalStudents: '',
      isPublished: false,
    });
    setHighlights([]);
    setNewHighlight('');
    setSteps([]);
    setFaqs([]);
    setFiles({});
    setFileNames({});
    setExistingMedia({});
    setSubmitError('');
    setEditId(null);
    setActiveTab(0);
  };

  const closeModal = () => {
    if (isSubmitting) return;
    setModalOpen(false);
    resetForm();
  };

  // ==================== DELETE ====================
  const handleDelete = async (id) => {
    if (!window.confirm('Delete this course? This action cannot be undone.')) return;
    try {
      await api.delete(`/admin/course/${id}`, { headers: authHeaders() });
      fetchCourses();
      showToast('Course deleted successfully');
    } catch (error) {
      console.error('Delete error:', error);
      if (error.response?.status === 401) {
        clearAuthAndRedirect();
      } else {
        showToast('Failed to delete course', 'error');
      }
    }
  };

  // ==================== FILTERING ====================
  const filteredCourses = courses.filter((course) => {
    const matchesStatus =
      statusFilter === 'all' ||
      (statusFilter === 'published' && course.isPublished) ||
      (statusFilter === 'draft' && !course.isPublished);

    if (!matchesStatus) return false;

    const query = search.trim().toLowerCase();
    if (!query) return true;

    return (
      course.title?.toLowerCase().includes(query) ||
      course.category?.name?.toLowerCase().includes(query) ||
      course.subtitle?.toLowerCase().includes(query)
    );
  });

  const publishedCount = courses.filter((c) => c.isPublished).length;
  const draftCount = courses.length - publishedCount;

  // ==================== RENDER ====================
  return (
    <div className="cm-page">
      <style>{`
        .cm-page {
          width: 100%;
          max-width: 1120px;
          min-width: 0;
          margin: 0 auto;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
          color: #111827;
        }
        .cm-page *, .cm-modal * {
          box-sizing: border-box;
        }

        .cm-toast {
          position: fixed;
          bottom: 24px;
          right: 24px;
          max-width: calc(100vw - 32px);
          z-index: 1200;
          padding: 12px 18px;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 500;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.14);
          animation: cmSlideUp 0.2s ease-out;
        }
        .cm-toast-success {
          background: #111827;
          color: #ffffff;
        }
        .cm-toast-error {
          background: #dc2626;
          color: #ffffff;
        }
        .cm-error-banner {
          padding: 11px 14px;
          border-radius: 8px;
          background: #fef2f2;
          border: 1px solid #fecaca;
          color: #b91c1c;
          font-size: 13px;
          font-weight: 500;
          line-height: 1.4;
        }
        @keyframes cmSlideUp {
          from { transform: translateY(12px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }

        .cm-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          flex-wrap: wrap;
          padding-bottom: 18px;
          margin-bottom: 20px;
          border-bottom: 1px solid #e5e7eb;
        }
        .cm-header-text {
          min-width: 0;
          flex: 1 1 240px;
        }
        .cm-title {
          font-size: 22px;
          font-weight: 600;
          color: #111827;
          margin: 0;
          letter-spacing: -0.01em;
        }
        .cm-subtitle {
          font-size: 13px;
          color: #6b7280;
          margin: 4px 0 0;
        }

        .cm-btn {
          min-height: 38px;
          padding: 0 16px;
          border-radius: 8px;
          font-size: 13.5px;
          font-weight: 500;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          transition: background-color 0.15s, border-color 0.15s, color 0.15s, transform 0.1s;
          border: 1px solid transparent;
          white-space: nowrap;
          touch-action: manipulation;
        }
        .cm-btn:active:not(:disabled) {
          transform: scale(0.99);
        }
        .cm-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }
        .cm-btn-primary {
          background: linear-gradient(135deg, #f39c12 0%, #e67e22 100%);
          color: #ffffff;
          box-shadow: 0 2px 8px rgba(243, 156, 18, 0.25);
        }
        .cm-btn-primary:hover:not(:disabled) {
          background: linear-gradient(135deg, #e67e22 0%, #d35400 100%);
        }
        .cm-btn-secondary {
          background: #ffffff;
          color: #374151;
          border-color: #d1d5db;
        }
        .cm-btn-secondary:hover:not(:disabled) {
          background: #f9fafb;
          border-color: #9ca3af;
        }
        .cm-btn-ghost {
          background: transparent;
          color: #4b5563;
        }
        .cm-btn-ghost:hover:not(:disabled) {
          background: #f3f4f6;
          color: #111827;
        }
        .cm-btn-danger-outline {
          background: #ffffff;
          color: #6b7280;
          border-color: #e5e7eb;
        }
        .cm-btn-danger-outline:hover:not(:disabled) {
          background: #fef2f2;
          color: #dc2626;
          border-color: #fecaca;
        }
        .cm-btn-sm {
          min-height: 34px;
          padding: 0 12px;
          font-size: 12.5px;
          border-radius: 6px;
        }

        .cm-stats {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 14px;
          margin-bottom: 20px;
        }
        .cm-stat-card {
          background: #ffffff;
          border: 1px solid #e5e7eb;
          border-radius: 10px;
          padding: 16px 18px;
          min-width: 0;
        }
        .cm-stat-label {
          font-size: 12px;
          font-weight: 500;
          color: #6b7280;
          display: block;
          margin-bottom: 6px;
        }
        .cm-stat-value {
          font-size: 24px;
          font-weight: 600;
          color: #111827;
          font-variant-numeric: tabular-nums;
          line-height: 1.2;
        }

        .cm-toolbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          flex-wrap: wrap;
          margin-bottom: 16px;
        }
        .cm-search-wrap {
          position: relative;
          flex: 1 1 260px;
          min-width: 0;
          max-width: 440px;
        }
        .cm-search-icon {
          position: absolute;
          left: 12px;
          top: 50%;
          transform: translateY(-50%);
          color: #9ca3af;
          pointer-events: none;
          display: flex;
        }
        .cm-search-input {
          width: 100%;
          height: 40px;
          padding: 0 12px 0 36px;
          border: 1px solid #d1d5db;
          border-radius: 8px;
          font-size: 14px;
          color: #111827;
          background: #ffffff;
          outline: none;
          transition: border-color 0.15s, box-shadow 0.15s;
        }
        .cm-search-input:focus {
          border-color: #f39c12;
          box-shadow: 0 0 0 3px rgba(243, 156, 18, 0.16);
        }

        .cm-filter-group {
          display: inline-flex;
          background: #f3f4f6;
          padding: 3px;
          border-radius: 8px;
          border: 1px solid #e5e7eb;
          max-width: 100%;
        }
        .cm-filter-btn {
          min-height: 32px;
          padding: 0 12px;
          border: none;
          background: transparent;
          border-radius: 6px;
          font-size: 12.5px;
          font-weight: 500;
          color: #6b7280;
          cursor: pointer;
          transition: all 0.15s;
          white-space: nowrap;
          touch-action: manipulation;
        }
        .cm-filter-btn.active {
          background: #ffffff;
          color: #111827;
          box-shadow: 0 1px 2px rgba(0, 0, 0, 0.06);
        }

        .cm-list {
          background: #ffffff;
          border: 1px solid #e5e7eb;
          border-radius: 10px;
          overflow: hidden;
        }
        .cm-table-wrap {
          width: 100%;
          overflow-x: auto;
        }
        .cm-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
        }
        .cm-table th {
          padding: 11px 16px;
          font-size: 11.5px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.04em;
          color: #6b7280;
          background: #f9fafb;
          border-bottom: 1px solid #e5e7eb;
          white-space: nowrap;
        }
        .cm-table th.cm-th-right {
          text-align: right;
        }
        .cm-table td {
          padding: 14px 16px;
          border-bottom: 1px solid #f3f4f6;
          vertical-align: middle;
          font-size: 13px;
          color: #374151;
        }
        .cm-table tbody tr:last-child td {
          border-bottom: none;
        }
        .cm-table tbody tr:hover {
          background: #f9fafb;
        }
        .cm-cell-course {
          display: flex;
          align-items: center;
          gap: 12px;
          min-width: 240px;
          max-width: 380px;
        }
        .cm-course-text {
          min-width: 0;
          flex: 1;
        }
        .cm-mobile-list {
          display: none;
        }
        .cm-course-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          padding: 16px 20px;
          border-bottom: 1px solid #f3f4f6;
          transition: background-color 0.12s;
        }
        .cm-course-row:last-child {
          border-bottom: none;
        }
        .cm-course-row:hover {
          background: #f9fafb;
        }
        .cm-course-main {
          display: flex;
          align-items: center;
          gap: 14px;
          flex: 1;
          min-width: 0;
        }
        .cm-thumb {
          width: 64px;
          height: 44px;
          border-radius: 6px;
          border: 1px solid #e5e7eb;
          background: #f3f4f6;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          flex-shrink: 0;
          color: #9ca3af;
        }
        .cm-thumb img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .cm-course-info {
          min-width: 0;
          flex: 1;
        }
        .cm-course-title {
          font-size: 14px;
          font-weight: 600;
          color: #111827;
          margin: 0;
          word-break: break-word;
          line-height: 1.35;
        }
        .cm-course-sub {
          font-size: 12.5px;
          color: #6b7280;
          margin: 2px 0 0;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .cm-curriculum-main {
          font-size: 13px;
          color: #111827;
          font-weight: 500;
          white-space: nowrap;
        }
        .cm-curriculum-sub {
          font-size: 12px;
          color: #6b7280;
          margin-top: 2px;
        }
        .cm-meta-row {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 6px 12px;
          font-size: 12px;
          color: #6b7280;
          margin-top: 6px;
        }
        .cm-status-pill {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          height: 24px;
          padding: 0 10px;
          border-radius: 999px;
          font-size: 12px;
          font-weight: 500;
          white-space: nowrap;
        }
        .cm-status-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: currentColor;
        }
        .cm-badge-published {
          background: #ecfdf3;
          color: #15803d;
        }
        .cm-badge-draft {
          background: #f3f4f6;
          color: #4b5563;
        }
        .cm-level-pill {
          display: inline-flex;
          align-items: center;
          height: 24px;
          padding: 0 9px;
          border-radius: 6px;
          font-size: 12px;
          font-weight: 500;
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          color: #334155;
          white-space: nowrap;
        }
        .cm-row-actions {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 8px;
          flex-shrink: 0;
        }

        .cm-empty {
          padding: 56px 24px;
          text-align: center;
          color: #6b7280;
        }
        .cm-empty-icon {
          width: 52px;
          height: 52px;
          margin: 0 auto 12px;
          border-radius: 12px;
          background: #f3f4f6;
          color: #6b7280;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .cm-empty h3 {
          font-size: 15px;
          font-weight: 600;
          color: #111827;
          margin: 0 0 4px;
        }
        .cm-empty p {
          font-size: 13px;
          color: #6b7280;
          margin: 0;
        }

        /* ==================== MODAL ==================== */
        .cm-overlay {
          position: fixed;
          inset: 0;
          background: rgba(17, 24, 39, 0.54);
          backdrop-filter: blur(2px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          z-index: 1050;
        }
        .cm-modal {
          background: #ffffff;
          width: 100%;
          max-width: 840px;
          max-height: min(90vh, 880px);
          border-radius: 12px;
          border: 1px solid #e5e7eb;
          box-shadow: 0 24px 48px -12px rgba(17, 24, 39, 0.22);
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }
        .cm-modal-header {
          padding: 16px 24px;
          border-bottom: 1px solid #e5e7eb;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          flex-shrink: 0;
          background: #ffffff;
        }
        .cm-modal-title {
          font-size: 17px;
          font-weight: 600;
          color: #111827;
          margin: 0;
        }
        .cm-modal-step {
          font-size: 12.5px;
          color: #6b7280;
          margin: 2px 0 0;
        }
        .cm-close-btn {
          width: 36px;
          height: 36px;
          border-radius: 8px;
          border: 1px solid transparent;
          background: transparent;
          color: #6b7280;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          flex-shrink: 0;
          transition: background-color 0.15s, color 0.15s;
          touch-action: manipulation;
        }
        .cm-close-btn:hover:not(:disabled) {
          background: #f3f4f6;
          color: #111827;
        }

        .cm-stepper {
          display: flex;
          align-items: flex-start;
          padding: 18px 24px 16px;
          background: #fafbfc;
          border-bottom: 1px solid #e8ecf1;
          overflow-x: auto;
          overflow-y: hidden;
          flex-shrink: 0;
          scrollbar-width: none;
          -webkit-overflow-scrolling: touch;
        }
        .cm-stepper::-webkit-scrollbar {
          display: none;
        }
        .cm-step {
          flex: 1 1 0;
          min-width: 136px;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          text-align: left;
          background: transparent;
          border: none;
          padding: 0;
          cursor: pointer;
          touch-action: manipulation;
        }
        .cm-step-last {
          flex: 0 0 auto;
          min-width: 108px;
        }
        .cm-step-top {
          display: flex;
          align-items: center;
          width: 100%;
          margin-bottom: 10px;
        }
        .cm-step-circle {
          width: 36px;
          height: 36px;
          border-radius: 999px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          transition: all 0.2s ease;
        }
        .cm-step-circle-inner {
          width: 100%;
          height: 100%;
          border-radius: 999px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .cm-step-completed .cm-step-circle {
          background: #2ecc71;
          color: #ffffff;
        }
        .cm-step-active .cm-step-circle {
          padding: 3px;
          border: 2px solid #f39c12;
          background: #ffffff;
        }
        .cm-step-active .cm-step-circle-inner {
          background: linear-gradient(135deg, #f39c12 0%, #e67e22 100%);
          color: #ffffff;
        }
        .cm-step-pending .cm-step-circle {
          border: 2px solid #d1d5db;
          background: #ffffff;
          color: #9ca3af;
        }
        .cm-step:hover .cm-step-pending .cm-step-circle,
        .cm-step-pending:hover .cm-step-circle {
          border-color: #9ca3af;
          color: #6b7280;
        }
        .cm-step-line {
          flex: 1;
          height: 2.5px;
          margin: 0 10px;
          border-radius: 999px;
          background: #e5e7eb;
          transition: background 0.2s ease;
        }
        .cm-step-completed .cm-step-line {
          background: #2ecc71;
        }
        .cm-step-active .cm-step-line {
          background: linear-gradient(to right, #f39c12 50%, #e5e7eb 50%);
        }
        .cm-step-kicker {
          font-size: 10.5px;
          font-weight: 600;
          letter-spacing: 0.06em;
          color: #95a5a6;
          text-transform: uppercase;
          line-height: 1.2;
        }
        .cm-step-title {
          font-size: 13.5px;
          font-weight: 600;
          color: #2c3e50;
          margin: 3px 0 8px;
          white-space: nowrap;
        }
        .cm-step-pending .cm-step-title {
          color: #4b5563;
        }
        .cm-step-status {
          display: inline-flex;
          align-items: center;
          height: 22px;
          padding: 0 10px;
          border-radius: 999px;
          font-size: 11px;
          font-weight: 600;
          white-space: nowrap;
          line-height: 1;
        }
        .cm-step-completed .cm-step-status {
          background: #eafaf1;
          color: #16a34a;
        }
        .cm-step-active .cm-step-status {
          background: #fef9e7;
          color: #e67e22;
          border: 1px solid #fdebd0;
        }
        .cm-step-pending .cm-step-status {
          background: #ffffff;
          color: #9ca3af;
          border: 1px solid #d1d5db;
        }

        .cm-modal-form {
          display: flex;
          flex-direction: column;
          flex: 1;
          min-height: 0;
        }
        .cm-modal-body {
          flex: 1;
          overflow-y: auto;
          overflow-x: hidden;
          padding: 22px 24px;
          display: flex;
          flex-direction: column;
          gap: 18px;
          -webkit-overflow-scrolling: touch;
        }

        .cm-grid-2 {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 16px;
        }
        .cm-field {
          display: flex;
          flex-direction: column;
          gap: 6px;
          min-width: 0;
        }
        .cm-label {
          font-size: 13px;
          font-weight: 500;
          color: #374151;
        }
        .cm-req {
          color: #dc2626;
          margin-left: 2px;
        }
        .cm-input, .cm-select, .cm-textarea {
          width: 100%;
          min-width: 0;
          border: 1px solid #d1d5db;
          border-radius: 8px;
          font-size: 14px;
          color: #111827;
          background: #ffffff;
          outline: none;
          font-family: inherit;
          transition: border-color 0.15s, box-shadow 0.15s;
        }
        .cm-input, .cm-select {
          height: 40px;
          padding: 0 12px;
        }
        .cm-select:disabled {
          background: #f3f4f6;
          color: #9ca3af;
          cursor: not-allowed;
        }
        .cm-textarea {
          padding: 10px 12px;
          resize: vertical;
          min-height: 84px;
          line-height: 1.5;
        }
        .cm-input:focus, .cm-select:focus, .cm-textarea:focus {
          border-color: #f39c12;
          box-shadow: 0 0 0 3px rgba(243, 156, 18, 0.16);
        }
        .cm-hint {
          font-size: 12px;
          color: #6b7280;
        }

        .cm-inline-row {
          display: flex;
          gap: 8px;
          align-items: center;
          min-width: 0;
        }
        .cm-highlight-add-btn {
          min-width: 76px;
          flex-shrink: 0;
          height: 40px;
        }
        .cm-chips {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin-top: 4px;
        }
        .cm-chip {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 5px 10px;
          background: #f3f4f6;
          border: 1px solid #e5e7eb;
          color: #1f2937;
          border-radius: 6px;
          font-size: 12.5px;
          max-width: 100%;
          word-break: break-word;
        }
        .cm-chip-remove {
          border: none;
          background: none;
          color: #6b7280;
          cursor: pointer;
          padding: 2px;
          display: inline-flex;
          align-items: center;
          flex-shrink: 0;
        }
        .cm-chip-remove:hover {
          color: #111827;
        }

        .cm-upload-card {
          border: 1px dashed #d1d5db;
          border-radius: 10px;
          padding: 14px 16px;
          background: #f9fafb;
          display: flex;
          flex-direction: column;
          gap: 8px;
          min-width: 0;
          transition: border-color 0.15s, background-color 0.15s;
        }
        .cm-upload-card:hover {
          border-color: #9ca3af;
          background: #f3f4f6;
        }
        .cm-upload-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
        }
        .cm-upload-trigger {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          min-height: 34px;
          padding: 0 12px;
          border-radius: 6px;
          border: 1px solid #d1d5db;
          background: #ffffff;
          color: #374151;
          font-size: 12.5px;
          font-weight: 500;
          cursor: pointer;
          white-space: nowrap;
          flex-shrink: 0;
          touch-action: manipulation;
        }
        .cm-upload-trigger:hover {
          background: #f9fafb;
        }
        .cm-upload-trigger input {
          display: none;
        }
        .cm-file-selected {
          font-size: 12px;
          color: #15803d;
          font-weight: 500;
          word-break: break-all;
        }

        .cm-publish-box {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 14px 16px;
          border: 1px solid #e5e7eb;
          border-radius: 10px;
          background: #f9fafb;
          cursor: pointer;
        }
        .cm-publish-title {
          font-size: 13.5px;
          font-weight: 500;
          color: #111827;
        }
        .cm-publish-desc {
          font-size: 12px;
          color: #6b7280;
          margin-top: 2px;
        }

        .cm-section-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          flex-wrap: wrap;
        }
        .cm-section-title {
          font-size: 14px;
          font-weight: 600;
          color: #111827;
          margin: 0;
        }
        .cm-empty-box {
          border: 1px dashed #d1d5db;
          border-radius: 10px;
          padding: 28px 16px;
          text-align: center;
          font-size: 13px;
          color: #6b7280;
          background: #f9fafb;
        }

        .cm-module-card {
          border: 1px solid #e5e7eb;
          border-radius: 10px;
          background: #ffffff;
          overflow: hidden;
        }
        .cm-module-head {
          padding: 12px 14px;
          background: #f9fafb;
          border-bottom: 1px solid #e5e7eb;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          flex-wrap: wrap;
        }
        .cm-module-inputs {
          display: flex;
          align-items: center;
          gap: 8px;
          flex: 1 1 260px;
          flex-wrap: wrap;
          min-width: 0;
        }
        .cm-module-index {
          font-size: 12px;
          font-weight: 600;
          color: #374151;
          background: #e5e7eb;
          padding: 4px 8px;
          border-radius: 6px;
          white-space: nowrap;
        }
        .cm-module-title-input {
          flex: 1 1 160px;
          min-width: 0;
        }
        .cm-module-duration-input {
          width: 110px;
        }
        .cm-module-actions {
          display: flex;
          align-items: center;
          gap: 8px;
          flex-shrink: 0;
        }
        .cm-input-sm {
          height: 36px;
          padding: 0 10px;
          border: 1px solid #d1d5db;
          border-radius: 6px;
          font-size: 13px;
          color: #111827;
          background: #ffffff;
          outline: none;
          min-width: 0;
        }
        .cm-input-sm:focus {
          border-color: #f39c12;
        }
        .cm-check-label {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 12.5px;
          color: #374151;
          cursor: pointer;
          user-select: none;
          white-space: nowrap;
        }
        .cm-topics-wrap {
          padding: 12px 14px;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .cm-topic-card {
          border: 1px solid #e5e7eb;
          border-left: 3px solid #f39c12;
          border-radius: 8px;
          padding: 12px;
          background: #ffffff;
          display: flex;
          flex-direction: column;
          gap: 8px;
          min-width: 0;
        }
        .cm-topic-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          flex-wrap: wrap;
        }
        .cm-topic-title-input {
          flex: 1 1 180px;
          min-width: 0;
        }
        .cm-topic-controls {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-wrap: wrap;
        }
        .cm-meet-row {
          display: flex;
          align-items: center;
          gap: 8px;
          flex-wrap: wrap;
          padding: 8px 10px;
          background: #f9fafb;
          border-radius: 6px;
          border: 1px solid #e5e7eb;
        }
        .cm-meet-link {
          font-size: 12px;
          color: #166534;
          background: #dcfce7;
          padding: 4px 10px;
          border-radius: 6px;
          text-decoration: none;
          font-weight: 500;
        }
        .cm-meet-pending {
          font-size: 12px;
          color: #92400e;
        }
        .cm-topic-video-row {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-wrap: wrap;
        }
        .cm-faq-card {
          border: 1px solid #e5e7eb;
          border-radius: 8px;
          padding: 12px;
          background: #f9fafb;
          display: flex;
          align-items: flex-start;
          gap: 10px;
        }
        .cm-faq-fields {
          flex: 1;
          min-width: 0;
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 10px;
        }

        .cm-modal-footer {
          padding: 14px 24px;
          border-top: 1px solid #e5e7eb;
          background: #f9fafb;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          flex-shrink: 0;
        }
        .cm-footer-right {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        /* Tablet */
        @media (max-width: 900px) {
          .cm-stats {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 768px) {
          .cm-table-wrap {
            display: none;
          }
          .cm-mobile-list {
            display: block;
          }
        }

        /* Mobile */
        @media (max-width: 640px) {
          .cm-toast {
            left: 16px;
            right: 16px;
            bottom: 16px;
            text-align: center;
          }
          .cm-header-cta {
            width: 100%;
            min-height: 42px;
          }
          .cm-stats {
            gap: 10px;
          }
          .cm-stat-card {
            padding: 12px 14px;
          }
          .cm-stat-value {
            font-size: 20px;
          }
          .cm-search-wrap {
            flex: 1 1 100%;
            max-width: none;
          }
          .cm-filter-group {
            width: 100%;
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
          .cm-filter-btn {
            padding: 0 6px;
            text-align: center;
          }
          .cm-course-row {
            flex-direction: column;
            align-items: stretch;
            padding: 14px 16px;
            gap: 12px;
          }
          .cm-row-actions {
            width: 100%;
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 8px;
          }
          .cm-row-actions .cm-btn {
            width: 100%;
            min-height: 38px;
          }

          /* Full-screen mobile modal sheet */
          .cm-overlay {
            padding: 0;
            align-items: stretch;
          }
          .cm-modal {
            max-width: 100%;
            height: 100dvh;
            max-height: 100dvh;
            border-radius: 0;
            border: none;
          }
          .cm-modal-header {
            padding: 14px 16px;
          }
          .cm-stepper {
            padding: 14px 16px 12px;
          }
          .cm-step {
            min-width: 122px;
          }
          .cm-step-last {
            min-width: 96px;
          }
          .cm-step-circle {
            width: 32px;
            height: 32px;
          }
          .cm-modal-body {
            padding: 16px;
            gap: 14px;
          }
          .cm-grid-2, .cm-faq-fields {
            grid-template-columns: 1fr;
            gap: 12px;
          }
          .cm-input, .cm-select, .cm-textarea, .cm-input-sm, .cm-search-input {
            font-size: 16px;
          }
          .cm-upload-top {
            flex-direction: column;
            align-items: stretch;
          }
          .cm-upload-trigger {
            width: 100%;
            min-height: 38px;
          }
          .cm-section-bar .cm-btn {
            width: 100%;
            min-height: 38px;
          }
          .cm-module-head {
            flex-direction: column;
            align-items: stretch;
          }
          .cm-module-inputs {
            width: 100%;
          }
          .cm-module-duration-input {
            flex: 1 1 100px;
            width: auto;
          }
          .cm-module-actions {
            width: 100%;
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
          .cm-module-actions .cm-btn {
            width: 100%;
            min-height: 36px;
          }
          .cm-topic-head {
            flex-direction: column;
            align-items: stretch;
          }
          .cm-topic-controls {
            justify-content: space-between;
            width: 100%;
          }
          .cm-meet-row input {
            width: 100% !important;
          }
          .cm-faq-card {
            flex-direction: column;
            align-items: stretch;
          }
          .cm-faq-card .cm-close-btn {
            align-self: flex-end;
          }

          .cm-modal-footer {
            padding: 12px 16px max(12px, env(safe-area-inset-bottom));
            flex-direction: column-reverse;
            align-items: stretch;
            gap: 8px;
          }
          .cm-footer-cancel {
            width: 100%;
            min-height: 40px;
          }
          .cm-footer-right {
            width: 100%;
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
          }
          .cm-footer-right .cm-btn {
            flex: 1 1 120px;
            min-height: 42px;
          }
        }

        @media (max-width: 380px) {
          .cm-stats {
            grid-template-columns: 1fr;
          }
          .cm-course-main {
            align-items: flex-start;
          }
          .cm-thumb {
            width: 56px;
            height: 40px;
          }
        }
      `}</style>

      {toast && (
        <div className={`cm-toast cm-toast-${toast.type}`} role="status">
          {toast.message}
        </div>
      )}

      {/* Page Header */}
      <div className="cm-header">
        <div className="cm-header-text">
          <h1 className="cm-title">Courses</h1>
          <p className="cm-subtitle">Create, organize, and publish courses, modules, and lessons.</p>
        </div>
        <button type="button" className="cm-btn cm-btn-primary cm-header-cta" onClick={openCreate}>
          <PlusIcon /> Create Course
        </button>
      </div>

      {/* Stats */}
      <div className="cm-stats">
        <div className="cm-stat-card">
          <span className="cm-stat-label">Total Courses</span>
          <span className="cm-stat-value">{courses.length}</span>
        </div>
        <div className="cm-stat-card">
          <span className="cm-stat-label">Published</span>
          <span className="cm-stat-value">{publishedCount}</span>
        </div>
        <div className="cm-stat-card">
          <span className="cm-stat-label">Drafts</span>
          <span className="cm-stat-value">{draftCount}</span>
        </div>
        <div className="cm-stat-card">
          <span className="cm-stat-label">Categories</span>
          <span className="cm-stat-value">{categories.length}</span>
        </div>
      </div>

      {/* Search & Status Filter */}
      <div className="cm-toolbar">
        <div className="cm-search-wrap">
          <span className="cm-search-icon">
            <SearchIcon />
          </span>
          <input
            type="text"
            placeholder="Search by course title, category, or subtitle..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="cm-search-input"
          />
        </div>

        <div className="cm-filter-group">
          <button
            type="button"
            className={`cm-filter-btn ${statusFilter === 'all' ? 'active' : ''}`}
            onClick={() => setStatusFilter('all')}
          >
            All ({courses.length})
          </button>
          <button
            type="button"
            className={`cm-filter-btn ${statusFilter === 'published' ? 'active' : ''}`}
            onClick={() => setStatusFilter('published')}
          >
            Published ({publishedCount})
          </button>
          <button
            type="button"
            className={`cm-filter-btn ${statusFilter === 'draft' ? 'active' : ''}`}
            onClick={() => setStatusFilter('draft')}
          >
            Drafts ({draftCount})
          </button>
        </div>
      </div>

      {/* Course List */}
      <div className="cm-list">
        {loading ? (
          <div className="cm-empty">
            <p>Loading courses...</p>
          </div>
        ) : filteredCourses.length === 0 ? (
          <div className="cm-empty">
            <div className="cm-empty-icon">
              <BookIcon />
            </div>
            <h3>No courses found</h3>
            <p>
              {search || statusFilter !== 'all'
                ? 'Try adjusting your search or filter.'
                : 'Click "Create Course" to add your first course.'}
            </p>
          </div>
        ) : (
          <>
            <div className="cm-table-wrap">
              <table className="cm-table">
                <thead>
                  <tr>
                    <th>Course</th>
                    <th>Category</th>
                    <th>Curriculum</th>
                    <th>Level</th>
                    <th>Status</th>
                    <th className="cm-th-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredCourses.map((course) => {
                    const moduleCount = course.steps?.length || 0;
                    const topicCount =
                      course.steps?.reduce((acc, s) => acc + (s.topics?.length || 0), 0) || 0;
                    const moduleLabel = `${moduleCount} ${moduleCount === 1 ? 'module' : 'modules'}`;
                    const topicLabel = `${topicCount} ${topicCount === 1 ? 'topic' : 'topics'}`;

                    return (
                      <tr key={course._id}>
                        <td>
                          <div className="cm-cell-course">
                            <div className="cm-thumb">
                              {course.thumbnail?.url ? (
                                <img src={course.thumbnail.url} alt={course.title} />
                              ) : (
                                <ImageIcon />
                              )}
                            </div>
                            <div className="cm-course-text">
                              <h3 className="cm-course-title">{course.title}</h3>
                              {course.subtitle && (
                                <p className="cm-course-sub" title={course.subtitle}>
                                  {course.subtitle}
                                </p>
                              )}
                            </div>
                          </div>
                        </td>
                        <td>
                          <span>{course.category?.name || 'Uncategorized'}</span>
                          {course.subcategory && (
                            <div className="cm-curriculum-sub">{course.subcategory.name}</div>
                          )}
                        </td>
                        <td>
                          <div className="cm-curriculum-main">
                            {moduleLabel} · {topicLabel}
                          </div>
                          {course.rating ? (
                            <div className="cm-curriculum-sub">Rating {course.rating}/5</div>
                          ) : null}
                        </td>
                        <td>
                          {course.level ? (
                            <span className="cm-level-pill">{course.level}</span>
                          ) : (
                            <span className="cm-hint">—</span>
                          )}
                        </td>
                        <td>
                          <span
                            className={`cm-status-pill ${
                              course.isPublished ? 'cm-badge-published' : 'cm-badge-draft'
                            }`}
                          >
                            <span className="cm-status-dot" />
                            {course.isPublished ? 'Published' : 'Draft'}
                          </span>
                        </td>
                        <td>
                          <div className="cm-row-actions">
                            <button
                              type="button"
                              className="cm-btn cm-btn-secondary cm-btn-sm"
                              onClick={() => openEdit(course)}
                            >
                              <EditIcon /> Edit
                            </button>
                            <button
                              type="button"
                              className="cm-btn cm-btn-danger-outline cm-btn-sm"
                              onClick={() => handleDelete(course._id)}
                            >
                              <TrashIcon /> Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="cm-mobile-list">
              {filteredCourses.map((course) => {
                const moduleCount = course.steps?.length || 0;
                const topicCount =
                  course.steps?.reduce((acc, s) => acc + (s.topics?.length || 0), 0) || 0;
                const moduleLabel = `${moduleCount} ${moduleCount === 1 ? 'module' : 'modules'}`;
                const topicLabel = `${topicCount} ${topicCount === 1 ? 'topic' : 'topics'}`;

                return (
                  <div key={course._id} className="cm-course-row">
                    <div className="cm-course-main">
                      <div className="cm-thumb">
                        {course.thumbnail?.url ? (
                          <img src={course.thumbnail.url} alt={course.title} />
                        ) : (
                          <ImageIcon />
                        )}
                      </div>
                      <div className="cm-course-info">
                        <h3 className="cm-course-title">{course.title}</h3>
                        {course.subtitle && <p className="cm-course-sub">{course.subtitle}</p>}
                        <div className="cm-meta-row">
                          <span
                            className={`cm-status-pill ${
                              course.isPublished ? 'cm-badge-published' : 'cm-badge-draft'
                            }`}
                          >
                            <span className="cm-status-dot" />
                            {course.isPublished ? 'Published' : 'Draft'}
                          </span>
                          {course.level && <span className="cm-level-pill">{course.level}</span>}
                          <span>
                            {course.category?.name || 'Uncategorized'}
                            {course.subcategory ? ` / ${course.subcategory.name}` : ''}
                          </span>
                          <span>
                            {moduleLabel} · {topicLabel}
                          </span>
                          {course.rating ? <span>Rating {course.rating}/5</span> : null}
                        </div>
                      </div>
                    </div>

                    <div className="cm-row-actions">
                      <button
                        type="button"
                        className="cm-btn cm-btn-secondary cm-btn-sm"
                        onClick={() => openEdit(course)}
                      >
                        <EditIcon /> Edit
                      </button>
                      <button
                        type="button"
                        className="cm-btn cm-btn-danger-outline cm-btn-sm"
                        onClick={() => handleDelete(course._id)}
                      >
                        <TrashIcon /> Delete
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>

      {/* Create / Edit Modal */}
      {modalOpen && (
        <div
          className="cm-overlay"
          onClick={(e) => e.target === e.currentTarget && !isSubmitting && closeModal()}
        >
          <div className="cm-modal" role="dialog" aria-modal="true">
            <div className="cm-modal-header">
              <div>
                <h2 className="cm-modal-title">
                  {editId ? 'Edit Course' : 'Create New Course'}
                </h2>
                <p className="cm-modal-step">
                  Step {activeTab + 1} of {TABS.length} — {TABS[activeTab].label}
                </p>
              </div>
              <button
                type="button"
                className="cm-close-btn"
                onClick={closeModal}
                disabled={isSubmitting}
                aria-label="Close modal"
              >
                <CloseIcon />
              </button>
            </div>

            {/* Multi-Step Progress */}
            <div className="cm-stepper" role="tablist" aria-label="Course creation steps">
              {TABS.map((tab, index) => {
                const completed = isStepCompleted(index);
                const status =
                  index === activeTab ? 'active' : completed ? 'completed' : 'pending';
                const isLast = index === TABS.length - 1;
                const statusLabel =
                  status === 'completed'
                    ? 'Completed'
                    : status === 'active'
                    ? 'In Progress'
                    : 'Pending';

                return (
                  <button
                    key={tab.id}
                    ref={(el) => {
                      tabRefs.current[index] = el;
                    }}
                    type="button"
                    role="tab"
                    aria-selected={status === 'active'}
                    className={`cm-step cm-step-${status} ${isLast ? 'cm-step-last' : ''}`}
                    onClick={() => goToTab(index)}
                  >
                    <div className="cm-step-top">
                      <span className="cm-step-circle">
                        <span className="cm-step-circle-inner">
                          {status === 'completed' ? <CheckIcon size={15} /> : tab.icon}
                        </span>
                      </span>
                      {!isLast && <span className="cm-step-line" aria-hidden="true" />}
                    </div>
                    <span className="cm-step-kicker">STEP {index + 1}</span>
                    <span className="cm-step-title">{tab.label}</span>
                    <span className="cm-step-status">{statusLabel}</span>
                  </button>
                );
              })}
            </div>

            <form onSubmit={handleSubmit} className="cm-modal-form" noValidate>
              <div className="cm-modal-body" ref={modalBodyRef}>
                {submitError && (
                  <div className="cm-error-banner" role="alert">
                    {submitError}
                  </div>
                )}
                {/* Tab 0: Basic Info */}
                {activeTab === 0 && (
                  <>
                    <div className="cm-field">
                      <label className="cm-label">
                        Course Title<span className="cm-req">*</span>
                      </label>
                      <input
                        type="text"
                        name="title"
                        value={form.title}
                        onChange={handleChange}
                        placeholder="e.g. Full Stack Web Development"
                        className="cm-input"
                        required
                      />
                    </div>

                    <div className="cm-field">
                      <label className="cm-label">Subtitle</label>
                      <input
                        type="text"
                        name="subtitle"
                        value={form.subtitle}
                        onChange={handleChange}
                        placeholder="Short tagline for the course"
                        className="cm-input"
                      />
                    </div>

                    <div className="cm-grid-2">
                      <div className="cm-field">
                        <label className="cm-label">
                          Category<span className="cm-req">*</span>
                        </label>
                        <select
                          name="category"
                          value={form.category}
                          onChange={handleCategoryChange}
                          className="cm-select"
                          required
                        >
                          <option value="">Select Category</option>
                          {categories.map((cat) => (
                            <option key={cat._id} value={cat._id}>
                              {cat.name}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="cm-field">
                        <label className="cm-label">Subcategory</label>
                        <select
                          name="subcategory"
                          value={form.subcategory}
                          onChange={handleChange}
                          className="cm-select"
                          disabled={!subcategories.length}
                        >
                          <option value="">Select Subcategory</option>
                          {subcategories.map((sub) => (
                            <option key={sub._id} value={sub._id}>
                              {sub.name}
                            </option>
                          ))}
                        </select>
                        {subcategories.length === 0 && form.category && (
                          <span className="cm-hint">No subcategories available for this category</span>
                        )}
                      </div>
                    </div>

                    <div className="cm-grid-2">
                      <div className="cm-field">
                        <label className="cm-label">Level</label>
                        <select
                          name="level"
                          value={form.level}
                          onChange={handleChange}
                          className="cm-select"
                        >
                          <option value="">Select Level</option>
                          <option value="Beginner">Beginner</option>
                          <option value="Intermediate">Intermediate</option>
                          <option value="Advanced">Advanced</option>
                        </select>
                      </div>

                      <div className="cm-field">
                        <label className="cm-label">Duration</label>
                        <input
                          type="text"
                          name="duration"
                          value={form.duration}
                          onChange={handleChange}
                          placeholder="e.g. 6 months"
                          className="cm-input"
                        />
                      </div>
                    </div>

                    <div className="cm-field">
                      <label className="cm-label">Description</label>
                      <textarea
                        name="description"
                        value={form.description}
                        onChange={handleChange}
                        placeholder="Detailed course description..."
                        className="cm-textarea"
                        rows="3"
                      />
                    </div>

                    <div className="cm-field">
                      <label className="cm-label">About / Learning Outcomes</label>
                      <textarea
                        name="about"
                        value={form.about}
                        onChange={handleChange}
                        placeholder="What will students learn?"
                        className="cm-textarea"
                        rows="3"
                      />
                    </div>

                    <div className="cm-field">
                      <label className="cm-label">Highlights</label>
                      <div className="cm-inline-row">
                        <input
                          ref={highlightInputRef}
                          type="text"
                          value={newHighlight}
                          onChange={(e) => setNewHighlight(e.target.value)}
                          placeholder="Add a key highlight"
                          className="cm-input"
                          onKeyDown={(e) =>
                            e.key === 'Enter' && (e.preventDefault(), addHighlight())
                          }
                        />
                        <button
                          type="button"
                          className="cm-btn cm-btn-secondary cm-highlight-add-btn"
                          onClick={addHighlight}
                        >
                          Add
                        </button>
                      </div>
                      {highlights.length > 0 && (
                        <div className="cm-chips">
                          {highlights.map((h, i) => (
                            <span key={i} className="cm-chip">
                              {h}
                              <button
                                type="button"
                                className="cm-chip-remove"
                                onClick={() => removeHighlight(i)}
                                aria-label={`Remove ${h}`}
                              >
                                <CloseIcon />
                              </button>
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </>
                )}

                {/* Tab 1: Media */}
                {activeTab === 1 && (
                  <>
                    <div className="cm-grid-2">
                      {MEDIA_FIELDS.map((item) => (
                        <div key={item.name} className="cm-upload-card">
                          <div className="cm-upload-top">
                            <div>
                              <div className="cm-label">{item.label}</div>
                              <div className="cm-hint">{item.hint}</div>
                            </div>
                            <label className="cm-upload-trigger">
                              <UploadIcon />
                              <span>
                                {fileNames[item.name] || existingMedia[item.name]
                                  ? 'Replace'
                                  : 'Choose File'}
                              </span>
                              <input
                                type="file"
                                name={item.name}
                                accept={item.accept}
                                onChange={handleFileChange}
                              />
                            </label>
                          </div>
                          {fileNames[item.name] ? (
                            <div className="cm-file-selected">
                              Selected: {fileNames[item.name]}
                            </div>
                          ) : existingMedia[item.name] ? (
                            <div className="cm-file-selected">
                              Uploaded (saved on course)
                            </div>
                          ) : null}
                        </div>
                      ))}
                    </div>

                    <div className="cm-field">
                      <label className="cm-label">Institute Name</label>
                      <input
                        type="text"
                        name="instituteName"
                        value={form.instituteName}
                        onChange={handleChange}
                        placeholder="e.g. Najah Academy"
                        className="cm-input"
                      />
                    </div>
                  </>
                )}

                {/* Tab 2: Details */}
                {activeTab === 2 && (
                  <>
                    <div className="cm-grid-2">
                      <div className="cm-field">
                        <label className="cm-label">EMI</label>
                        <input
                          type="text"
                          name="emi"
                          value={form.emi}
                          onChange={handleChange}
                          placeholder="e.g. ₹999/month"
                          className="cm-input"
                        />
                      </div>

                      <div className="cm-field">
                        <label className="cm-label">Admission Deadline</label>
                        <input
                          type="date"
                          name="admissionDeadline"
                          value={form.admissionDeadline}
                          onChange={handleChange}
                          className="cm-input"
                        />
                      </div>
                    </div>

                    <div className="cm-grid-2">
                      <div className="cm-field">
                        <label className="cm-label">Rating (0–5)</label>
                        <input
                          type="number"
                          name="rating"
                          value={form.rating}
                          onChange={handleChange}
                          placeholder="4.5"
                          step="0.1"
                          min="0"
                          max="5"
                          className="cm-input"
                        />
                      </div>

                      <div className="cm-field">
                        <label className="cm-label">Total Students</label>
                        <input
                          type="number"
                          name="totalStudents"
                          value={form.totalStudents}
                          onChange={handleChange}
                          placeholder="1000"
                          className="cm-input"
                        />
                      </div>
                    </div>

                    <div className="cm-grid-2">
                      <div className="cm-field">
                        <label className="cm-label">Total Ratings</label>
                        <input
                          type="number"
                          name="totalRatings"
                          value={form.totalRatings}
                          onChange={handleChange}
                          placeholder="500"
                          className="cm-input"
                        />
                      </div>
                    </div>

                    <label className="cm-publish-box">
                      <div>
                        <div className="cm-publish-title">Publish Course</div>
                        <div className="cm-publish-desc">
                          Published courses are immediately visible to students.
                        </div>
                      </div>
                      <input
                        type="checkbox"
                        name="isPublished"
                        checked={form.isPublished}
                        onChange={handleChange}
                      />
                    </label>
                  </>
                )}

                {/* Tab 3: Syllabus */}
                {activeTab === 3 && (
                  <>
                    <div className="cm-section-bar">
                      <h3 className="cm-section-title">
                        Course Modules ({steps.length})
                      </h3>
                      <button
                        type="button"
                        className="cm-btn cm-btn-primary cm-btn-sm"
                        onClick={addStep}
                      >
                        <PlusIcon size={14} /> Add Module
                      </button>
                    </div>

                    {steps.length === 0 ? (
                      <div className="cm-empty-box">
                        No modules added yet. Click "Add Module" to start building the syllabus.
                      </div>
                    ) : (
                      steps.map((step, stepIndex) => (
                        <div key={stepIndex} className="cm-module-card">
                          <div className="cm-module-head">
                            <div className="cm-module-inputs">
                              <span className="cm-module-index">Module {stepIndex + 1}</span>
                              <input
                                type="text"
                                value={step.title}
                                onChange={(e) => updateStep(stepIndex, 'title', e.target.value)}
                                placeholder="Module title"
                                className="cm-input-sm cm-module-title-input"
                              />
                              <input
                                type="text"
                                value={step.duration}
                                onChange={(e) => updateStep(stepIndex, 'duration', e.target.value)}
                                placeholder="Duration"
                                className="cm-input-sm cm-module-duration-input"
                              />
                              <label className="cm-check-label">
                                <input
                                  type="checkbox"
                                  checked={step.isSpecialization}
                                  onChange={(e) =>
                                    updateStep(stepIndex, 'isSpecialization', e.target.checked)
                                  }
                                />
                                Specialization
                              </label>
                            </div>
                            <div className="cm-module-actions">
                              <button
                                type="button"
                                className="cm-btn cm-btn-secondary cm-btn-sm"
                                onClick={() => addTopic(stepIndex)}
                              >
                                <PlusIcon size={13} /> Topic
                              </button>
                              <button
                                type="button"
                                className="cm-btn cm-btn-danger-outline cm-btn-sm"
                                onClick={() => removeStep(stepIndex)}
                              >
                                Remove
                              </button>
                            </div>
                          </div>

                          <div className="cm-topics-wrap">
                            {step.topics.length === 0 ? (
                              <span className="cm-hint">No topics in this module yet.</span>
                            ) : (
                              step.topics.map((topic, topicIndex) => (
                                <div key={topicIndex} className="cm-topic-card">
                                  <div className="cm-topic-head">
                                    <input
                                      type="text"
                                      value={topic.title}
                                      onChange={(e) =>
                                        updateTopic(stepIndex, topicIndex, 'title', e.target.value)
                                      }
                                      placeholder="Topic title"
                                      className="cm-input-sm cm-topic-title-input"
                                    />
                                    <div className="cm-topic-controls">
                                      <label className="cm-check-label">
                                        <input
                                          type="checkbox"
                                          checked={topic.isPreview}
                                          onChange={(e) =>
                                            updateTopic(
                                              stepIndex,
                                              topicIndex,
                                              'isPreview',
                                              e.target.checked
                                            )
                                          }
                                        />
                                        Preview
                                      </label>
                                      <label className="cm-check-label">
                                        <input
                                          type="checkbox"
                                          checked={topic.isLive}
                                          onChange={(e) =>
                                            updateTopic(
                                              stepIndex,
                                              topicIndex,
                                              'isLive',
                                              e.target.checked
                                            )
                                          }
                                        />
                                        Live Class
                                      </label>
                                      <button
                                        type="button"
                                        className="cm-close-btn"
                                        onClick={() => removeTopic(stepIndex, topicIndex)}
                                        aria-label="Remove topic"
                                      >
                                        <CloseIcon />
                                      </button>
                                    </div>
                                  </div>

                                  <textarea
                                    value={topic.description}
                                    onChange={(e) =>
                                      updateTopic(
                                        stepIndex,
                                        topicIndex,
                                        'description',
                                        e.target.value
                                      )
                                    }
                                    placeholder="Topic description"
                                    className="cm-textarea"
                                    style={{ minHeight: 62 }}
                                    rows="2"
                                  />

                                  {topic.isLive && (
                                    <div className="cm-meet-row">
                                      <input
                                        type="datetime-local"
                                        value={topic.meetDateTime}
                                        onChange={(e) =>
                                          updateTopic(
                                            stepIndex,
                                            topicIndex,
                                            'meetDateTime',
                                            e.target.value
                                          )
                                        }
                                        className="cm-input-sm"
                                      />
                                      <input
                                        type="number"
                                        value={topic.meetDuration}
                                        onChange={(e) =>
                                          updateTopic(
                                            stepIndex,
                                            topicIndex,
                                            'meetDuration',
                                            e.target.value
                                          )
                                        }
                                        placeholder="Duration (min)"
                                        className="cm-input-sm"
                                        style={{ width: 120 }}
                                      />
                                      {topic.meetLink && (
                                        <a
                                          href={topic.meetLink}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          className="cm-meet-link"
                                        >
                                          Google Meet Link
                                        </a>
                                      )}
                                      {!topic.meetLink && topic.meetDateTime && (
                                        <span className="cm-meet-pending">
                                          Meet link will be generated on save
                                        </span>
                                      )}
                                    </div>
                                  )}

                                  <div className="cm-topic-video-row">
                                    <label className="cm-upload-trigger">
                                      <UploadIcon />
                                      <span>Upload Topic Video</span>
                                      <input
                                        type="file"
                                        accept="video/*"
                                        onChange={(e) =>
                                          handleTopicFileChange(
                                            stepIndex,
                                            topicIndex,
                                            e.target.files[0]
                                          )
                                        }
                                      />
                                    </label>
                                    {topic.video && (
                                      <span className="cm-file-selected">
                                        Uploaded: {topic.video}
                                      </span>
                                    )}
                                    {topic.videoFile && (
                                      <span className="cm-file-selected">
                                        Selected: {topic.videoFile.name}
                                      </span>
                                    )}
                                  </div>
                                </div>
                              ))
                            )}
                          </div>
                        </div>
                      ))
                    )}
                  </>
                )}

                {/* Tab 4: FAQs */}
                {activeTab === 4 && (
                  <>
                    <div className="cm-section-bar">
                      <h3 className="cm-section-title">
                        Frequently Asked Questions ({faqs.length})
                      </h3>
                      <button
                        type="button"
                        className="cm-btn cm-btn-primary cm-btn-sm"
                        onClick={addFaq}
                      >
                        <PlusIcon size={14} /> Add FAQ
                      </button>
                    </div>

                    {faqs.length === 0 ? (
                      <div className="cm-empty-box">
                        No FAQs added yet. Click "Add FAQ" to add common student questions.
                      </div>
                    ) : (
                      faqs.map((faq, index) => (
                        <div key={index} className="cm-faq-card">
                          <div className="cm-faq-fields">
                            <input
                              type="text"
                              value={faq.question}
                              onChange={(e) => updateFaq(index, 'question', e.target.value)}
                              placeholder="Question"
                              className="cm-input-sm"
                            />
                            <input
                              type="text"
                              value={faq.answer}
                              onChange={(e) => updateFaq(index, 'answer', e.target.value)}
                              placeholder="Answer"
                              className="cm-input-sm"
                            />
                          </div>
                          <button
                            type="button"
                            className="cm-close-btn"
                            onClick={() => removeFaq(index)}
                            aria-label="Remove FAQ"
                          >
                            <CloseIcon />
                          </button>
                        </div>
                      ))
                    )}
                  </>
                )}
              </div>

              <div className="cm-modal-footer">
                <button
                  type="button"
                  className="cm-btn cm-btn-ghost cm-footer-cancel"
                  onClick={closeModal}
                  disabled={isSubmitting}
                >
                  Cancel
                </button>
                <div className="cm-footer-right">
                  {activeTab > 0 && (
                    <button
                      type="button"
                      className="cm-btn cm-btn-secondary"
                      onClick={prevTab}
                      disabled={isSubmitting}
                    >
                      Previous
                    </button>
                  )}
                  {editId && activeTab < TABS.length - 1 && (
                    <button
                      type="submit"
                      className="cm-btn cm-btn-secondary"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? 'Saving...' : 'Save Changes'}
                    </button>
                  )}
                  {activeTab < TABS.length - 1 ? (
                    <button
                      type="button"
                      className="cm-btn cm-btn-primary"
                      onClick={nextTab}
                    >
                      Next
                    </button>
                  ) : (
                    <button
                      type="submit"
                      className="cm-btn cm-btn-primary"
                      disabled={isSubmitting}
                    >
                      {isSubmitting
                        ? uploadProgress !== null && uploadProgress < 100
                          ? `Uploading ${uploadProgress}%...`
                          : 'Saving...'
                        : editId
                          ? 'Save Changes'
                          : 'Create Course'}
                    </button>
                  )}
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default CreateCourse;
