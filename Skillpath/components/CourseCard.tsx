import * as React from "react"

import type { Course, CountryCode } from "../models/Course.ts"

import { formatPrice } from "../utils/courseUtils.ts"
import { COURSE_COPY } from "../constants/courseTextConstants.ts"
import {
    COURSE_COLORS,
    COURSE_LAYOUT,
} from "../styles/courseStyleConstants.ts"

type CourseCardProps = {
    course: Course
    country: CountryCode | null
    pricingAvailable: boolean
    accentColor: string
    cardRadius: number
}

export function CourseCard({
    course,
    country,
    pricingAvailable,
    accentColor,
    cardRadius,
}: CourseCardProps) {
    const [isDescriptionExpanded, setIsDescriptionExpanded] =
        React.useState(false)

    const descriptionId = `course-description-${course.courseCode}`

    return (
        <article
            style={{
                display: "flex",
                flexDirection: "column",
                minHeight: COURSE_LAYOUT.cardMinHeight,
                padding: COURSE_LAYOUT.cardPadding,
                border: `1px solid ${COURSE_COLORS.border}`,
                borderRadius: cardRadius,
                background: COURSE_COLORS.surface,
                boxSizing: "border-box",
            }}
        >
            <div
                style={{
                    marginBottom: 16,
                }}
            >
                <span
                    style={{
                        display: "inline-flex",
                        padding: "6px 10px",
                        borderRadius: 999,
                        background: `${accentColor}12`,
                        color: accentColor,
                        fontSize: 12,
                        fontWeight: 600,
                    }}
                >
                    {course.mainCategory}
                </span>
            </div>

            <h3
                style={{
                    margin: 0,
                    fontSize: 20,
                    lineHeight: 1.2,
                    fontWeight: 700,
                    color: COURSE_COLORS.text,
                }}
            >
                {course.courseName}
            </h3>

            <p
                id={descriptionId}
                style={{
                    marginTop: 12,
                    marginBottom: 0,
                    color: COURSE_COLORS.textMuted,
                    fontSize: 15,
                    lineHeight: 1.6,
                    display: isDescriptionExpanded ? "block" : "-webkit-box",
                    WebkitLineClamp: isDescriptionExpanded ? undefined : 2,
                    WebkitBoxOrient: isDescriptionExpanded
                        ? undefined
                        : "vertical",
                    overflow: isDescriptionExpanded ? "visible" : "hidden",
                }}
            >
                {course.description}
            </p>

            <button
                type="button"
                aria-expanded={isDescriptionExpanded}
                aria-controls={descriptionId}
                onClick={() => setIsDescriptionExpanded((current) => !current)}
                style={{
                    marginTop: 8,
                    alignSelf: "flex-start",
                    border: "none",
                    background: "transparent",
                    color: COURSE_COLORS.textMuted,
                    fontSize: 13,
                    lineHeight: 1.3,
                    cursor: "pointer",
                    padding: 0,
                    textDecoration: "underline",
                    textUnderlineOffset: 2,
                }}
            >
                {isDescriptionExpanded
                    ? COURSE_COPY.showLess
                    : COURSE_COPY.readMore}
            </button>

            <div
                style={{
                    marginTop: "auto",
                    paddingTop: 24,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 12,
                }}
            >
                <strong
                    style={{
                        fontSize: 20,
                        color: COURSE_COLORS.text,
                    }}
                >
                    {pricingAvailable && country
                        ? formatPrice(course, country)
                        : COURSE_COPY.cardPriceUnavailable}
                </strong>

                {course.refundable && (
                    <span
                        style={{
                            padding: "6px 10px",
                            borderRadius: 999,
                            background: COURSE_COLORS.successBackground,
                            color: COURSE_COLORS.successText,
                            fontSize: 12,
                            fontWeight: 600,
                            whiteSpace: "nowrap",
                        }}
                    >
                        {COURSE_COPY.refundable}
                    </span>
                )}
            </div>
        </article>
    )
}
