export const ENDPOINTS = {
  AUTH: {
    REGISTER: "/Auth/register",
    LOGIN: "/Auth/login",
    LOGOUT: "/Auth/logout",
    REFRESH: "/Auth/refresh",
    ME: "/Auth/me",
  },

  ADMIN_AUTH: {
    LOGIN: "/admin/Auth/login",
    ME_PROFILE: "/admin/Auth/me-profile",
    LOGOUT: "/admin/Auth/logout",
    REFRESH: "/admin/Auth/refresh",
  },

  STUDENTS: {
    GET_ALL: "/students",
  },

  ADMIN_STUDENTS: {
    GET_LIST: "/admin/academic/students/get-list",
    GET_LIST_ENROLLMENT: "/admin/academic/students/get-student-list-enrollment",
    GET_BY_ID: (id: string | number) => `/admin/academic/students/${id}/get-by-id`,
    CREATE: "/admin/academic/students/insert",
    UPDATE: (id: string | number) => `/admin/academic/students/${id}/update`,
    DELETE: (id: string | number) => `/admin/academic/students/${id}/delete`,
  },

  ADMIN_TEACHERS: {
    GET_LIST: "/admin/academic/teachers/get-list",
    DOWNLOAD_EXCEL: "/admin/academic/teachers/download-excel",
    GET_BY_ID: (id: string | number) => `/admin/academic/teachers/${id}/get-by-id`,
    CREATE: "/admin/academic/teachers/insert",
    UPDATE: (id: string | number) => `/admin/academic/teachers/${id}/update`,
    DELETE: (id: string | number) => `/admin/academic/teachers/${id}/delete`,
  },

  ADMIN_COURSE_CATEGORIES: {
    GET_LIST: "/admin/academic/course-categories/get-list",
    GET_BY_ID: (id: string | number) =>
      `/admin/academic/course-categories/${id}/get-by-id`,
    CREATE: "/admin/academic/course-categories/insert",
    UPDATE: (id: string | number) =>
      `/admin/academic/course-categories/${id}/update`,
    DELETE: (id: string | number) =>
      `/admin/academic/course-categories/${id}/delete`,
  },

  ADMIN_COURSES: {
    GET_LIST: "/admin/academic/courses/get-list",
    GET_BY_ID: (id: string | number) => `/admin/academic/courses/${id}/get-by-id`,
    CREATE: "/admin/academic/courses/insert",
    UPDATE: (id: string | number) => `/admin/academic/courses/${id}/update`,
    DELETE: (id: string | number) => `/admin/academic/courses/${id}/delete`,
  },

  ADMIN_CLASSES: {
    GET_LIST: "/admin/academic/classes/get-list",
    GET_CLASS_STUDENTS: "/admin/academic/classes/get-class-students",
    GET_BY_ID: (id: string | number) => `/admin/academic/classes/${id}/get-by-id`,
    CREATE: "/admin/academic/classes/insert",
    UPDATE: (id: string | number) => `/admin/academic/classes/${id}/update`,
    DELETE: (id: string | number) => `/admin/academic/classes/${id}/delete`,
  },

  ADMIN_ROOMS: {
    GET_LIST: "/admin/academic/rooms/get-list",
    GET_BY_ID: (id: string | number) => `/admin/academic/rooms/${id}/get-by-id`,
    CREATE: "/admin/academic/rooms/insert",
    UPDATE: (id: string | number) => `/admin/academic/rooms/${id}/update`,
    DELETE: (id: string | number) => `/admin/academic/rooms/${id}/delete`,
  },
  ADMIN_ROOM_ASSETS: {
    GET_LIST: (roomId: string | number) => `/admin/academic/rooms/${roomId}/assets/get-list`,
    CREATE: (roomId: string | number) => `/admin/academic/rooms/${roomId}/assets/insert`,
    UPDATE: (roomId: string | number, id: string | number) => `/admin/academic/rooms/${roomId}/assets/${id}/update`,
    DELETE: (roomId: string | number, id: string | number) => `/admin/academic/rooms/${roomId}/assets/${id}/delete`,
  },
  ADMIN_CLASS_SCHEDULES: {
    GET_BY_USER: (userId: string | number) => `/admin/academic/class-schedules/get-by-user/${userId}`,
    CREATE: "/admin/academic/class-schedules/insert",
  },

  ADMIN_BRANCHES: {
    GET_LIST: "/admin/academic/branches/get-list",
    GET_BY_ID: (id: string | number) => `/admin/academic/branches/${id}/get-by-id`,
    CREATE: "/admin/academic/branches/insert",
    UPDATE: (id: string | number) => `/admin/academic/branches/${id}/update`,
    DELETE: (id: string | number) => `/admin/academic/branches/${id}/delete`,
  },

  ADMIN_ENROLLMENTS: {
    GET_LIST: "/admin/academic/enrollments/get-list",
    GET_BY_ID: (id: string | number) => `/admin/academic/enrollments/${id}/get-by-id`,
    CREATE: "/admin/academic/enrollments/insert",
    CANCEL: (id: string | number) => `/admin/academic/enrollments/${id}/cancel`,
    DELETE: (id: string | number) => `/admin/academic/enrollments/${id}/delete`,
  },

  ADMIN_PAYMENT_PLANS: {
    GET_LIST: "/admin/billing/payment-plans/get-list",
    GET_BY_ID: (id: string | number) => `/admin/billing/payment-plans/${id}/get-by-id`,
    STATEMENT_PDF: (id: string | number) => `/admin/billing/payment-plans/${id}/statement-pdf`,
    CREATE: "/admin/billing/payment-plans/insert",
    UPDATE: (id: string | number) => `/admin/billing/payment-plans/${id}/update`,
    DELETE: (id: string | number) => `/admin/billing/payment-plans/${id}/delete`,
  },

  ADMIN_BILLING_POLICIES: {
    GET_LIST: "/admin/billing/policies/get-list",
    GET_BY_ID: (id: string | number) => `/admin/billing/policies/${id}/get-by-id`,
    CREATE: "/admin/billing/policies/insert",
    UPDATE: (id: string | number) => `/admin/billing/policies/${id}/update`,
    DELETE: (id: string | number) => `/admin/billing/policies/${id}/delete`,
  },

  ADMIN_DISCOUNTS: {
    GET_LIST: "/admin/billing/discounts/get-list",
    GET_BY_ID: (id: string | number) => `/admin/billing/discounts/${id}/get-by-id`,
    CREATE: "/admin/billing/discounts/insert",
    UPDATE: (id: string | number) => `/admin/billing/discounts/${id}/update`,
    DELETE: (id: string | number) => `/admin/billing/discounts/${id}/delete`,
  },

  ADMIN_INVOICES: {
    GET_LIST: "/admin/billing/invoices/get-list",
    GET_BY_ID: (id: string | number) => `/admin/billing/invoices/${id}/get-by-id`,
    UPDATE: (id: string | number) => `/admin/billing/invoices/${id}/update`,
    DOWNLOAD_PDF: (id: string | number) => `/admin/billing/invoices/${id}/download-pdf`,
    CREATE_FROM_PAYMENT_PLAN_ITEM: "/admin/billing/invoices/create-from-payment-plan-item",
    BULK_CREATE_FROM_PAYMENT_PLAN_ITEMS: "/admin/billing/invoices/bulk-create-from-payment-plan-items",
  },

  ADMIN_BILLING_JOBS: {
    GENERATE_INVOICES: "/admin/billing/jobs/generate-invoices",
  },

  ADMIN_BILLING_SUMMARIES: {
    GET: "/admin/billing/summaries/get",
  },

  ADMIN_DASHBOARD: {
    OVERVIEW: "/admin-dashboard/overview",
  },

  ADMIN_PAYMENTS: {
    CREATE: "/admin/billing/payments/insert",
  },

  ADMIN_RECEIPTS: {
    GET_LIST: "/admin/billing/receipts/get-list",
    GET_BY_ID: (id: string | number) => `/admin/billing/receipts/${id}/get-by-id`,
  },

  ADMIN_CRM: {
    LEAD_SOURCES: {
      GET_LIST: "/admin/crm/lead-sources/get-list",
      GET_BY_ID: (id: string | number) => `/admin/crm/lead-sources/${id}/get-by-id`,
      CREATE: "/admin/crm/lead-sources/insert",
      UPDATE: (id: string | number) => `/admin/crm/lead-sources/${id}/update`,
      DELETE: (id: string | number) => `/admin/crm/lead-sources/${id}/delete`,
    },
    LEADS: {
      GET_LIST: "/admin/crm/leads/get-list",
      GET_BY_ID: (id: string | number) => `/admin/crm/leads/${id}/get-by-id`,
      CREATE: "/admin/crm/leads/insert",
      UPDATE: (id: string | number) => `/admin/crm/leads/${id}/update`,
      CREATE_ACTIVITY: (id: string | number) => `/admin/crm/leads/${id}/activities/insert`,
      MARK_LOST: (id: string | number) => `/admin/crm/leads/${id}/mark-lost`,
      CONVERT: (id: string | number) => `/admin/crm/leads/${id}/convert`,
      DELETE: (id: string | number) => `/admin/crm/leads/${id}/delete`,
    },
    LEAD_CONVERSIONS: {
      GET_LIST: "/admin/crm/lead-conversions/get-list",
      GET_BY_ID: (id: string | number) => `/admin/crm/lead-conversions/${id}/get-by-id`,
    },
  },

  PUBLIC_CRM: {
    CREATE_LEAD: "/public/crm/leads/insert",
  },

  PUBLIC_CRM: {
    CREATE_LEAD: "/public/crm/leads/insert",
  },

  ADMIN_EXAM_TYPES: {
    GET_LIST: "/admin/exam/types/get-list",
    GET_BY_ID: (id: string | number) => `/admin/exam/types/${id}/get-by-id`,
    CREATE: "/admin/exam/types/insert",
    UPDATE: (id: string | number) => `/admin/exam/types/${id}/update`,
    DELETE: (id: string | number) => `/admin/exam/types/${id}/delete`,
  },

  ADMIN_EXAM_TEMPLATES: {
    GET_LIST: "/admin/exam/templates/get-list",
    GET_BY_ID: (id: string | number) => `/admin/exam/templates/${id}/get-by-id`,
    CREATE: "/admin/exam/templates/insert",
    UPDATE: (id: string | number) => `/admin/exam/templates/${id}/update`,
    DELETE: (id: string | number) => `/admin/exam/templates/${id}/delete`,
  },

  ADMIN_EXAM_VERSIONS: {
    GET_LIST: "/admin/exam/versions/get-list",
    GET_BY_ID: (id: string | number) => `/admin/exam/versions/${id}/get-by-id`,
    CREATE: "/admin/exam/versions/insert",
    UPDATE_DRAFT: (id: string | number) => `/admin/exam/versions/${id}/update-draft`,
    PUBLISH: (id: string | number) => `/admin/exam/versions/${id}/publish-or-update-status`,
    CLONE_DRAFT: (id: string | number) => `/admin/exam/versions/${id}/clone-draft`,
  },

  ADMIN_EXAM_ASSETS: {
    GET_LIST: "/admin/exam/assets/get-list",
    GET_BY_ID: (id: string | number) => `/admin/exam/assets/${id}/get-by-id`,
    UPLOAD: "/admin/exam/assets/upload",
    UPDATE: (id: string | number) => `/admin/exam/assets/${id}/update`,
    DELETE: (id: string | number) => `/admin/exam/assets/${id}/delete`,
  },

  EXAM_PRACTICES: {
    TEST_GET_LIST: "/ExamPractices/test/get-list",
    TEST_GET_BY_ID: (id: string | number) => `/ExamPractices/test/${id}/get-by-id`,
    HISTORY: "/ExamPractices/get-history",
    DETAIL_EXAM: (id: string | number) => `/ExamPractices/detail-exam/${id}/get-by-id`,
    TEMPLATE_GET_LIST: "/ExamPractices/template/get-list",
    TEMPLATE_GET_BY_ID: (id: string | number) => `/ExamPractices/template/${id}/get-by-id`,
  },

  EXAM_ATTEMPTS: {
    SUBMIT_WITH_ANSWERS: "/ExamPractices/submit-with-answers",
  },

  PUBLIC_METADATA: {
    EXAM_ATTEMPT_MODE: "/PublicMetadatas/get-exam-attempt-mode",
  },

  ADMIN_ACCOUNT: {
    GET_STUDENT_ACCOUNT: "/admin/account/get-student-account",
    GET_TEACHER_ACCOUNT: "/admin/account/get-teacher-account",
  },

  ADMIN_METADATA: {
    STATUS: "/admin/metadata/status",
    GENDER: "/admin/metadata/gender-status",
    TEACHER_STATUS: "/admin/metadata/get-teacher-status",
    CONTRACT_TYPE: "/admin/metadata/get-contract-type",
    SALARY_TYPE: "/admin/metadata/get-salary-type",
    BILLING_POLICY_TYPE: "/admin/metadata/get-billing-policy-type",
    DISCOUNT_TYPE: "/admin/metadata/get-discount-type",
    PAYMENT_METHOD: "/admin/metadata/get-payment-method",
    EXAM_QUESTION_TYPE: "/admin/metadata/get-exam-question-type",
    EXAM_SKILL: "/admin/metadata/get-exam-skill",
    EXAM_STIMULUS_TYPE: "/admin/metadata/get-exam-stimulus-type",
    EXAM_SCORING_MODE: "/admin/metadata/get-exam-scoring-mode",
    EXAM_FAMILY: "/admin/metadata/get-exam-family",
    EXAM_TEMPLATE_STATUS: "/admin/metadata/get-exam-template-status",
    EXAM_VERSION_STATUS: "/admin/metadata/get-exam-version-status",
    EXAM_ASSET_TYPE: "/admin/metadata/get-exam-asset-type",
    EXAM_ASSET_PROVIDER: "/admin/metadata/get-exam-asset-provider",
    EXAM_ASSET_STATUS: "/admin/metadata/get-exam-asset-status",
    ROLE: "/admin/metadata/role-dropdown",
  },
};
