import DynamicGrid from '@/components/layouts/DynamicGrid'
import { getGridColumnTitles } from '@/services/GridService'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { useEffect, useState } from 'react'

const SingleMenuView = () => {
    const [labels, setLabels] = useState([])
    const [loading, setLoading] = useState(true)

    const fetchGridTitles = async () => {
        setLoading(true)
        const { labeles, loading } = await getGridColumnTitles('user')
        setLabels(labeles)
        setLoading(loading)
    }

    useEffect(() => {
        fetchGridTitles()
    }, [])

    return (
        <>
            <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DynamicGrid columnsTitle={labels} loading={loading} />
            </LocalizationProvider>
        </>
    )
}

export default SingleMenuView
