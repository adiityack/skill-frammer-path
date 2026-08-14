export type Course = {
    courseName: string
    courseCode: string
    description: string
    mainCategory: string
    shortCourse: string
    courseType: string
    pricePaise: number
    priceUsdCents: number
    mangoId: string
    refundable: boolean
}

export type CountryCode = "IN" | "US"

export type CountryResponse = {
    country_code: CountryCode
}

export type RequestStatus = "idle" | "loading" | "success" | "error"
