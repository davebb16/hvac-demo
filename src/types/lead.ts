export interface Lead {
  name: string
  phone: string
  service: string
  /** Optional extra field used on the contact page */
  details?: string
  /** Page the lead came from, for attribution */
  source: string
}
