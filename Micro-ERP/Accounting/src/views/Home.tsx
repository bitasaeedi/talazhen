import DynamicForm from '@/components/layouts/DynamicForm/DynamicForm'
import { getGridColumnTitles } from '@/services/GridService'

import { useEffect, useState } from 'react'

const Home = () => {
    const [forms, setForms] = useState([])
    const [loading, setLoading] = useState(true)

    const fetchGridTitles = async () => {
        setLoading(true)
        const { labeles } = await getGridColumnTitles('setting')
        setForms(labeles)
        setLoading(false)
    }

    useEffect(() => {
        fetchGridTitles()
    }, [])

    return (
        <>
            <DynamicForm loading={loading} formData={forms} />
        </>
    )
}

export default Home
