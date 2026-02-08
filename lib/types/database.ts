// Auto-generated database types from ZERO Builder
// Do not edit manually
export interface Profiles {
  id: string;
  full_name: string;
  email: string;
  role: string;
  subscription_plan?: string | null;
  subscription_status?: string | null;
  stripe_customer_id: string | null;
  stripe_subscription_id: string | null;
  signature_image_url: string | null;
  documents_sent_this_month?: number | null;
  created_at: string;
  updated_at: string;
}

export interface ProfilesInsert {
  full_name: string;
  email: string;
  role?: string;
  subscription_plan?: string | null;
  subscription_status?: string | null;
  stripe_customer_id: string | null;
  stripe_subscription_id: string | null;
  signature_image_url: string | null;
  documents_sent_this_month?: number | null;
}

export interface Documents {
  id?: string;
  user_id: string;
  name: string;
  file_url: string;
  file_size: number;
  page_count: number;
  status: string;
  message_to_signer: string | null;
  hellosign_signature_request_id: string | null;
  sent_at: string | null;
  signed_at: string | null;
  expires_at: string | null;
  signed_document_url: string | null;
  audit_trail_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface DocumentsInsert {
  user_id: string;
  name: string;
  file_url: string;
  file_size: number;
  page_count: number;
  status?: string;
  message_to_signer: string | null;
  hellosign_signature_request_id: string | null;
  sent_at: string | null;
  signed_at: string | null;
  expires_at: string | null;
  signed_document_url: string | null;
  audit_trail_url: string | null;
}

export interface SignatureFields {
  id?: string;
  document_id: string;
  field_type: string;
  page_number: number;
  x_position: number;
  y_position: number;
  width: number;
  height: number;
  assigned_signer_id: string | null;
  is_required: boolean;
  created_at: string;
  updated_at: string;
}

export interface SignatureFieldsInsert {
  document_id: string;
  field_type: string;
  page_number: number;
  x_position: number;
  y_position: number;
  width: number;
  height: number;
  assigned_signer_id: string | null;
  is_required?: boolean;
}

export interface Signers {
  id?: string;
  document_id: string;
  name: string;
  email: string;
  signing_order: number;
  status: string;
  hellosign_signature_id: string | null;
  signing_url: string | null;
  signed_at: string | null;
  declined_at: string | null;
  decline_reason: string | null;
  ip_address: string | null;
  created_at: string;
  updated_at: string;
}

export interface SignersInsert {
  document_id: string;
  name: string;
  email: string;
  signing_order?: number;
  status?: string;
  hellosign_signature_id: string | null;
  signing_url: string | null;
  signed_at: string | null;
  declined_at: string | null;
  decline_reason: string | null;
  ip_address: string | null;
}

export interface AuditTrail {
  id?: string;
  document_id: string;
  event_type: string;
  actor_name: string | null;
  actor_email: string | null;
  ip_address: string | null;
  user_agent: string | null;
  metadata?: Record<string, unknown> | null;
  created_at: string;
}

export interface AuditTrailInsert {
  document_id: string;
  event_type: string;
  actor_name: string | null;
  actor_email: string | null;
  ip_address: string | null;
  user_agent: string | null;
  metadata?: Record<string, unknown> | null;
}

export interface Templates {
  id?: string;
  user_id: string;
  name: string;
  base_document_url: string;
  page_count: number;
  fields: Record<string, unknown>;
  use_count: number;
  created_at: string;
  updated_at: string;
}

export interface TemplatesInsert {
  user_id: string;
  name: string;
  base_document_url: string;
  page_count: number;
  fields?: Record<string, unknown>;
  use_count?: number;
}

export interface TeamMembers {
  id?: string;
  owner_id: string;
  team_member_id: string;
  status: string;
  created_at: string;
  updated_at: string;
}

export interface TeamMembersInsert {
  owner_id: string;
  team_member_id: string;
  status?: string;
}
