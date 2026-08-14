import * as React from "react"

import {
    COURSE_COLORS,
    COURSE_LAYOUT,
} from "../styles/courseStyleConstants.ts"

type CourseSkeletonProps = {
    cardRadius: number
}

export function CourseSkeleton({ cardRadius }: CourseSkeletonProps) {
    const blockStyle: React.CSSProperties = {
        background: COURSE_COLORS.skeleton,
        borderRadius: 8,
    }

    return (
        <div
            style={{
                minHeight: COURSE_LAYOUT.cardMinHeight,
                padding: COURSE_LAYOUT.cardPadding,
                border: `1px solid ${COURSE_COLORS.skeleton}`,
                borderRadius: cardRadius,
                background: COURSE_COLORS.surface,
                boxSizing: "border-box",
            }}
        >
            <div
                style={{
                    ...blockStyle,
                    width: 110,
                    height: 26,
                }}
            />

            <div
                style={{
                    ...blockStyle,
                    width: "70%",
                    height: 22,
                    marginTop: 20,
                }}
            />

            <div
                style={{
                    ...blockStyle,
                    width: "100%",
                    height: 14,
                    marginTop: 18,
                }}
            />

            <div
                style={{
                    ...blockStyle,
                    width: "85%",
                    height: 14,
                    marginTop: 8,
                }}
            />

            <div
                style={{
                    ...blockStyle,
                    width: 90,
                    height: 22,
                    marginTop: 70,
                }}
            />
        </div>
    )
}
