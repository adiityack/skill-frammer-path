
import * as React from "react"

import { addPropertyControls, ControlType } from "framer"

import type { Course, CountryCode, RequestStatus } from "./models/Course.ts"

import {
    DEFAULT_CARD_RADIUS,
    SORT_OPTIONS,
} from "./constants/courseConstants.ts"

import type { SortOption } from "./constants/courseConstants.ts"
import { COURSE_COPY } from "./constants/courseTextConstants.ts"
import {
    COURSE_COLORS,
    COURSE_LAYOUT,
} from "./styles/courseStyleConstants.ts"

import { getCourses, getCountry } from "./services/courseService.ts"

import { filterCourses, sortCourses } from "./utils/courseUtils.ts"

import { CourseCard } from "./components/CourseCard.tsx"
import { CourseSkeleton } from "./components/CourseSkeleton.tsx"

import {
    CourseErrorState,
    CourseEmptyState,
    SearchEmptyState,
} from "./components/CourseState.tsx"

type CoursesSectionProps = {
    accentColor: string
    cardRadius: number
    style?: React.CSSProperties
}

/**
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight auto
 */
export default function CoursesSection({
    accentColor,
    cardRadius,
    style,
}: CoursesSectionProps) {
    const [courses, setCourses] = React.useState<Course[]>([])

    const [coursesStatus, setCoursesStatus] =
        React.useState<RequestStatus>("idle")

    const [country, setCountry] = React.useState<CountryCode | null>(null)

    const [countryStatus, setCountryStatus] =
        React.useState<RequestStatus>("idle")

    const [searchQuery, setSearchQuery] = React.useState("")

    const [sortOption, setSortOption] = React.useState<SortOption>(
        SORT_OPTIONS.RECOMMENDED
    )
    async function loadCourses(signal?: AbortSignal) {
        setCoursesStatus("loading")

        try {
            const data = await getCourses(signal)

            setCourses(data)
            setCoursesStatus("success")
        } catch (error) {
            if (signal?.aborted) return

            console.error(error)
            setCourses([])
            setCoursesStatus("error")
        }
    }

    async function loadCountry(signal?: AbortSignal) {
        setCountryStatus("loading")

        try {
            const result = await getCountry(signal)

            setCountry(result)
            setCountryStatus("success")
        } catch (error) {
            if (signal?.aborted) return

            console.error(error)
            setCountry(null)
            setCountryStatus("error")
        }
    }

    React.useEffect(() => {
        const controller = new AbortController()

        loadCourses(controller.signal)
        loadCountry(controller.signal)

        return () => {
            controller.abort()
        }
    }, [])

    const filteredCourses = React.useMemo(() => {
        return filterCourses(courses, searchQuery)
    }, [courses, searchQuery])

    const visibleCourses = React.useMemo(() => {
        return sortCourses(filteredCourses, sortOption, country)
    }, [filteredCourses, sortOption, country])

    const pricingAvailable = countryStatus === "success" && country !== null

    function retryFailedRequests() {
        if (coursesStatus === "error") {
            loadCourses()
        }

        if (countryStatus === "error") {
            loadCountry()
        }
    }

    function retryPricing() {
        loadCountry()
    }

    return (
        <section
            style={{
                width: "100%",
                padding: COURSE_LAYOUT.sectionPadding,
                background: COURSE_COLORS.surface,
                boxSizing: "border-box",

                // Important for Framer sizing
                ...style,
            }}
        >
            <style>
                {`
                    .skillpath-grid {
                        display: grid;
                        grid-template-columns:
                            repeat(${COURSE_LAYOUT.desktopColumns}, minmax(0, 1fr));
                        gap: ${COURSE_LAYOUT.gridGap}px;
                        width: 100%;
                    }

                    .skillpath-controls {
                        display: flex;
                        justify-content: space-between;
                        align-items: center;
                        gap: 16px;
                        margin-top: 32px;
                        margin-bottom: 28px;
                    }

                    .skillpath-search {
                        width: 100%;
                        max-width: 340px;
                    }

                    @media (max-width: ${COURSE_LAYOUT.tabletBreakpoint}px) {
                        .skillpath-grid {
                            grid-template-columns:
                                repeat(${COURSE_LAYOUT.tabletColumns}, minmax(0, 1fr));
                        }
                    }

                    @media (max-width: ${COURSE_LAYOUT.mobileBreakpoint}px) {
                        .skillpath-grid {
                            grid-template-columns: 1fr;
                        }

                        .skillpath-controls {
                            flex-direction: column;
                            align-items: stretch;
                        }

                        .skillpath-search {
                            max-width: none;
                        }
                    }
                `}
            </style>

            <div
                style={{
                    width: "100%",
                    maxWidth: COURSE_LAYOUT.contentMaxWidth,
                    margin: "0 auto",
                }}
            >
                <header
                    style={{
                        textAlign: "center",
                        marginBottom:
                            coursesStatus === "success" && courses.length > 0
                                ? 0
                                : 32,
                    }}
                >
                    <p
                        style={{
                            margin: 0,
                            color: accentColor,
                            fontSize: 13,
                            fontWeight: 700,
                            letterSpacing: "0.05em",
                        }}
                    >
                        {COURSE_COPY.eyebrow}
                    </p>

                    <h2
                        style={{
                            margin: "10px 0 10px",
                            fontSize: "clamp(30px, 4vw, 44px)",
                            lineHeight: 1.1,
                            color: COURSE_COLORS.text,
                        }}
                    >
                        {COURSE_COPY.heading}
                    </h2>

                    {coursesStatus === "success" && (
                        <p
                            style={{
                                margin: 0,
                                color: COURSE_COLORS.textSubtle,
                                fontSize: 14,
                            }}
                        >
                            {courses.length}{" "}
                            {courses.length === 1
                                ? COURSE_COPY.courseSingular
                                : COURSE_COPY.coursePlural}
                            {" · "}
                            {countryStatus === "success"
                                ? country === "IN"
                                    ? COURSE_COPY.pricesInInr
                                    : COURSE_COPY.pricesInUsd
                                : countryStatus === "loading" ||
                                    countryStatus === "idle"
                                  ? COURSE_COPY.pricingLoading
                                  : COURSE_COPY.pricingUnavailable}
                        </p>
                    )}
                </header>

                {coursesStatus === "success" && courses.length > 0 && (
                    <>
                        <div className="skillpath-controls">
                            <input
                                className="skillpath-search"
                                type="search"
                                placeholder={COURSE_COPY.searchPlaceholder}
                                aria-label={COURSE_COPY.searchLabel}
                                value={searchQuery}
                                onChange={(event) =>
                                    setSearchQuery(event.target.value)
                                }
                                style={{
                                    height: COURSE_LAYOUT.controlHeight,
                                    padding: "0 16px",
                                    border: `1px solid ${COURSE_COLORS.controlBorder}`,
                                    borderRadius: 12,
                                    background: COURSE_COLORS.surface,
                                    fontSize: 15,
                                    outline: "none",
                                    boxSizing: "border-box",
                                }}
                            />

                            <select
                                aria-label={COURSE_COPY.sortLabel}
                                value={sortOption}
                                disabled={!pricingAvailable}
                                onChange={(event) =>
                                    setSortOption(
                                        event.target.value as SortOption
                                    )
                                }
                                style={{
                                    height: COURSE_LAYOUT.controlHeight,
                                    padding: "0 14px",
                                    border: `1px solid ${COURSE_COLORS.controlBorder}`,
                                    borderRadius: 12,
                                    background: COURSE_COLORS.surface,
                                    fontSize: 15,
                                    cursor: pricingAvailable
                                        ? "pointer"
                                        : "not-allowed",
                                    opacity: pricingAvailable ? 1 : 0.5,
                                }}
                            >
                                <option value={SORT_OPTIONS.RECOMMENDED}>
                                    {COURSE_COPY.sortRecommended}
                                </option>

                                <option value={SORT_OPTIONS.PRICE_LOW_HIGH}>
                                    {COURSE_COPY.sortPriceAscending}
                                </option>

                                <option value={SORT_OPTIONS.PRICE_HIGH_LOW}>
                                    {COURSE_COPY.sortPriceDescending}
                                </option>
                            </select>
                        </div>

                        {countryStatus === "error" && (
                            <div
                                style={{
                                    marginBottom: 24,
                                    padding: "14px 16px",
                                    borderRadius: 12,
                                    background: COURSE_COLORS.warningBackground,
                                    color: COURSE_COLORS.warningText,
                                    fontSize: 14,
                                    display: "flex",
                                    justifyContent: "space-between",
                                    alignItems: "center",
                                    gap: 16,
                                    flexWrap: "wrap",
                                }}
                            >
                                <span>
                                    {COURSE_COPY.partialError}
                                </span>

                                <button
                                    type="button"
                                    onClick={retryPricing}
                                    style={{
                                        border: "none",
                                        background: "transparent",
                                        color: accentColor,
                                        fontWeight: 700,
                                        cursor: "pointer",
                                        padding: 0,
                                    }}
                                >
                                    {COURSE_COPY.retryPricing}
                                </button>
                            </div>
                        )}
                    </>
                )}

                {coursesStatus === "loading" && (
                    <div className="skillpath-grid">
                        {Array.from({
                            length: 6,
                        }).map((_, index) => (
                            <CourseSkeleton
                                key={index}
                                cardRadius={cardRadius}
                            />
                        ))}
                    </div>
                )}

                {coursesStatus === "error" && (
                    <CourseErrorState
                        onRetry={retryFailedRequests}
                        accentColor={accentColor}
                    />
                )}

                {coursesStatus === "success" && courses.length === 0 && (
                    <CourseEmptyState />
                )}

                {coursesStatus === "success" &&
                    courses.length > 0 &&
                    visibleCourses.length === 0 && (
                        <SearchEmptyState query={searchQuery} />
                    )}

                {coursesStatus === "success" && visibleCourses.length > 0 && (
                    <div className="skillpath-grid">
                        {visibleCourses.map((course) => (
                            <CourseCard
                                key={course.courseCode}
                                course={course}
                                country={country}
                                pricingAvailable={pricingAvailable}
                                accentColor={accentColor}
                                cardRadius={cardRadius}
                            />
                        ))}
                    </div>
                )}
            </div>
        </section>
    )
}

CoursesSection.defaultProps = {
    accentColor: COURSE_COLORS.defaultAccent,
    cardRadius: DEFAULT_CARD_RADIUS,
}

addPropertyControls(CoursesSection, {
    accentColor: {
        type: ControlType.Color,
        title: COURSE_COPY.accentControlTitle,
        defaultValue: COURSE_COLORS.defaultAccent,
    },

    cardRadius: {
        type: ControlType.Number,
        title: COURSE_COPY.radiusControlTitle,
        defaultValue: DEFAULT_CARD_RADIUS,
        min: 0,
        max: 32,
        step: 1,
        unit: "px",
    },
})
