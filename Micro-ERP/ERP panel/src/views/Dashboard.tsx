import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import { Card, Button } from '@/components/ui'
import {
    HiHome,
    // HiUsers,
    // HiShoppingCart,
    // HiChartBar,
    // HiCog,
    // HiDocumentText,
    // HiBell,
    // HiUserGroup,
} from 'react-icons/hi2'
import { TbMinus, TbPlus } from 'react-icons/tb'
import { apiDashboardItems, DashboardInfos } from '@/services/DashboardService'

const Dashboard = () => {
    const navigate = useNavigate()
    const [showAll, setShowAll] = useState(false)
    const [dashboardItems, setDashboardItems] = useState<Array<DashboardInfos>>(
        [],
    )

    // get Dashboards Item

    const FetchDashboardItems = async () => {
        const resp = await apiDashboardItems()
        console.log('Dashboard res', resp)
        setDashboardItems(resp?.data)
    }

    useEffect(() => {
        FetchDashboardItems()
    }, [])

    // const dashboardCards = [
    //     {
    //         id: 'home',
    //         title: 'خانه و داشبورد مدیریتی',
    //         description: 'مدیریت جریان کاری',
    //         icon: HiHome,
    //         path: '/home',
    //         color: 'bg-blue-500',
    //         isMicroApp: false,
    //     },
    //     {
    //         id: 'accounting',
    //         title: 'مالی و حسابداری',
    //         description: 'دسترسی سریع به گزارش‌ها و تراکنش‌ها',
    //         icon: HiUsers,
    //         path: '/accounting',
    //         color: 'bg-green-500',
    //         isMicroApp: true,
    //         microApp: {
    //             name: 'AccountingApp',
    //             host: 'http://localhost:5002',
    //             module: './AccountingApp',
    //             title: 'مالی و حسابداری',
    //         },
    //     },
    //     {
    //         id: 'sales',
    //         title: 'فروش',
    //         description: 'پیگیری سفارشات و فرصت‌ها',
    //         icon: HiShoppingCart,
    //         path: '/sales',
    //         color: 'bg-purple-500',
    //         isMicroApp: false,
    //     },
    //     {
    //         id: 'purchase',
    //         title: 'ماژول جامع خرید',
    //         description: 'مدیریت تأمین‌کنندگان و سفارشات',
    //         icon: HiChartBar,
    //         path: '/purchase',
    //         color: 'bg-orange-500',
    //         isMicroApp: false,
    //     },
    //     {
    //         id: 'warehouse',
    //         title: 'ماژول انبار و عملیاتی',
    //         description: 'مرکزی برای جلوگیری از اختلالات، پس از خرید/فروش',
    //         icon: HiCog,
    //         path: '/warehouse',
    //         color: 'bg-gray-500',
    //         isMicroApp: false,
    //     },
    //     {
    //         id: 'crm',
    //         title: 'CRM',
    //         description: 'مدیریت ارتباط با مشتریان',
    //         icon: HiDocumentText,
    //         path: '/crm',
    //         color: 'bg-indigo-500',
    //         isMicroApp: false,
    //     },
    //     {
    //         id: 'hr',
    //         title: 'منابع انسانی',
    //         description: 'مدیریت کارکنان و حقوق',
    //         icon: HiBell,
    //         path: '/hr',
    //         color: 'bg-red-500',
    //         isMicroApp: true,
    //         microApp: {
    //             name: 'HrApp',
    //             host: 'http://localhost:5001',
    //             module: './HrApp',
    //             title: 'منابع انسانی',
    //         },
    //     },
    //     {
    //         id: 'project',
    //         title: 'مدیریت پروژه و وظایف',
    //         description:
    //             'پیگیری tasks؛ آخر برای تکمیل چرخه، با لینک به تقویم/گفتگو.',
    //         icon: HiUserGroup,
    //         path: '/project',
    //         color: 'bg-teal-500',
    //         isMicroApp: false,
    //     },
    // ]
    // eslint-disable-next-line  @typescript-eslint/no-explicit-any
    const handleCardClick = (card: any) => {
        if (card.id === 'hr') {
            navigate('/hr-remote')
            return
        }
        if (card.id === 3) {
            navigate('/accounting-remote')
            return
        }
        if (card.id === 2) {
            navigate('/adminpanel-remote')
            return
        }
        navigate("/home")
    }

    return (
        <div className="min-h-screen bg-gray-50 p-4">
            <div className="max-w-7xl mx-auto pt-4">
                {/* <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Welcome to ERP Panel
          </h1>
          <p className="text-xl text-gray-600">
            Choose a module to get started
          </p>
        </div> */}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {dashboardItems
                        .slice(0, showAll ? dashboardItems.length : 8)
                        .map((card) => {
                            const IconComponent = HiHome
                            return (
                                <Card
                                    key={card.id}
                                    className="cursor-pointer hover:shadow-lg transition-all duration-300 hover:scale-105"
                                    onClick={() => handleCardClick(card)}
                                >
                                    <div className="p-2 text-center">
                                        <div
                                            className={`w-16 h-16 mx-auto mb-4 rounded-full bg-blue-500 flex items-center justify-center`}
                                        >
                                            <IconComponent className="w-8 h-8 text-white" />
                                        </div>
                                        <h3 className="text-xl font-semibold text-gray-900 mb-2">
                                            {card.title}
                                        </h3>
                                        <p className="text-gray-600 text-sm mb-4">
                                            {card.disc}
                                        </p>
                                        <Button
                                            variant="solid"
                                            size="sm"
                                            className="w-full"
                                            onClick={(e) => {
                                                e.stopPropagation()
                                                handleCardClick(card)
                                            }}
                                        >
                                            باز کردن
                                        </Button>
                                    </div>
                                </Card>
                            )
                        })}
                </div>
                {dashboardItems.length > 8 ? (
                    <div className="flex justify-center mt-6">
                        <Button
                            size="sm"
                            icon={showAll ? <TbMinus /> : <TbPlus />}
                            className="text-gray-500"
                            onClick={() => {
                                setShowAll(!showAll)
                            }}
                        >
                            سایر
                        </Button>
                    </div>
                ) : null}
            </div>
        </div>
    )
}

export default Dashboard
