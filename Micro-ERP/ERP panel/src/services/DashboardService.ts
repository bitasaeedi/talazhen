import ApiService from './ApiService'

export type DashboardInfos = {
    title: string
    disc: string
    id: number
    guid: string
    additionalProperties: object
}
export type DashboardAPIResponse = {
    data: Array<DashboardInfos>
    isSuccess: boolean
    statusCode: number
    message: string
}

export async function apiDashboardItems() {

    const data = {
        skip: '0',
        take: '10',
    }

    return ApiService.fetchDataWithAxios<DashboardAPIResponse>({
        url: '/Menu/ListGroupMenu',
        method: 'post',
        data,
    })
}
