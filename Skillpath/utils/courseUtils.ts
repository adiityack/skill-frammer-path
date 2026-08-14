
import type { Course, CountryCode } from "../models/Course.ts"

import { SORT_OPTIONS } from "../constants/courseConstants.ts"

import type { SortOption } from "../constants/courseConstants.ts"

export function getPriceValue(course: Course, country: CountryCode): number {
    if (country === "IN") {
        return course.pricePaise / 100
    }

    return course.priceUsdCents / 100
}

export function formatPrice(course: Course, country: CountryCode): string {
    const price = getPriceValue(course, country)

    if (country === "IN") {
        return new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 0,
        }).format(price)
    }

    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }).format(price)
}

export function filterCourses(courses: Course[], query: string): Course[] {
    const search = query.trim().toLowerCase()

    if (!search) {
        return courses
    }

    return courses.filter((course) => {
        return (
            course.courseName.toLowerCase().includes(search) ||
            course.description.toLowerCase().includes(search) ||
            course.mainCategory.toLowerCase().includes(search)
        )
    })
}

export function sortCourses(
    courses: Course[],
    sortOption: SortOption,
    country: CountryCode | null
): Course[] {
    const copy = [...courses]

    if (sortOption === SORT_OPTIONS.RECOMMENDED || !country) {
        return copy
    }

    if (sortOption === SORT_OPTIONS.PRICE_LOW_HIGH) {
        return copy.sort(
            (a, b) => getPriceValue(a, country) - getPriceValue(b, country)
        )
    }

    if (sortOption === SORT_OPTIONS.PRICE_HIGH_LOW) {
        return copy.sort(
            (a, b) => getPriceValue(b, country) - getPriceValue(a, country)
        )
    }

    return copy
}
