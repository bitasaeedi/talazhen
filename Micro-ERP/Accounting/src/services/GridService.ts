// get grid column titles
import AxiosBase from './axios/AxiosBase'

export const getGridColumnTitles = async (urlName: string) => {
    let labeles = []
    let errorMessage = ''
    let loading = true

    try {
        const response = await AxiosBase.get(
            `/Action/GetByEnity/${urlName}/1`,
            { noAuth: true },
        )
        labeles = response?.data?.data
        console.log('column', labeles)
        // eslint-disable-next-line  @typescript-eslint/no-explicit-any
    } catch (err: any) {
        
        if (err?.response) {
            errorMessage = `خطای ${err?.response?.status}: ${err?.response?.data?.message || 'مشکلی پیش آمد'}`
        } else if (err?.request) {
            errorMessage = 'اتصال به سرور برقرار نشد'
        } else {
            errorMessage = `خطای داخلی: ${err?.message || 'خطای ناشناخته'}`
        }

        console.error('❌ Axios Error:', errorMessage)
    } finally {
        loading = false
    }

    return { labeles, errorMessage, loading }
}
