import * as React from "react"

import { COURSE_COPY } from "../constants/courseTextConstants.ts"
import { COURSE_COLORS } from "../styles/courseStyleConstants.ts"

type ErrorStateProps = {
    onRetry: () => void
    accentColor: string
}

export function CourseErrorState({ onRetry, accentColor }: ErrorStateProps) {
    return (
        <div
            style={{
                padding: "48px 24px",
                textAlign: "center",
                border: `1px solid ${COURSE_COLORS.skeleton}`,
                borderRadius: 16,
            }}
        >
            <h3
                style={{
                    margin: 0,
                    fontSize: 22,
                }}
            >
                {COURSE_COPY.loadErrorTitle}
            </h3>

            <p
                style={{
                    marginTop: 10,
                    color: COURSE_COLORS.textMuted,
                }}
            >
                {COURSE_COPY.loadErrorMessage}
            </p>

            <button
                type="button"
                onClick={onRetry}
                style={{
                    marginTop: 12,
                    padding: "12px 18px",
                    border: "none",
                    borderRadius: 10,
                    background: accentColor,
                    color: COURSE_COLORS.surface,
                    fontWeight: 600,
                    cursor: "pointer",
                }}
            >
                {COURSE_COPY.retry}
            </button>
        </div>
    )
}

export function CourseEmptyState() {
    return (
        <div
            style={{
                padding: "48px 24px",
                textAlign: "center",
            }}
        >
            <h3
                style={{
                    margin: 0,
                    fontSize: 22,
                }}
            >
                {COURSE_COPY.emptyTitle}
            </h3>

            <p
                style={{
                    color: COURSE_COLORS.textMuted,
                }}
            >
                {COURSE_COPY.emptyMessage}
            </p>
        </div>
    )
}

type SearchEmptyStateProps = {
    query: string
}

export function SearchEmptyState({ query }: SearchEmptyStateProps) {
    return (
        <div
            style={{
                padding: "48px 24px",
                textAlign: "center",
            }}
        >
            <h3
                style={{
                    margin: 0,
                    fontSize: 22,
                }}
            >
                {COURSE_COPY.searchEmptyTitle(query)}
            </h3>

            <p
                style={{
                    color: COURSE_COLORS.textMuted,
                }}
            >
                {COURSE_COPY.searchEmptyMessage}
            </p>
        </div>
    )
}
