
import type { Course, CountryCode, CountryResponse } from "../models/Course.ts"

import {
    COURSE_ENDPOINT,
    COUNTRY_ENDPOINT,
} from "../constants/courseConstants.ts"

export async function getCourses(signal?: AbortSignal): Promise<Course[]> {
    const response = await fetch(COURSE_ENDPOINT, {
        method: "GET",
        signal,
    })

    if (!response.ok) {
        throw new Error(`Failed to load courses: ${response.status}`)
    }

    const data: Course[] = await response.json()

    return data
}

export async function getCountry(signal?: AbortSignal): Promise<CountryCode> {
    const response = await fetch(COUNTRY_ENDPOINT, {
        method: "GET",
        signal,
    })

    if (!response.ok) {
        throw new Error(`Failed to load country: ${response.status}`)
    }

    const data: CountryResponse = await response.json()

    return data.country_code
}
