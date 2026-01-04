import {  useState } from 'react'
import { useNavigate } from 'react-router'
import { Card, Button } from '@/components/ui'
import {
    HiHome,
    HiUsers,
    HiShoppingCart,
    HiChartBar,
    HiCog,
    HiDocumentText,
    HiBell,
    HiUserGroup,
} from 'react-icons/hi2'
import { TbMinus, TbPlus } from 'react-icons/tb'



const Dashboard  = () => {
    const navigate = useNavigate()
    const [showAll, setShowAll] = useState(false)

    const dashboardCards = [
        {
            id: 'home',
            title: 'خانه و داشبورد مدیریتی',
            description: 'مدیریت جریان کاری',
            icon: HiHome,
            path: '/home',
            color: 'bg-blue-500',
        },
        {
            id: 'singleMenu',
            title: 'مالی و حسابداری',
            description: 'دسترسی سریع به گزارش‌ها و تراکنش‌ها',
            icon: HiUsers,
            path: '/single-menu-view',
            color: 'bg-green-500',
        },
        {
            id: 'collapseMenu1',
            title: 'فروش',
            description: 'پیگیری سفارشات و فرصت‌ها',
            icon: HiShoppingCart,
            path: '/collapse-menu-item-view-1',
            color: 'bg-purple-500',
        },
        {
            id: 'collapseMenu2',
            title: 'ماژول جامع خرید',
            description: 'مدیریت تأمین‌کنندگان و سفارشات',
            icon: HiChartBar,
            path: '/collapse-menu-item-view-2',
            color: 'bg-orange-500',
        },
        {
            id: 'groupSingle',
            title:',ماژول انبار,عملیاتی',
            description: 'مرکزی برای جلوگیری از اختلالات، پس از خرید/فروش',
            icon: HiCog,
            path: '/group-single-menu-item-view',
            color: 'bg-gray-500',
        },
        {
            id: 'groupCollapse1',
            title: 'CRM',
            description: 'Group collapse menu item view 1',
            icon: HiDocumentText,
            path: '/group-collapse-menu-item-view-1',
            color: 'bg-indigo-500',
        },
        {
            id: 'groupCollapse2',
            title: 'منابع انسانی',
            description: 'مدیریت کارکنان و حقوق',
            icon: HiBell,
            path: '/group-collapse-menu-item-view-2',
            color: 'bg-red-500',
        },
        {
            id: 'accessDenied',
            title: 'مدیریت پروژه و وظایف',
            description: 'پیگیری tasks؛ آخر برای تکمیل چرخه، با لینک به تقویم/گفتگو.',
            icon: HiUserGroup,
            path: '/access-denied',
            color: 'bg-teal-500',
        },
        {
            id: 'groupCollapse1',
            title: '',
            description: 'Group collapse menu item view 1',
            icon: HiDocumentText,
            path: '/group-collapse-menu-item-view-1',
            color: 'bg-indigo-500',
        },
        {
            id: 'groupCollapse2',
            title: '',
            description: 'Group collapse menu item view 2',
            icon: HiBell,
            path: '/group-collapse-menu-item-view-2',
            color: 'bg-red-500',
        },
        {
            id: 'accessDenied',
            title: '',
            description: 'Access denied page example',
            icon: HiUserGroup,
            path: '/access-denied',
            color: 'bg-teal-500',
        },
    ]

    const handleCardClick = (path: string) => {
        navigate(path)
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
                    {dashboardCards
                        .slice(0, showAll ? dashboardCards.length : 8)
                        .map((card) => {
                            const IconComponent = card.icon
                            return (
                                <Card
                                    key={card.id}
                                    className="cursor-pointer hover:shadow-lg transition-all duration-300 hover:scale-105"
                                    onClick={() => handleCardClick(card.path)}
                                >
                                    <div className="p-2 text-center">
                                        <div
                                            className={`w-16 h-16 mx-auto mb-4 rounded-full ${card.color} flex items-center justify-center`}
                                        >
                                            <IconComponent className="w-8 h-8 text-white" />
                                        </div>
                                        <h3 className="text-xl font-semibold text-gray-900 mb-2">
                                            {card.title}
                                        </h3>
                                        <p className="text-gray-600 text-sm mb-4">
                                            {card.description}
                                        </p>
                                        <Button
                                            variant="solid"
                                            size="sm"
                                            className="w-full"
                                            onClick={(e) => {
                                                e.stopPropagation()
                                                handleCardClick(card.path)
                                            }}
                                        >
                                            Open
                                        </Button>
                                    </div>
                                </Card>
                            )
                        })}
                </div>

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
                
            </div>
        </div>
    )
}

export default Dashboard
