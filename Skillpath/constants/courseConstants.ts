export const API_BASE_URL = "https://syncsphere-hiv6.onrender.com"

export const COURSE_ENDPOINT = `${API_BASE_URL}/assignment/course-data`

export const COUNTRY_ENDPOINT = `${API_BASE_URL}/assignment/country-code`

export const DEFAULT_CARD_RADIUS = 16

export const SORT_OPTIONS = {
    RECOMMENDED: "recommended",
    PRICE_LOW_HIGH: "price-low-high",
    PRICE_HIGH_LOW: "price-high-low",
} as const

export type SortOption = (typeof SORT_OPTIONS)[keyof typeof SORT_OPTIONS]
