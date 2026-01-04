import {
    NAV_ITEM_TYPE_TITLE,
    NAV_ITEM_TYPE_ITEM,
    NAV_ITEM_TYPE_COLLAPSE,
} from '@/constants/navigation.constant'

import type {  NavigationTree } from '@/@types/navigation'
// import AxiosBase from '@/services/axios/AxiosBase'

// export async function getNavigationConfig(): Promise<NavigationTree[]> {
//     const data = {
//         take: 10,
//         skip: 0,
//         filter: {
//             logic: 'and',
//             filters: [{ field: 'MenuGroupId', operator: 'eq', value: 1 }],
//         },
//     }

//     const result = await await AxiosBase.post<ApiMenuResponse>(
//         '/Menu/list',
//         data,
//         { noAuth: true },
//     )

//     const items = result?.data?.data ?? []
//     console.log('my menu ', items)
//     //    make navigation tree
//     const buildMenu = (parentId: number | null) => {
//         return items
//             ?.filter((item) => item.parentid === parentId)
//             .sort((a, b) => a.order - b.order)
//             .map((item) => {
//                 // چون توی API فیلد hasChildren وجود نداره،
//                 // باید بررسی کنیم آیا منوهای دیگه parentid = item.id دارند یا نه
//                 const children = items.filter(
//                     (child) => child.parentid === item.id,
//                 )
//                 const hasChildren = children.length > 0

//                 return {
//                     key: item.guid,
//                     path: item.actionurl || `/menu/${item.id}`,
//                     title: item.title,
//                     translateKey: `nav.${item.title}`,
//                     icon: item.fonticon || 'circle',
//                     type: hasChildren
//                         ? NAV_ITEM_TYPE_COLLAPSE
//                         : NAV_ITEM_TYPE_ITEM,
//                     authority: [],
//                     subMenu: hasChildren ? buildMenu(item.id) : [],
//                 } as NavigationTree
//             })
//     }

//     return buildMenu(null)
// }

// const navigationConfig = await getNavigationConfig()

const navigationConfig: NavigationTree[] = [
    {
        key: 'home',
        path: '/home',
        title: 'Home',
        translateKey: 'nav.home',
        icon: 'home',
        type: NAV_ITEM_TYPE_ITEM,
        authority: [],
        subMenu: [],
    },
    /** Example purpose only, please remove */
    {
        key: 'singleMenuItem',
        path: '/single-menu-view',
        title: 'Single menu item',
        translateKey: 'nav.singleMenuItem',
        icon: 'singleMenu',
        type: NAV_ITEM_TYPE_ITEM,
        authority: [],
        subMenu: [],
    },
    {
        key: 'collapseMenu',
        path: '',
        title: 'Collapse Menu',
        translateKey: 'nav.collapseMenu.collapseMenu',
        icon: 'collapseMenu',
        type: NAV_ITEM_TYPE_COLLAPSE,
        authority: [],
        subMenu: [
            {
                key: 'collapseMenu.item1',
                path: '/collapse-menu-item-view-1',
                title: 'Collapse menu item 1',
                translateKey: 'nav.collapseMenu.item1',
                icon: '',
                type: NAV_ITEM_TYPE_ITEM,
                authority: [],
                subMenu: [],
            },
            {
                key: 'collapseMenu.item2',
                path: '/collapse-menu-item-view-2',
                title: 'Collapse menu item 2',
                translateKey: 'nav.collapseMenu.item2',
                icon: '',
                type: NAV_ITEM_TYPE_ITEM,
                authority: [],
                subMenu: [],
            },
        ],
    },
    {
        key: 'groupMenu',
        path: '',
        title: 'Group Menu',
        translateKey: 'nav.groupMenu.groupMenu',
        icon: 'groupMenu',
        type: NAV_ITEM_TYPE_TITLE,
        authority: [],
        subMenu: [
            {
                key: 'groupMenu.single',
                path: '/group-single-menu-item-view',
                title: 'Group single menu item',
                translateKey: 'nav.groupMenu.single',
                icon: 'groupSingleMenu',
                type: NAV_ITEM_TYPE_ITEM,
                authority: [],
                subMenu: [],
            },
            {
                key: 'groupMenu.collapse',
                path: '',
                title: 'Group collapse menu',
                translateKey: 'nav.groupMenu.collapse.collapse',
                icon: 'groupCollapseMenu',
                type: NAV_ITEM_TYPE_COLLAPSE,
                authority: [],
                subMenu: [
                    {
                        key: 'groupMenu.collapse.item1',
                        path: '/group-collapse-menu-item-view-1',
                        title: 'Menu item 1',
                        translateKey: 'nav.groupMenu.collapse.item1',
                        icon: '',
                        type: NAV_ITEM_TYPE_ITEM,
                        authority: [],
                        subMenu: [],
                    },
                    {
                        key: 'groupMenu.collapse.item2',
                        path: '/group-collapse-menu-item-view-2',
                        title: 'Menu item 2',
                        translateKey: 'nav.groupMenu.collapse.item2',
                        icon: '',
                        type: NAV_ITEM_TYPE_ITEM,
                        authority: [],
                        subMenu: [],
                    },
                ],
            },
        ],
    },
]

// export default navigationConfig
export default navigationConfig
