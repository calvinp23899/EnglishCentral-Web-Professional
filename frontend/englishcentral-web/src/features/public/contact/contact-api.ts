import { api } from "@/api/axios";
import { ENDPOINTS } from "@/api/endpoint";

export type ContactLeadPayload = {
  fullName: string;
  phoneNumber: string;
  email?: string | null;
  leadSourceId: number;
  demandNote?: string | null;
};

export const contactApi = {
  createLead: (payload: ContactLeadPayload) =>
    api.post(ENDPOINTS.PUBLIC_CRM.CREATE_LEAD, payload),
};
